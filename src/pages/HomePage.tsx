import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, Check, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useRouter } from '../router';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { SITE_CONFIG } from '../data/siteConfig';
import { SERVICE_CATEGORIES } from '../data/services';
import { EVENTS_OVERVIEW } from '../data/events';
import { INDUSTRIES } from '../data/industries';
import {
  DEMONSTRATION_PROJECTS,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
} from '../data/portfolio';
import { PACKAGE_TIERS } from '../data/packages';
import { TESTIMONIALS } from '../data/testimonials';
import { INSIGHT_ARTICLES } from '../data/insights';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand your business, objectives, audience and challenges.',
  },
  {
    step: '02',
    title: 'Strategise',
    description: 'Develop a clear, commercially focused strategy.',
  },
  {
    step: '03',
    title: 'Create & Deliver',
    description: 'Bring the strategy to life through design, technology, marketing and execution.',
  },
  {
    step: '04',
    title: 'Optimise & Grow',
    description: 'Monitor performance, refine activities and identify new opportunities.',
  },
];

const WHY_PARTNER_POINTS = [
  {
    title: 'One partner for multiple business needs',
    text: 'Eliminate fragmented freelancers by uniting branding, digital build, marketing, media production, events, and operational support.',
  },
  {
    title: 'Integrated creative and marketing expertise',
    text: 'Strategists, designers, engineers, and event producers collaborate under one roof so messaging and execution never drift.',
  },
  {
    title: 'Tailored business solutions',
    text: 'Every engagement is scoped around your sector realities, internal bandwidth, and commercial stage rather than rigid templates.',
  },
  {
    title: 'Commercially focused strategies',
    text: 'Creative craft is anchored directly to pipeline quality, conversion rates, tender readiness, and customer retention.',
  },
  {
    title: 'Transparent communication',
    text: 'Clear schedules, direct consultant access, and plain-English reporting without vanity metrics or hidden retainers.',
  },
  {
    title: 'Flexible service packages',
    text: 'Start with a focused launch brief or scale into an integrated Starter, Growth, or Enterprise partnership.',
  },
  {
    title: 'Dedicated project support',
    text: 'Accountable delivery leads manage timelines, vendors, print proofs, and launches end to end.',
  },
  {
    title: 'Long-term partnership approach',
    text: 'We build enduring systems and institutional knowledge designed to compound across years, not isolated campaigns.',
  },
];

