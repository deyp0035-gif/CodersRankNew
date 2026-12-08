import { useState } from 'react';
import { Check } from 'lucide-react';
import { Link } from '../router';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  DEMONSTRATION_PROJECTS,
  PORTFOLIO_CATEGORIES,
  getProjectBySlug,
  type PortfolioCategory,
} from '../data/portfolio';

export function WorkPage() {
  const [filter, setFilter] = useState<PortfolioCategory>('All');

  const projects =
    filter === 'All'
      ? DEMONSTRATION_PROJECTS
      : DEMONSTRATION_PROJECTS.filter((p) => p.categories.includes(filter));

  return (
    <>
      <SeoHead
        title="Our Work & Demonstration Case Studies | Coders Rank Studios London"
        description="Explore illustrative demonstration projects across branding, web design, web development, SEO, advertising, photography, print, and corporate events."
        canonicalPath="/work"
      />

      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14">
          <p className="text-xs font-medium text-[#1E40AF]">
            Portfolio &amp; Case Studies · Demonstration Showcases
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413] mt-2 max-w-3xl">
            Work Designed Around Commercial Outcomes.
          </h1>
          <p className="mt-4 text-base text-[#4B4B48] max-w-2xl leading-relaxed">
            Each showcase below is clearly labelled as a demonstration project illustrating our methodology, service scope, and reporting standards until verified client engagements are published.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter portfolio">
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(category)}
                  className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#141413] text-white border-[#141413]'
                      : 'bg-white text-[#4B4B48] border-[#141413]/15 hover:border-[#141413]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FAF9F6] border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((proj) => (
            <Link
              key={proj.slug}
              to={`/work/${proj.slug}`}
              className="group bg-white border border-[#141413]/12 hover:border-[#1E40AF] transition-colors flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-[#EFECE6] border-b border-[#141413]/10">
                  <SafeImage
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    fallbackTitle={proj.title}
                    fallbackSubtitle={proj.label}
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-center gap-2 text-xs text-[#6B6B68]">
                    <span className="font-medium text-[#1E40AF]">{proj.label}</span>
                    <span aria-hidden="true">·</span>
                    <span>{proj.sector}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#141413] group-hover:text-[#1E40AF] transition-colors mt-2">
                    {proj.title}
                  </h2>
                  <p className="mt-3 text-sm text-[#4B4B48] leading-relaxed">{proj.summary}</p>
                </div>
              </div>
              <div className="px-7 pb-6 pt-3 border-t border-[#141413]/8 flex items-center justify-between text-xs">
                <span className="text-[#6B6B68]">{proj.categories.join(' · ')}</span>
                <span className="font-medium text-[#1E40AF]">Read Full Case Study →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-[#F2EFE9]/60 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}

export function CaseStudyPage({ projectSlug }: { projectSlug: string }) {
  const project = getProjectBySlug(projectSlug);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold">Case Study Not Found</h1>
        <Link to="/work" className="inline-block px-5 py-2.5 bg-[#1E40AF] text-white text-sm">
          Return to Our Work
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={`${project.title} (${project.label}) | Coders Rank Studios`}
        description={project.summary}
        canonicalPath={`/work/${project.slug}`}
      />

      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
          <nav aria-label="Breadcrumb" className="text-xs text-[#6B6B68] flex items-center gap-2 mb-6">
            <Link to="/" className="hover:text-[#141413]">Home</Link>
            <span>/</span>
            <Link to="/work" className="hover:text-[#141413]">Our Work</Link>
            <span>/</span>
            <span className="text-[#141413] font-medium">{project.label}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B6B68]">
            <span className="font-medium text-[#1E40AF]">{project.label}</span>
            <span aria-hidden="true">·</span>
            <span>{project.sector}</span>
            <span aria-hidden="true">·</span>
            <span>{project.categories.join(' / ')}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141413] mt-3 max-w-4xl">
            {project.title}
          </h1>

          <div className="mt-8 aspect-[16/9] max-h-[540px] overflow-hidden border border-[#141413]/12 bg-[#EFECE6]">
            <SafeImage
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
              fallbackTitle={project.title}
              fallbackSubtitle={project.label}
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FAF9F6] border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#141413]">
                Client Overview (Demonstration Context)
              </h2>
              <p className="mt-3 text-base text-[#4B4B48] leading-relaxed">
                {project.clientOverview}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-[#141413]/12 p-6">
                <h3 className="font-display text-lg font-semibold text-[#141413]">
                  Project Objectives
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#4B4B48]">
                  {project.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#141413]/12 p-6">
                <h3 className="font-display text-lg font-semibold text-[#141413]">
                  Challenges Identified
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#4B4B48]">
                  {project.challenges.map((ch) => (
                    <li key={ch} className="leading-relaxed">
                      · {ch}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-[#141413]">Our Approach</h2>
              <div className="mt-4 space-y-3">
                {project.approach.map((step, i) => (
                  <div key={step} className="bg-white border border-[#141413]/10 p-5 flex gap-4">
                    <span className="font-mono text-xs text-[#1E40AF] tabular-nums mt-0.5">
                      0{i + 1}
                    </span>
                    <p className="text-sm text-[#4B4B48] leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-semibold text-[#141413]">
                Results &amp; Measurable Outcomes Framework
              </h2>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {project.outcomes.map((out) => (
                  <div key={out.metric} className="bg-[#141413] text-white p-6">
                    <p className="font-display text-lg font-semibold text-[#93C5FD]">
                      {out.metric}
                    </p>
                    <p className="mt-2 text-xs text-white/75 leading-relaxed">{out.context}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-[#141413]/12 p-6">
              <h3 className="font-display text-base font-semibold text-[#141413] pb-3 border-b border-[#141413]/10">
                Services Delivered
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-[#4B4B48]">
                {project.servicesDelivered.map((srv) => (
                  <li key={srv} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{srv}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F2EFE9] border border-[#141413]/10 p-6 space-y-3 text-xs text-[#4B4B48]">
              <p className="font-semibold text-[#141413]">Demonstration Disclaimer</p>
              <p className="leading-relaxed">
                This page is a clearly marked illustrative demonstration case study. No client names or performance statistics have been fabricated.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-[#F2EFE9]/60 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm defaultIndustry={project.sector} />
        </div>
      </section>
    </>
  );
}
