import { useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import { Link } from '../router';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  SERVICE_CATEGORIES,
  getCategoryBySlug,
  getServiceBySlugs,
} from '../data/services';

export function ServicesOverviewPage() {
  const [query, setQuery] = useState('');
  const normalized = query.trim().toLowerCase();

  const filteredCategories = SERVICE_CATEGORIES.map((cat) => {
    if (!normalized) return cat;
    const matchesCat =
      cat.title.toLowerCase().includes(normalized) ||
      cat.summary.toLowerCase().includes(normalized);
    const matchingServices = cat.services.filter(
      (srv) =>
        srv.title.toLowerCase().includes(normalized) ||
        srv.summary.toLowerCase().includes(normalized)
    );
    if (matchesCat) return cat;
    if (matchingServices.length > 0) {
      return { ...cat, services: matchingServices };
    }
    return null;
  }).filter(Boolean);

  return (
    <>
      <SeoHead
        title="Full Service Catalogue | Coders Rank Studios London"
        description="Explore all 10 integrated disciplines from branding and web development to SEO, AI Search, commercial production, corporate events, and business support."
        canonicalPath="/services"
      />

      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14">
          <p className="text-xs font-medium text-[#1E40AF]">Comprehensive Service Catalogue</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413] mt-2 max-w-3xl">
            Every Capability Required to Brand, Market, Build, and Scale.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B4B48] max-w-2xl leading-relaxed">
            Browse our ten core disciplines below or filter by capability to inspect detailed service specifications, deliverables, and outcomes.
          </p>

          <div className="mt-8 max-w-md relative">
            <Search
              className="w-4 h-4 text-[#6B6B68] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <label htmlFor="service-catalogue-search" className="sr-only">
              Filter services
            </label>
            <input
              id="service-catalogue-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search services (e.g., Shopify, GEO, Events, Signage)..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-[#141413]/20 text-sm text-[#141413] focus:outline-none focus:border-[#1E40AF]"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#FAF9F6] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {filteredCategories.length === 0 ? (
            <div className="p-10 bg-white border border-[#141413]/12 text-center space-y-3">
              <p className="font-display text-xl font-semibold text-[#141413]">
                No matching services found for &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="px-4 py-2 bg-[#1E40AF] text-white text-xs font-medium cursor-pointer"
              >
                Clear Filter
              </button>
            </div>
          ) : (
            filteredCategories.map((cat) => {
              if (!cat) return null;
              return (
                <div
                  key={cat.slug}
                  className="bg-white border border-[#141413]/12 p-6 sm:p-8 lg:p-10"
                >
                  <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#141413]/10">
                    <div className="max-w-3xl">
                      <span className="font-mono text-xs text-[#1E40AF] tabular-nums">
                        Discipline {cat.code}
                      </span>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413] mt-1">
                        <Link to={`/services/${cat.slug}`} className="hover:text-[#1E40AF] transition-colors">
                          {cat.title}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm sm:text-base text-[#4B4B48] leading-relaxed">
                        {cat.summary}
                      </p>
                    </div>
                    <Link
                      to={`/services/${cat.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#141413] hover:bg-[#1E40AF] text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>View Discipline Page</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>

                  {cat.complianceNote && (
                    <p className="mt-5 p-3.5 bg-[#F2EFE9] border border-[#141413]/10 text-xs text-[#4B4B48]">
                      {cat.complianceNote}
                    </p>
                  )}

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {cat.services.map((srv) => (
                      <Link
                        key={srv.slug}
                        to={`/services/${cat.slug}/${srv.slug}`}
                        className="group p-4 bg-[#FAF9F6] border border-[#141413]/10 hover:border-[#1E40AF] transition-colors flex flex-col justify-between"
                      >
                        <div>
                          <h3 className="font-display text-base font-semibold text-[#141413] group-hover:text-[#1E40AF] transition-colors">
                            {srv.title}
                          </h3>
                          <p className="mt-1.5 text-xs text-[#4B4B48] leading-relaxed line-clamp-2">
                            {srv.summary}
                          </p>
                        </div>
                        <span className="mt-3 text-xs font-medium text-[#1E40AF]">
                          Service specification →
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      <section className="bg-[#F2EFE9]/60 border-t border-[#141413]/10 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}

export function ServiceCategoryPage({ categorySlug }: { categorySlug: string }) {
  const category = getCategoryBySlug(categorySlug);

  if (!category) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold">Service Discipline Not Found</h1>
        <Link to="/services" className="inline-block px-5 py-2.5 bg-[#1E40AF] text-white text-sm">
          Return to Service Catalogue
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={`${category.title} | Coders Rank Studios London`}
        description={category.summary}
        canonicalPath={`/services/${category.slug}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: category.title,
          description: category.summary,
          provider: {
            '@type': 'ProfessionalService',
            name: 'Coders Rank Studios',
          },
        }}
      />

      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
          <nav aria-label="Breadcrumb" className="text-xs text-[#6B6B68] flex items-center gap-2 mb-6">
            <Link to="/" className="hover:text-[#141413]">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-[#141413]">Services</Link>
            <span>/</span>
            <span className="text-[#141413] font-medium">{category.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className={category.featuredImage ? 'lg:col-span-7' : 'lg:col-span-10'}>
              <span className="font-mono text-xs text-[#1E40AF] tabular-nums">
                Discipline {category.code} · {category.services.length} Capabilities
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413] mt-2">
                {category.title}
              </h1>
              <p className="mt-4 text-lg font-medium text-[#141413] leading-snug">
                {category.headline}
              </p>
              <p className="mt-3 text-base text-[#4B4B48] leading-relaxed">{category.summary}</p>

              {category.complianceNote && (
                <div className="mt-5 p-4 bg-[#F2EFE9] border border-[#141413]/12 text-xs text-[#4B4B48] leading-relaxed">
                  {category.complianceNote}
                </div>
              )}

              <ul className="mt-6 space-y-2.5">
                {category.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-sm text-[#141413]">
                    <Check className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {category.featuredImage && (
              <div className="lg:col-span-5 aspect-[4/3] overflow-hidden border border-[#141413]/12 bg-[#EFECE6]">
                <SafeImage
                  src={category.featuredImage}
                  alt={category.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={category.title}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FAF9F6] border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413] pb-6 border-b border-[#141413]/10">
            All Services Within {category.title}
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.services.map((srv, idx) => (
              <Link
                key={srv.slug}
                to={`/services/${category.slug}/${srv.slug}`}
                className="group bg-white border border-[#141413]/12 hover:border-[#1E40AF] p-6 flex flex-col justify-between transition-colors"
              >
                <div>
                  <span className="font-mono text-xs text-[#6B6B68] tabular-nums">
                    {category.code}.{String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-[#141413] group-hover:text-[#1E40AF] transition-colors mt-1.5">
                    {srv.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B4B48] leading-relaxed">{srv.summary}</p>
                  <ul className="mt-4 pt-4 border-t border-[#141413]/8 space-y-1.5 text-xs text-[#4B4B48]">
                    {srv.deliverables.map((deliv) => (
                      <li key={deliv}>· {deliv}</li>
                    ))}
                  </ul>
                </div>
                <span className="mt-5 text-xs font-medium text-[#1E40AF]">
                  View Service Details →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F2EFE9]/60 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm defaultService={category.title} />
        </div>
      </section>
    </>
  );
}

export function ServiceDetailPage({
  categorySlug,
  serviceSlug,
}: {
  categorySlug: string;
  serviceSlug: string;
}) {
  const result = getServiceBySlugs(categorySlug, serviceSlug);

  if (!result) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold">Service Not Found</h1>
        <Link to="/services" className="inline-block px-5 py-2.5 bg-[#1E40AF] text-white text-sm">
          View All Services
        </Link>
      </div>
    );
  }

  const { category, service } = result;
  const allSiblingServices = category.services.filter((s) => s.slug !== service.slug);

  const deliveryStages = [
    {
      step: '01',
      title: 'Discovery & Commercial Audit',
      detail: `Reviewing your current ${service.title.toLowerCase()} assets, target audience, competitive landscape, and commercial objectives.`,
    },
    {
      step: '02',
      title: 'Strategic Scope & Architecture',
      detail: `Defining clear deliverables, timelines, brand alignment, and measurable KPIs tailored to ${service.idealFor.toLowerCase()}`,
    },
    {
      step: '03',
      title: 'Specialist Execution & QA',
      detail: service.approach,
    },
    {
      step: '04',
      title: 'Handover, Integration & Growth',
      detail: `Ensuring seamless launch, team enablement, and optional ongoing optimisation across our wider creative and marketing teams.`,
    },
  ];

  const faqs = [
    {
      q: `Can ${service.title} be commissioned as a standalone project or part of a retainer?`,
      a: `Both options are available. Many clients begin with a focused project for ${service.title.toLowerCase()} before integrating additional capabilities under a flexible Starter, Growth, or Enterprise retainer.`,
    },
    {
      q: `How does ${service.title} connect with our wider brand and digital marketing?`,
      a: `Because our branding, web engineering, SEO, production, and events teams work under one roof at Coders Rank Studios, deliverables are aligned from day one with zero supplier handoff friction.`,
    },
    {
      q: 'How quickly can we get started?',
      a: 'Following an initial free consultation, we prepare a clear scoped proposal and project schedule—typically kicking off discovery within one week of approval.',
    },
  ];

  return (
    <>
      <SeoHead
        title={`${service.title} | ${category.shortTitle} | Coders Rank Studios`}
        description={service.summary}
        canonicalPath={`/services/${category.slug}/${service.slug}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          serviceType: category.title,
          description: service.summary,
          provider: {
            '@type': 'ProfessionalService',
            name: 'Coders Rank Studios',
          },
        }}
      />

      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
          <nav
            aria-label="Breadcrumb"
            className="text-xs text-[#6B6B68] flex flex-wrap items-center gap-2 mb-6"
          >
            <Link to="/" className="hover:text-[#141413]">Home</Link>
            <span>/</span>
            <Link to="/services" className="hover:text-[#141413]">Services</Link>
            <span>/</span>
            <Link to={`/services/${category.slug}`} className="hover:text-[#141413]">
              {category.title}
            </Link>
            <span>/</span>
            <span className="text-[#141413] font-medium">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              <p className="text-xs font-medium text-[#1E40AF]">
                {category.code}. {category.title}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413]">
                {service.title}
              </h1>
              <p className="text-lg text-[#4B4B48] leading-relaxed">{service.summary}</p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#consultation-form"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1E40AF] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors"
                >
                  <span>Enquire About {service.title}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  to={`/services/${category.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#141413]/20 hover:border-[#141413] text-[#141413] text-sm font-medium transition-colors"
                >
                  <span>All {category.shortTitle} Services</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                <div className="bg-white border border-[#141413]/12 p-6">
                  <h2 className="font-display text-lg font-semibold text-[#141413]">
                    Key Deliverables
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm text-[#4B4B48]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white border border-[#141413]/12 p-6 space-y-4">
                  <div>
                    <h2 className="font-display text-lg font-semibold text-[#141413]">
                      Who It Is Built For
                    </h2>
                    <p className="mt-2 text-sm text-[#4B4B48] leading-relaxed">
                      {service.idealFor}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#141413]/10">
                    <h2 className="font-display text-base font-semibold text-[#141413]">
                      Our Delivery Method
                    </h2>
                    <p className="mt-1.5 text-sm text-[#4B4B48] leading-relaxed">
                      {service.approach}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4-Stage Process */}
              <div className="pt-6">
                <h2 className="font-display text-2xl font-semibold text-[#141413] mb-4">
                  How We Deliver {service.title}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {deliveryStages.map((stage) => (
                    <div key={stage.step} className="bg-white border border-[#141413]/10 p-5">
                      <span className="font-mono text-xs text-[#1E40AF] tabular-nums">
                        {stage.step}
                      </span>
                      <h3 className="font-display text-base font-semibold text-[#141413] mt-1">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#4B4B48] leading-relaxed">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service FAQs */}
              <div className="pt-6">
                <h2 className="font-display text-2xl font-semibold text-[#141413] mb-4">
                  Frequently Asked Questions
                </h2>
                <div className="divide-y divide-[#141413]/10 border-t border-b border-[#141413]/10 bg-white">
                  {faqs.map((faq) => (
                    <div key={faq.q} className="p-5">
                      <h3 className="font-display text-base font-semibold text-[#141413]">
                        {faq.q}
                      </h3>
                      <p className="mt-2 text-sm text-[#4B4B48] leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>

              {category.complianceNote && (
                <div className="p-4 bg-[#F2EFE9] border border-[#141413]/12 text-xs text-[#4B4B48] leading-relaxed">
                  {category.complianceNote}
                </div>
              )}
            </div>

            {/* Sidebar All Services in Discipline */}
            <aside className="lg:col-span-4 space-y-6">
              {category.featuredImage && (
                <div className="aspect-[4/3] overflow-hidden border border-[#141413]/12 bg-[#EFECE6]">
                  <SafeImage
                    src={category.featuredImage}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    fallbackTitle={service.title}
                    fallbackSubtitle={category.title}
                  />
                </div>
              )}

              <div className="bg-white border border-[#141413]/12 p-6 space-y-4">
                <h2 className="font-display text-base font-semibold text-[#141413] pb-3 border-b border-[#141413]/10">
                  All Pages in {category.shortTitle}
                </h2>
                <ul className="space-y-2 text-xs sm:text-sm max-h-[420px] overflow-y-auto pr-1">
                  {allSiblingServices.map((sib) => (
                    <li key={sib.slug}>
                      <Link
                        to={`/services/${category.slug}/${sib.slug}`}
                        className="text-[#4B4B48] hover:text-[#1E40AF] transition-colors flex items-center justify-between gap-2 py-1 border-b border-[#141413]/6"
                      >
                        <span className="truncate">{sib.title}</span>
                        <span className="text-xs shrink-0">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link
                    to={`/services/${category.slug}`}
                    className="text-xs font-medium text-[#1E40AF] hover:underline"
                  >
                    Back to {category.title} Overview →
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-[#F2EFE9]/60 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm defaultService={category.title} />
        </div>
      </section>
    </>
  );
}