export function HomePage() {
  const { navigate } = useRouter();
  const [activeCategoryIdx, setActiveCategoryIdx] = useState(0);
  const [activePortfolioFilter, setActivePortfolioFilter] = useState<PortfolioCategory>('All');

  const activeCategory = SERVICE_CATEGORIES[activeCategoryIdx];
  const filteredProjects =
    activePortfolioFilter === 'All'
      ? DEMONSTRATION_PROJECTS
      : DEMONSTRATION_PROJECTS.filter((proj) =>
          proj.categories.includes(activePortfolioFilter)
        );

  return (
    <>
      <SeoHead
        title="Coders Rank Studios — London Creative, Digital Growth & Business Solutions Agency"
        description="From ambitious startups to established businesses, Coders Rank Studios unites brand strategy, web design, SEO, corporate events, and business support under one roof."
        canonicalPath="/"
      />

      {/* 1. HERO SECTION */}
      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Editorial Copy */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div className="space-y-6">
                <p className="text-xs font-medium text-[#4B4B48] tracking-wide">
                  Clerkenwell, London · Creative, Technology, Marketing &amp; Events
                </p>

                <h1 className="font-display text-[clamp(2.3rem,4.1vw,3.75rem)] font-bold leading-[1.04] tracking-tight text-[#141413]">
                  WE BUILD BRANDS.
                  <br />
                  WE CREATE EXPERIENCES.
                  <br />
                  <span className="text-[#1E40AF]">WE GROW BUSINESSES.</span>
                </h1>

                <p className="text-base sm:text-lg text-[#4B4B48] leading-relaxed max-w-xl">
                  From ambitious startups to established businesses, we bring strategy, creativity, technology and marketing together to help brands stand out, connect with customers and grow.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('/', { scrollToId: 'services-explorer' })}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1E40AF] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Our Services</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate('/', { scrollToId: 'consultation-form' })}
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent border border-[#141413]/25 hover:border-[#141413] text-[#141413] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Let&apos;s Talk About Your Project</span>
                  </button>
                </div>
              </div>

              <div className="mt-10 pt-6 border-t border-[#141413]/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#4B4B48]">
                <span>10 Integrated Disciplines · 14 Core Industries</span>
                <a
                  href={SITE_CONFIG.contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#141413] hover:text-[#1E40AF] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#1E40AF]" aria-hidden="true" />
                  <span>Direct WhatsApp Desk</span>
                </a>
              </div>
            </div>

            {/* Hero Visual Composition */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col gap-3"
            >
              <div className="relative aspect-[16/10] lg:flex-1 min-h-[280px] overflow-hidden border border-[#141413]/12 bg-[#EFECE6]">
                <SafeImage
                  src={SITE_CONFIG.images.heroShowcase}
                  alt="Coders Rank Studios London agency desk displaying web design mockup, linen brand stationery, and material swatches"
                  className="w-full h-full object-cover"
                  fallbackTitle="Coders Rank Studios Showcase"
                  fallbackSubtitle="Brand Identity · Web Design · Growth Strategy"
                />
              </div>

              {/* Architectural Discipline Strip beneath Hero Media */}
              <div className="grid grid-cols-3 gap-3">
                <Link
                  to="/services/branding-and-creative-design"
                  className="group p-3.5 bg-white border border-[#141413]/10 hover:border-[#1E40AF] transition-colors"
                >
                  <p className="font-mono text-[11px] text-[#6B6B68] tabular-nums">01</p>
                  <p className="font-display text-sm font-semibold text-[#141413] group-hover:text-[#1E40AF] mt-1">
                    Brand &amp; Identity
                  </p>
                  <p className="text-xs text-[#6B6B68] mt-0.5 truncate">Guidelines · Print · Decks</p>
                </Link>

                <Link
                  to="/services/website-design-and-development"
                  className="group p-3.5 bg-white border border-[#141413]/10 hover:border-[#1E40AF] transition-colors"
                >
                  <p className="font-mono text-[11px] text-[#6B6B68] tabular-nums">02</p>
                  <p className="font-display text-sm font-semibold text-[#141413] group-hover:text-[#1E40AF] mt-1">
                    Web &amp; Growth
                  </p>
                  <p className="text-xs text-[#6B6B68] mt-0.5 truncate">UI/UX · SEO · AI Search</p>
                </Link>

                <Link
                  to="/events"
                  className="group p-3.5 bg-white border border-[#141413]/10 hover:border-[#1E40AF] transition-colors"
                >
                  <p className="font-mono text-[11px] text-[#6B6B68] tabular-nums">06</p>
                  <p className="font-display text-sm font-semibold text-[#141413] group-hover:text-[#1E40AF] mt-1">
                    Corporate Events
                  </p>
                  <p className="text-xs text-[#6B6B68] mt-0.5 truncate">Summits · Launches · Expo</p>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. TRUST & INTRODUCTION SECTION */}
      <section className="border-b border-[#141413]/10 bg-[#F2EFE9]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#1E40AF]">Integrated Capability</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mt-2">
                Everything Your Business Needs. All Under One Roof.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-base text-[#4B4B48] leading-relaxed">
              <p>
                We bring together creative thinking, technical expertise and commercial strategy to deliver solutions that help businesses move forward.
              </p>
              <p>
                From building your brand identity and developing your website to generating leads, managing campaigns and organising corporate events, we provide joined-up support at every stage.
              </p>
            </div>
          </div>

          {/* Editable Trust Strip (Explicitly Placeholder-Marked) */}
          <div className="mt-12 pt-10 border-t border-[#141413]/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SITE_CONFIG.trustMetrics.map((metric) => (
              <div key={metric.label} className="bg-white border border-[#141413]/10 p-6">
                <p className="font-display text-3xl font-bold tracking-tight text-[#141413] tabular-nums">
                  {metric.value}
                </p>
                <p className="text-sm font-medium text-[#141413] mt-2">{metric.label}</p>
                <p className="text-xs text-[#6B6B68] mt-1">{metric.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE COMPREHENSIVE SERVICE EXPLORER */}
      <section id="services-explorer" className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#141413]/10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#1E40AF]">Our Services</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mt-2">
                Ten Disciplines Engineered to Work Together.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
            >
              <span>Browse Full Service Index</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Selector Column */}
            <div className="lg:col-span-4 divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10">
              {SERVICE_CATEGORIES.map((category, idx) => {
                const isActive = idx === activeCategoryIdx;
                return (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => setActiveCategoryIdx(idx)}
                    className={`w-full text-left py-3.5 px-3 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#141413] text-white'
                        : 'hover:bg-[#F2EFE9] text-[#141413]'
                    }`}
                  >
                    <div className="flex items-baseline gap-3 min-w-0">
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isActive ? 'text-[#93C5FD]' : 'text-[#6B6B68]'
                        }`}
                      >
                        {category.code}
                      </span>
                      <span className="font-display text-sm sm:text-base font-medium truncate">
                        {category.title}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-xs tabular-nums shrink-0 ${
                        isActive ? 'text-white/70' : 'text-[#6B6B68]'
                      }`}
                    >
                      {category.services.length}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right Active Category Detail Panel */}
            <div className="lg:col-span-8 bg-white border border-[#141413]/12 p-6 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#141413]/10">
                <div>
                  <p className="font-mono text-xs text-[#1E40AF] tabular-nums">
                    Discipline {activeCategory.code} · {activeCategory.services.length} Services
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413] mt-1">
                    {activeCategory.title}
                  </h3>
                </div>
                <Link
                  to={`/services/${activeCategory.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1E40AF] hover:bg-[#1D4ED8] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Discipline</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className={activeCategory.featuredImage ? 'md:col-span-7' : 'md:col-span-12'}>
                  <p className="text-base font-medium text-[#141413] leading-snug">
                    {activeCategory.headline}
                  </p>
                  <p className="mt-3 text-sm text-[#4B4B48] leading-relaxed">
                    {activeCategory.summary}
                  </p>
                  {activeCategory.complianceNote && (
                    <p className="mt-4 p-3 bg-[#F2EFE9] border border-[#141413]/10 text-xs text-[#4B4B48] leading-relaxed">
                      {activeCategory.complianceNote}
                    </p>
                  )}
                </div>

                {activeCategory.featuredImage && (
                  <div className="md:col-span-5 aspect-[4/3] overflow-hidden border border-[#141413]/10 bg-[#EFECE6]">
                    <SafeImage
                      src={activeCategory.featuredImage}
                      alt={activeCategory.title}
                      className="w-full h-full object-cover"
                      fallbackTitle={activeCategory.title}
                    />
                  </div>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-[#141413]/10">
                <p className="text-xs font-medium text-[#6B6B68] mb-4">
                  Individual Capabilities (Select any service for full specification)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-2.5">
                  {activeCategory.services.map((srv) => (
                    <Link
                      key={srv.slug}
                      to={`/services/${activeCategory.slug}/${srv.slug}`}
                      className="group flex items-center justify-between gap-2 py-1.5 border-b border-[#141413]/8 hover:border-[#1E40AF] text-xs sm:text-sm text-[#141413] hover:text-[#1E40AF] transition-colors"
                    >
                      <span className="truncate">{srv.title}</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 shrink-0 opacity-40 group-hover:opacity-100 transition-opacity"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DEDICATED EVENTS ORGANISING & MANAGEMENT PILLAR */}
      <section className="border-b border-[#141413]/10 bg-[#141413] text-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-medium text-[#93C5FD]">
                  Flagship Practice · Events Organising &amp; Management
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white mt-2">
                  {EVENTS_OVERVIEW.headline}
                </h2>
                <p className="mt-4 text-base text-white/75 leading-relaxed">
                  {EVENTS_OVERVIEW.subheadline}
                </p>
              </div>

              <div className="space-y-4 pt-2">
                {EVENTS_OVERVIEW.pillars.map((pillar) => (
                  <div
                    key={pillar.code}
                    className="p-5 bg-white/5 border border-white/12"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#93C5FD] tabular-nums">
                        {pillar.code}
                      </span>
                      <h3 className="font-display text-base font-semibold text-white">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs text-white/70 leading-relaxed">
                      {pillar.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E40AF] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Explore Corporate Events Practice</span>
                </Link>
                <button
                  type="button"
                  onClick={() => navigate('/contact', { scrollToId: 'consultation-form' })}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/25 hover:border-white text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Brief an Upcoming Event</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="relative aspect-[16/10] lg:flex-1 min-h-[280px] overflow-hidden border border-white/15">
                <SafeImage
                  src={EVENTS_OVERVIEW.heroImage}
                  alt="London corporate conference and brand activation event produced in an architectural limestone atrium"
                  className="w-full h-full object-cover"
                  fallbackTitle="Corporate Conferences & Activations"
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {[
                  'Industry Conferences',
                  'Product Launches',
                  'Exhibitions & Trade Shows',
                  'Networking Breakfasts',
                  'Awards & Gala Dinners',
                  'On-Site Production',
                ].map((label) => (
                  <div
                    key={label}
                    className="px-3.5 py-2.5 bg-white/5 border border-white/12 text-white/85 truncate"
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES WE SERVE */}
      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#141413]/10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#1E40AF]">Sector Expertise</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mt-2">
                Industries We Serve Across the UK.
              </h2>
              <p className="mt-3 text-base text-[#4B4B48]">
                Every sector carries distinct buyer expectations, compliance rules, and commercial cycles. Explore tailored strategies for your market.
              </p>
            </div>
            <Link
              to="/industries"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All 14 Industries</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {INDUSTRIES.map((industry, index) => (
              <Link
                key={industry.slug}
                to={`/industries/${industry.slug}`}
                className="group bg-white border border-[#141413]/10 hover:border-[#1E40AF] p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <span className="font-mono text-xs text-[#6B6B68] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#141413] group-hover:text-[#1E40AF] transition-colors mt-1.5">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#4B4B48] leading-relaxed line-clamp-2">
                    {industry.sectorSummary}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-[#1E40AF]">
                  <span>Sector solutions</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR APPROACH */}
      <section className="border-b border-[#141413]/10 bg-[#F2EFE9]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#1E40AF]">Our Approach</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mt-2">
              A Better Way to Build and Grow Your Business.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-[#141413]/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-sm font-medium text-[#1E40AF] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#141413] mt-3">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#4B4B48] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FEATURED DEMONSTRATION PROJECTS */}
      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#141413]/10">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#1E40AF]">
                Our Work · Clearly Labelled Demonstration Projects
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mt-2">
                Illustrative Case Studies Across Every Discipline.
              </h2>
              <p className="mt-2 text-sm text-[#4B4B48]">
                These demonstration showcases illustrate our deliverables, strategic methodology, and reporting frameworks until verified client case studies are published.
              </p>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
            >
              <span>View All Case Studies</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Portfolio Category Filter Bar */}
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by discipline">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = activePortfolioFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActivePortfolioFilter(category)}
                  className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#141413] text-white border-[#141413]'
                      : 'bg-white text-[#4B4B48] border-[#141413]/15 hover:border-[#141413] hover:text-[#141413]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Filtered Demonstration Project Cards */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Link
                key={project.slug}
                to={`/work/${project.slug}`}
                className="group bg-white border border-[#141413]/12 hover:border-[#1E40AF] transition-colors flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#EFECE6] border-b border-[#141413]/10">
                    <SafeImage
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      fallbackTitle={project.title}
                      fallbackSubtitle={project.label}
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#6B6B68]">
                      <span className="font-medium text-[#1E40AF]">{project.label}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.sector}</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#141413] group-hover:text-[#1E40AF] transition-colors mt-2">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4B4B48] leading-relaxed line-clamp-3">
                      {project.summary}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-[#141413]/8 flex items-center justify-between text-xs">
                  <span className="text-[#6B6B68] truncate">
                    {project.categories.join(' · ')}
                  </span>
                  <span className="font-medium text-[#1E40AF] whitespace-nowrap shrink-0 ml-2">
                    Case Study →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. WHY WORK WITH US & PACKAGES / RETAINERS */}
      <section className="border-b border-[#141413]/10 bg-[#F2EFE9]/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          {/* Why Work With Us */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-[#141413]/10">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#1E40AF]">Why Work With Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mt-2">
                More Than an Agency. Your Business Growth Partner.
              </h2>
              <p className="mt-4 text-sm text-[#4B4B48] leading-relaxed">
                Designed for founders, managing directors, and marketing leaders who value senior accountability across every creative, technical, and operational touchpoint.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_PARTNER_POINTS.map((point, i) => (
                <div key={point.title} className="bg-white border border-[#141413]/10 p-5">
                  <span className="font-mono text-xs text-[#6B6B68] tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-base font-semibold text-[#141413] mt-1.5">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4B4B48] leading-relaxed">{point.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Packages & Retainers */}
          <div className="pt-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium text-[#1E40AF]">Packages &amp; Retainers</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mt-2">
                  Flexible Engagement Models Built Around Your Stage of Growth.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => navigate('/contact', { scrollToId: 'consultation-form' })}
                className="text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Enquire About a Bespoke Package →
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {PACKAGE_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  className={`p-7 flex flex-col justify-between border ${
                    tier.highlighted
                      ? 'bg-[#141413] text-white border-[#141413]'
                      : 'bg-white text-[#141413] border-[#141413]/12'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold tracking-tight">
                        {tier.name}
                      </h3>
                      {tier.highlighted && (
                        <span className="text-xs font-medium text-[#93C5FD]">
                          Most Popular Retainer
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-sm font-medium mt-1.5 ${
                        tier.highlighted ? 'text-white/85' : 'text-[#1E40AF]'
                      }`}
                    >
                      {tier.subtitle}
                    </p>
                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        tier.highlighted ? 'text-white/75' : 'text-[#4B4B48]'
                      }`}
                    >
                      {tier.description}
                    </p>

                    <div
                      className={`mt-6 pt-5 border-t ${
                        tier.highlighted ? 'border-white/15' : 'border-[#141413]/10'
                      }`}
                    >
                      <p
                        className={`text-xs font-medium mb-3 ${
                          tier.highlighted ? 'text-white/70' : 'text-[#6B6B68]'
                        }`}
                      >
                        Typical Scope Includes
                      </p>
                      <ul className="space-y-2.5 text-sm">
                        {tier.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                tier.highlighted ? 'text-[#93C5FD]' : 'text-[#1E40AF]'
                              }`}
                              aria-hidden="true"
                            />
                            <span className={tier.highlighted ? 'text-white/90' : 'text-[#141413]'}>
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-current/10">
                    <button
                      type="button"
                      onClick={() => navigate('/contact', { scrollToId: 'consultation-form' })}
                      className={`w-full py-3 px-4 text-sm font-medium transition-colors cursor-pointer ${
                        tier.highlighted
                          ? 'bg-[#1E40AF] hover:bg-[#2563EB] text-white'
                          : 'bg-[#141413] hover:bg-[#2B2B29] text-white'
                      }`}
                    >
                      {tier.ctaLabel}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. CLIENT PERSPECTIVES & INSIGHTS PREVIEW */}
      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 space-y-20">
          {/* Client Perspectives */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#1E40AF]">
                  Client Perspectives · Integrated Growth Impact
                </p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#141413] mt-1.5">
                  How Joined-Up Strategy Supports Commercial Growth.
                </h2>
              </div>
              <p className="text-xs text-[#6B6B68]">
                Illustrative sector scenarios across branding, events, search marketing &amp; operations
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.id}
                  className="bg-white border border-[#141413]/12 p-6 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-medium text-[#1E40AF] mb-3">
                      {item.categoryLabel}
                    </p>
                    <p className="text-sm text-[#141413] leading-relaxed">{item.quote}</p>
                  </div>
                  <footer className="mt-6 pt-4 border-t border-[#141413]/10 text-xs">
                    <p className="font-semibold text-[#141413]">
                      {item.role} · {item.industry}
                    </p>
                    <p className="text-[#6B6B68] mt-0.5">
                      {item.company} / {item.projectType}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Insights & Resources Preview */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#141413]/10">
              <div>
                <p className="text-xs font-medium text-[#1E40AF]">Insights &amp; Resources</p>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#141413] mt-1.5">
                  Briefings on Search, Design, Events &amp; Commercial Growth.
                </h2>
              </div>
              <Link
                to="/insights"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E40AF] hover:underline whitespace-nowrap shrink-0"
              >
                <span>All Articles &amp; Guides</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {INSIGHT_ARTICLES.slice(0, 3).map((article) => (
                <Link
                  key={article.slug}
                  to={`/insights/${article.slug}`}
                  className="group bg-white border border-[#141413]/12 hover:border-[#1E40AF] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#EFECE6] border-b border-[#141413]/10">
                      <SafeImage
                        src={article.featuredImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        fallbackTitle={article.title}
                        fallbackSubtitle={article.category}
                      />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-[#6B6B68]">
                        <span className="text-[#1E40AF] font-medium">{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#141413] group-hover:text-[#1E40AF] transition-colors mt-2">
                        {article.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4B4B48] line-clamp-3 leading-relaxed">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-6 pb-5 text-xs font-medium text-[#1E40AF]">
                    Read Briefing →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. CONTACT & LEAD GENERATION */}
      <section className="bg-[#F2EFE9]/60 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
