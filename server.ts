import express from 'express';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { SERVICE_CATEGORIES } from './src/data/services.ts';
import { INDUSTRIES } from './src/data/industries.ts';
import { DEMONSTRATION_PROJECTS } from './src/data/portfolio.ts';
import { INSIGHT_ARTICLES } from './src/data/insights.ts';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const IS_PROD = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(process.cwd(), 'data');

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ip: string, limit = 15, windowMs = 60_000): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(ip);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= limit) {
    return false;
  }
  existing.count += 1;
  return true;
}

function safeAppendJsonRecord(fileName: string, record: Record<string, unknown>): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const resolvedPath = path.resolve(DATA_DIR, fileName);
  if (!resolvedPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid storage path');
  }
  let existing: unknown[] = [];
  if (fs.existsSync(resolvedPath)) {
    try {
      const raw = fs.readFileSync(resolvedPath, 'utf-8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  fs.writeFileSync(resolvedPath, JSON.stringify(existing, null, 2), 'utf-8');
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 200;
}

function buildSitemapXml(baseUrl: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const staticPaths = [
    '/',
    '/about',
    '/services',
    '/events',
    '/industries',
    '/work',
    '/insights',
    '/contact',
    '/privacy-policy',
    '/cookie-policy',
    '/terms-and-conditions',
    '/accessibility-statement',
  ];

  const dynamicPaths: string[] = [];
  for (const cat of SERVICE_CATEGORIES) {
    dynamicPaths.push(`/services/${cat.slug}`);
    for (const srv of cat.services) {
      dynamicPaths.push(`/services/${cat.slug}/${srv.slug}`);
    }
  }
  for (const ind of INDUSTRIES) {
    dynamicPaths.push(`/industries/${ind.slug}`);
  }
  for (const proj of DEMONSTRATION_PROJECTS) {
    dynamicPaths.push(`/work/${proj.slug}`);
  }
  for (const art of INSIGHT_ARTICLES) {
    dynamicPaths.push(`/insights/${art.slug}`);
  }

  const allPaths = [...staticPaths, ...dynamicPaths];
  const urls = allPaths
    .map(
      (p) =>
        `  <url>\n    <loc>${cleanBase}${p}</loc>\n    <changefreq>${p === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${p === '/' ? '1.0' : p.split('/').length <= 2 ? '0.8' : '0.6'}</priority>\n  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/robots.txt', (req, res) => {
    const baseUrl =
      process.env.APP_URL || `${req.protocol}://${req.get('host') || 'localhost:3000'}`;
    res.type('text/plain').send(`User-agent: *\nAllow: /\n\nSitemap: ${baseUrl.replace(/\/+$/, '')}/sitemap.xml\n`);
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL || `${req.protocol}://${req.get('host') || 'localhost:3000'}`;
    res.type('application/xml').send(buildSitemapXml(baseUrl));
  });

  app.post('/api/enquiries', (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp, 12, 60_000)) {
      res.status(429).json({ error: 'Too many submissions. Please wait a moment before trying again.' });
      return;
    }

    const body = req.body ?? {};
    // Honeypot anti-spam trap
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      res.status(200).json({ ok: true, referenceId: 'ENQ-RECEIVED' });
      return;
    }

    // Minimum human dwell check (client stamps renderedAt)
    const renderedAt = Number(body.renderedAt || 0);
    if (renderedAt > 0 && Date.now() - renderedAt < 1200) {
      res.status(400).json({ error: 'Please review your enquiry details before submitting.' });
      return;
    }

    const fullName = sanitizeText(body.fullName, 120);
    const companyName = sanitizeText(body.companyName, 140);
    const email = sanitizeText(body.email, 200);
    const phone = sanitizeText(body.phone, 50);
    const industry = sanitizeText(body.industry, 120);
    const budget = sanitizeText(body.budget, 100);
    const preferredContact = sanitizeText(body.preferredContact, 60);
    const projectDescription = sanitizeText(body.projectDescription, 3000);
    const consentAccepted = body.consentAccepted === true;
    const servicesRequired = Array.isArray(body.servicesRequired)
      ? body.servicesRequired
          .filter((s: unknown): s is string => typeof s === 'string')
          .map((s: string) => s.trim().slice(0, 120))
          .slice(0, 20)
      : [];

    if (fullName.length < 2) {
      res.status(400).json({ error: 'Please provide your full name.' });
      return;
    }
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }
    if (servicesRequired.length === 0) {
      res.status(400).json({ error: 'Please select at least one required service.' });
      return;
    }
    if (projectDescription.length < 10) {
      res.status(400).json({ error: 'Please include a brief overview of your project requirements.' });
      return;
    }
    if (!consentAccepted) {
      res.status(400).json({ error: 'Please confirm consent to our Privacy Policy before submitting.' });
      return;
    }

    const referenceId = `ENQ-${Date.now().toString(36).toUpperCase()}`;
    const record = {
      referenceId,
      receivedAt: new Date().toISOString(),
      fullName,
      companyName,
      email,
      phone,
      industry,
      servicesRequired,
      budget,
      preferredContact,
      projectDescription,
      consentAccepted,
    };

    try {
      safeAppendJsonRecord('enquiries.json', record);
      res.status(201).json({
        ok: true,
        referenceId,
        message: 'Thank you. Your consultation request has been received by our London team.',
      });
    } catch {
      res.status(500).json({ error: 'Unable to record enquiry right now. Please contact us directly by email or phone.' });
    }
  });

  app.post('/api/newsletter', (req, res) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp, 10, 60_000)) {
      res.status(429).json({ error: 'Too many requests. Please try again shortly.' });
      return;
    }

    const body = req.body ?? {};
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({ ok: true });
      return;
    }

    const email = sanitizeText(body.email, 200);
    const consent = body.consent === true;

    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Please enter a valid business email address.' });
      return;
    }
    if (!consent) {
      res.status(400).json({ error: 'Please accept email updates consent.' });
      return;
    }

    try {
      safeAppendJsonRecord('newsletter.json', {
        email,
        subscribedAt: new Date().toISOString(),
      });
      res.status(201).json({
        ok: true,
        message: 'Subscribed to Coders Rank Studios quarterly editorial briefings.',
      });
    } catch {
      res.status(500).json({ error: 'Unable to process subscription right now.' });
    }
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Coders Rank Studios server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
