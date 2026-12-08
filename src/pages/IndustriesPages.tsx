import { ArrowRight, Check } from 'lucide-react';
import { Link } from '../router';
import { SeoHead } from '../components/SeoHead';
import { EnquiryForm } from '../components/EnquiryForm';
import { INDUSTRIES, getIndustryBySlug } from '../data/industries';

export function IndustriesPage() {
  return (
    <>
      <SeoHead
        title="Industries We Serve | Coders Rank Studios London"
        description="Tailored creative, web development, digital marketing, event, and operational solutions across 14 UK industries."
        canonicalPath="/industries"
      />

      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14">
          <p className="text-xs font-medium text-[#1E40AF]">Sector Expertise</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413] mt-2 max-w-3xl">
            Commercial Solutions Tailored to Your Sector.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#4B4B48] max-w-2xl leading-relaxed">
            From construction and healthcare to SaaS, hospitality, and corporate organisations, explore how we address specific sector growth challenges.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#FAF9F6] border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {INDUSTRIES.map((ind, idx) => (
            <Link
              key={ind.slug}
              to={`/industries/${ind.slug}`}
              className="group bg-white border border-[#141413]/12 hover:border-[#1E40AF] p-7 flex flex-col justify-between transition-colors"
            >
              <div>
                <span className="font-mono text-xs text-[#6B6B68] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h2 className="font-display text-xl font-semibold text-[#141413] group-hover:text-[#1E40AF] transition-colors mt-2">
                  {ind.title}
                </h2>
                <p className="mt-3 text-sm text-[#4B4B48] leading-relaxed">{ind.sectorSummary}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-[#1E40AF]">
                <span>Explore {ind.shortTitle} Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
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

export function IndustryDetailPage({ industrySlug }: { industrySlug: string }) {
  const industry = getIndustryBySlug(industrySlug);

  if (!industry) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold">Industry Page Not Found</h1>
        <Link to="/industries" className="inline-block px-5 py-2.5 bg-[#1E40AF] text-white text-sm">
          View All Industries
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={`${industry.title} Marketing, Web & Business Solutions | Coders Rank Studios`}
        description={industry.sectorSummary}
        canonicalPath={`/industries/${industry.slug}`}
      />

      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
          <nav aria-label="Breadcrumb" className="text-xs text-[#6B6B68] flex items-center gap-2 mb-6">
            <Link to="/" className="hover:text-[#141413]">Home</Link>
            <span>/</span>
            <Link to="/industries" className="hover:text-[#141413]">Industries</Link>
            <span>/</span>
            <span className="text-[#141413] font-medium">{industry.title}</span>
          </nav>

          <p className="text-xs font-medium text-[#1E40AF]">Sector Landing Page</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413] mt-2 max-w-4xl">
            {industry.title}
          </h1>
          <p className="mt-4 text-lg sm:text-xl font-medium text-[#141413] max-w-3xl leading-snug">
            {industry.headline}
          </p>
          <p className="mt-3 text-base text-[#4B4B48] max-w-3xl leading-relaxed">
            {industry.sectorSummary}
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#FAF9F6] border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 bg-white border border-[#141413]/12 p-7">
            <p className="text-xs font-medium text-[#6B6B68]">Common Sector Bottlenecks</p>
            <h2 className="font-display text-2xl font-semibold text-[#141413] mt-1.5">
              Challenges We Solve
            </h2>
            <ul className="mt-6 space-y-4 text-sm text-[#4B4B48]">
              {industry.challenges.map((challenge, i) => (
                <li key={challenge} className="flex items-start gap-3 pb-4 border-b border-[#141413]/8 last:border-b-0 last:pb-0">
                  <span className="font-mono text-xs text-[#6B6B68] tabular-nums mt-0.5">
                    0{i + 1}
                  </span>
                  <span className="leading-relaxed">{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 bg-[#141413] text-white p-7">
            <p className="text-xs font-medium text-[#93C5FD]">Integrated Agency Response</p>
            <h2 className="font-display text-2xl font-semibold text-white mt-1.5">
              How Coders Rank Studios Delivers Growth
            </h2>
            <ul className="mt-6 space-y-4 text-sm text-white/85">
              {industry.solutions.map((solution) => (
                <li key={solution} className="flex items-start gap-3 pb-4 border-b border-white/10 last:border-b-0 last:pb-0">
                  <Check className="w-4 h-4 text-[#93C5FD] mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="leading-relaxed">{solution}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="bg-white border border-[#141413]/12 p-7">
            <h2 className="font-display text-xl font-semibold text-[#141413]">
              Recommended Service Disciplines for {industry.title}
            </h2>
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {industry.recommendedServices.map((rec) => (
                <Link
                  key={rec.label}
                  to={`/services/${rec.categorySlug}`}
                  className="group p-4 bg-[#FAF9F6] border border-[#141413]/10 hover:border-[#1E40AF] transition-colors flex items-center justify-between gap-2"
                >
                  <span className="text-sm font-medium text-[#141413] group-hover:text-[#1E40AF]">
                    {rec.label}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#1E40AF] shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F2EFE9]/60 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-medium text-[#1E40AF]">{industry.ctaText}</p>
          </div>
          <EnquiryForm defaultIndustry={industry.title} />
        </div>
      </section>
    </>
  );
}
