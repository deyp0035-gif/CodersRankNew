import { MessageCircle } from 'lucide-react';
import { RouterProvider, useRouter } from './router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { SITE_CONFIG } from './data/siteConfig';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import {
  ServicesOverviewPage,
  ServiceCategoryPage,
  ServiceDetailPage,
} from './pages/ServicesPages';
import { EventsPage } from './pages/EventsPage';
import { IndustriesPage, IndustryDetailPage } from './pages/IndustriesPages';
import { WorkPage, CaseStudyPage } from './pages/PortfolioPages';
import { InsightsPage, ArticleDetailPage } from './pages/InsightsPages';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function PageView() {
  const { path } = useRouter();

  if (path === '/') return <HomePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/services') return <ServicesOverviewPage />;
  if (path === '/events') return <EventsPage />;
  if (path === '/industries') return <IndustriesPage />;
  if (path === '/work') return <WorkPage />;
  if (path === '/insights') return <InsightsPage />;
  if (path === '/contact') return <ContactPage />;

  if (path === '/privacy-policy') return <LegalPage docKey="privacy-policy" />;
  if (path === '/cookie-policy') return <LegalPage docKey="cookie-policy" />;
  if (path === '/terms-and-conditions') return <LegalPage docKey="terms-and-conditions" />;
  if (path === '/accessibility-statement') return <LegalPage docKey="accessibility-statement" />;

  if (path.startsWith('/services/')) {
    const parts = path.replace('/services/', '').split('/').filter(Boolean);
    if (parts.length === 1) {
      return <ServiceCategoryPage categorySlug={parts[0]} />;
    }
    if (parts.length >= 2) {
      return <ServiceDetailPage categorySlug={parts[0]} serviceSlug={parts[1]} />;
    }
  }

  if (path.startsWith('/industries/')) {
    const slug = path.replace('/industries/', '').split('/')[0];
    return <IndustryDetailPage industrySlug={slug} />;
  }

  if (path.startsWith('/work/')) {
    const slug = path.replace('/work/', '').split('/')[0];
    return <CaseStudyPage projectSlug={slug} />;
  }

  if (path.startsWith('/insights/')) {
    const slug = path.replace('/insights/', '').split('/')[0];
    return <ArticleDetailPage articleSlug={slug} />;
  }

  return <HomePage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141413]">
        <Navbar />
        <main className="flex-1">
          <PageView />
        </main>
        <Footer />
        <CookieBanner />

        {/* Subtle WhatsApp Shortcut (Desktop & Mobile compact, within 15% mobile sticky cap) */}
        <a
          href={SITE_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Contact Coders Rank Studios on WhatsApp"
          className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 px-3.5 py-2.5 bg-[#141413] hover:bg-[#1E40AF] text-white text-xs font-medium shadow-lg transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-[#93C5FD]" aria-hidden="true" />
          <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
        </a>
      </div>
    </RouterProvider>
  );
}
