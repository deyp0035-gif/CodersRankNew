import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { Link } from '../router';
import { SITE_CONFIG } from '../data/siteConfig';
import { SERVICE_CATEGORIES } from '../data/services';
import { INDUSTRIES } from '../data/industries';

export function Footer() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, consent, website }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setStatus('error');
        setFeedback(`Newsletter API is unavailable on this static host. Please email ${SITE_CONFIG.contact.email} to subscribe.`);
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setFeedback(data.error || 'Please check your email and consent.');
        return;
      }
      setStatus('success');
      setFeedback(data.message || 'Subscribed to Coders Rank Studios briefings.');
      setEmail('');
      setConsent(false);
    } catch {
      setStatus('error');
      setFeedback('Unable to subscribe right now. Please try again shortly.');
    }
  };

  return (
    <footer className="bg-[#141413] text-[#FAF9F6] border-t border-[#141413]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        {/* Top Newsletter & Consultation Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-white/15">
          <div className="lg:col-span-6">
            <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              Quarterly Commercial, Digital &amp; Brand Briefings.
            </p>
            <p className="mt-2 text-sm text-white/70 max-w-xl">
              Practical perspectives on search visibility, web conversion, corporate events, and business growth—written by our London consultancy team.
            </p>
          </div>
          <div className="lg:col-span-6">
            <form onSubmit={handleSubscribe} className="space-y-3" noValidate>
              {/* Honeypot */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />
              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Business email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your business email"
                  className="flex-1 px-4 py-3 bg-white/5 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#60A5FA]"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="px-6 py-3 bg-[#1E40AF] hover:bg-[#2563EB] disabled:opacity-60 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
                </button>
              </div>
              <label className="flex items-start gap-2 text-xs text-white/70 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 accent-[#2563EB]"
                />
                <span>
                  I consent to receive editorial insights from Coders Rank Studios in accordance with the{' '}
                  <Link to="/privacy-policy" className="underline text-white hover:text-[#93C5FD]">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {feedback && (
                <p
                  role="status"
                  className={`text-xs ${status === 'error' ? 'text-amber-300' : 'text-emerald-300'}`}
                >
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* 5-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-14 border-b border-white/15">
          {/* Column 1: Company Introduction */}
          <div className="lg:col-span-3 space-y-4">
            <Link to="/" className="font-display text-xl font-bold tracking-tight text-white inline-block">
              Coders Rank Studios
            </Link>
            <p className="text-sm text-white/75 leading-relaxed">
              London creative, digital marketing, technology, corporate events, and business solutions agency—helping ambitious businesses build enduring brands and measurable pipeline under one roof.
            </p>
            <div className="flex items-center gap-4 pt-2 text-xs text-white/75">
              {SITE_CONFIG.social.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white underline-offset-4 hover:underline transition-colors"
                >
                  {soc.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">All Services</Link></li>
              <li><Link to="/events" className="hover:text-white transition-colors">Events Management</Link></li>
              <li><Link to="/industries" className="hover:text-white transition-colors">Industries</Link></li>
              <li><Link to="/work" className="hover:text-white transition-colors">Our Work</Link></li>
              <li><Link to="/insights" className="hover:text-white transition-colors">Insights</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm text-white/75">
              {SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/services/${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.code}. {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Industries */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Industries</h3>
            <ul className="space-y-2 text-sm text-white/75">
              {INDUSTRIES.slice(0, 8).map((ind) => (
                <li key={ind.slug}>
                  <Link
                    to={`/industries/${ind.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {ind.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/industries" className="text-[#93C5FD] hover:underline text-xs font-medium">
                  View all 14 sectors →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact Details */}
          <div className="lg:col-span-2 space-y-3 text-sm text-white/75">
            <h3 className="font-display text-sm font-semibold text-white mb-4">Contact Details</h3>
            <p className="leading-relaxed">{SITE_CONFIG.locationShort}</p>
            <div className="space-y-1.5 pt-1">
              <p>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="font-mono text-xs tabular-nums hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </p>
              <p className="pt-1">
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#93C5FD] hover:text-white transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp Consultation</span>
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link to="/accessibility-statement" className="hover:text-white transition-colors">
              Accessibility Statement
            </Link>
            <a href="/sitemap.xml" className="hover:text-white transition-colors">
              XML Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
