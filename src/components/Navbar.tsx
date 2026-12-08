import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { Link, useRouter } from '../router';
import { SERVICE_CATEGORIES } from '../data/services';
import { SITE_CONFIG } from '../data/siteConfig';

export function Navbar() {
  const { path, navigate } = useRouter();
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeMegaCatIdx, setActiveMegaCatIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [path]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const navLinkClass = (active: boolean) =>
    `relative text-xs lg:text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1.5 border-b-2 ${
      active
        ? 'text-[#141413] border-[#1E40AF]'
        : 'text-[#4B4B48] border-transparent hover:text-[#141413] hover:border-[#141413]/30'
    }`;

  const activeMegaCategory = SERVICE_CATEGORIES[activeMegaCatIdx] || SERVICE_CATEGORIES[0];

  return (
    <header
      ref={megaRef}
      onMouseLeave={() => setMegaOpen(false)}
      className="sticky top-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-3 lg:gap-6 xl:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <Link
          to="/"
          className="font-display text-base lg:text-lg xl:text-xl font-bold tracking-tight text-[#141413] whitespace-nowrap shrink-0"
        >
          Coders Rank Studios
        </Link>

        {/* Zone 2: Clean single-line top navigation bar (visible from 768px md upward) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-2.5 lg:gap-4 xl:gap-6"
        >
          <Link to="/" className={navLinkClass(path === '/')}>
            Home
          </Link>
          <Link to="/about" className={navLinkClass(path === '/about')}>
            About
          </Link>
          <div
            className="relative flex items-center"
            onMouseEnter={() => setMegaOpen(true)}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls="services-mega-menu"
              onClick={() => setMegaOpen((prev) => !prev)}
              className={`flex items-center gap-1 text-xs lg:text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1.5 border-b-2 cursor-pointer ${
                path.startsWith('/services') || megaOpen
                  ? 'text-[#141413] border-[#1E40AF]'
                  : 'text-[#4B4B48] border-transparent hover:text-[#141413] hover:border-[#141413]/30'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  megaOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
          </div>
          <Link to="/industries" className={navLinkClass(path.startsWith('/industries'))}>
            Industries
          </Link>
          <Link to="/events" className={navLinkClass(path === '/events')}>
            Events
          </Link>
          <Link to="/work" className={navLinkClass(path.startsWith('/work'))}>
            Our Work
          </Link>
          <Link to="/insights" className={navLinkClass(path.startsWith('/insights'))}>
            Insights
          </Link>
          <Link to="/contact" className={navLinkClass(path === '/contact')}>
            Contact
          </Link>
        </nav>

        {/* Zone 3: Primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMegaOpen(false);
              navigate('/contact', { scrollToId: 'consultation-form' });
            }}
            className="hidden sm:inline-flex items-center justify-center px-2.5 lg:px-3.5 xl:px-4 py-1.5 lg:py-2 text-[11px] lg:text-xs xl:text-sm font-medium text-white bg-[#1E40AF] hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Book a Free Consultation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#141413] border border-[#141413]/15 hover:bg-[#F2EFE9] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Desktop / Tablet Interactive Services Mega-Menu (all 10 categories + every individual service page) */}
      {megaOpen && (
        <div
          id="services-mega-menu"
          className="hidden md:block border-t border-[#141413]/10 bg-[#FAF9F6] shadow-xl"
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
            <div className="grid grid-cols-12 gap-6 lg:gap-8">
              {/* Left: 10 Discipline Categories */}
              <div className="col-span-5 lg:col-span-4 border-r border-[#141413]/10 pr-4 lg:pr-6">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#141413]/10">
                  <p className="text-xs font-medium text-[#6B6B68]">Service Disciplines</p>
                  <Link
                    to="/services"
                    className="text-xs font-medium text-[#1E40AF] hover:underline whitespace-nowrap"
                  >
                    View All →
                  </Link>
                </div>
                <ul className="space-y-0.5">
                  {SERVICE_CATEGORIES.map((category, idx) => {
                    const isActive = idx === activeMegaCatIdx;
                    return (
                      <li key={category.slug}>
                        <Link
                          to={`/services/${category.slug}`}
                          onMouseEnter={() => setActiveMegaCatIdx(idx)}
                          onFocus={() => setActiveMegaCatIdx(idx)}
                          className={`flex items-center justify-between gap-2 px-3 py-2 text-xs font-medium transition-colors ${
                            isActive
                              ? 'bg-[#141413] text-white'
                              : 'text-[#141413] hover:bg-[#F2EFE9]'
                          }`}
                        >
                          <span className="truncate">
                            <span
                              className={`font-mono mr-2 tabular-nums ${
                                isActive ? 'text-[#93C5FD]' : 'text-[#6B6B68]'
                              }`}
                            >
                              {category.code}
                            </span>
                            {category.title}
                          </span>
                          <ArrowRight
                            className={`w-3.5 h-3.5 shrink-0 ${
                              isActive ? 'text-white' : 'text-[#6B6B68]'
                            }`}
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Right: All Individual Service Pages inside hovered/active discipline */}
              <div className="col-span-7 lg:col-span-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-3 mb-4 border-b border-[#141413]/10">
                    <div>
                      <span className="font-mono text-xs text-[#1E40AF] tabular-nums">
                        Discipline {activeMegaCategory.code} · {activeMegaCategory.services.length}{' '}
                        Dedicated Service Pages
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#141413] mt-0.5">
                        {activeMegaCategory.title}
                      </h3>
                    </div>
                    <Link
                      to={`/services/${activeMegaCategory.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Open Discipline Overview</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-2 max-h-[280px] overflow-y-auto pr-1">
                    {activeMegaCategory.services.map((srv) => (
                      <Link
                        key={srv.slug}
                        to={`/services/${activeMegaCategory.slug}/${srv.slug}`}
                        className="group py-1.5 border-b border-[#141413]/8 hover:border-[#1E40AF] text-xs text-[#4B4B48] hover:text-[#1E40AF] transition-colors flex items-center justify-between gap-2"
                      >
                        <span className="truncate">{srv.title}</span>
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                          →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Bottom Quick Bar */}
                <div className="mt-5 pt-4 border-t border-[#141413]/10 flex items-center justify-between text-xs text-[#4B4B48]">
                  <div className="flex items-center gap-5">
                    <Link
                      to="/events"
                      className="font-medium text-[#141413] hover:text-[#1E40AF] transition-colors"
                    >
                      Events Management Practice →
                    </Link>
                    <a
                      href={SITE_CONFIG.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-[#141413] hover:text-[#1E40AF] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
                      <span>WhatsApp Quick Enquiry</span>
                    </a>
                  </div>
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="text-[#141413] hover:text-[#1E40AF]"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Responsive Mobile Drawer (< 768px) */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#141413]/10 bg-[#FAF9F6] max-h-[82vh] overflow-y-auto">
          <div className="px-4 py-6 space-y-4">
            <nav aria-label="Mobile navigation" className="divide-y divide-[#141413]/10">
              <Link
                to="/"
                className="py-3.5 text-base font-medium text-[#141413] hover:text-[#1E40AF] flex items-center justify-between"
              >
                <span>Home</span>
                <span className="text-[#6B6B68]">→</span>
              </Link>
              <Link
                to="/about"
                className="py-3.5 text-base font-medium text-[#141413] hover:text-[#1E40AF] flex items-center justify-between"
              >
                <span>About</span>
                <span className="text-[#6B6B68]">→</span>
              </Link>

              <div className="py-3.5">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="w-full text-base font-medium text-[#141413] flex items-center justify-between cursor-pointer"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="mt-3 pl-3 space-y-2 border-l border-[#141413]/15">
                    <Link
                      to="/services"
                      className="block py-1 text-sm font-semibold text-[#1E40AF]"
                    >
                      All Services Catalogue →
                    </Link>
                    {SERVICE_CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/services/${cat.slug}`}
                        className="block py-1 text-sm text-[#4B4B48] hover:text-[#1E40AF]"
                      >
                        {cat.code}. {cat.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {[
                { label: 'Industries', to: '/industries' },
                { label: 'Events', to: '/events' },
                { label: 'Our Work', to: '/work' },
                { label: 'Insights', to: '/insights' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="py-3.5 text-base font-medium text-[#141413] hover:text-[#1E40AF] flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="text-[#6B6B68]">→</span>
                </Link>
              ))}
            </nav>

            <div className="pt-3 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => navigate('/contact', { scrollToId: 'consultation-form' })}
                className="w-full py-3 px-4 bg-[#1E40AF] text-white text-sm font-medium text-center cursor-pointer"
              >
                Book a Free Consultation
              </button>
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-[#F2EFE9] border border-[#141413]/15 text-[#141413] text-sm font-medium flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
                <span>WhatsApp ({SITE_CONFIG.contact.whatsappDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
