import { Check } from 'lucide-react';
import { Link } from '../router';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { SITE_CONFIG } from '../data/siteConfig';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Coders Rank Studios | London Creative & Business Solutions Agency"
        description="Learn how Coders Rank Studios unites brand strategy, web engineering, digital marketing, corporate events, and business operations under one London roof."
        canonicalPath="/about"
      />

      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-medium text-[#1E40AF]">About Coders Rank Studios</p>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413] mt-2">
                  More Than an Agency. Your Business Growth Partner.
                </h1>
                <p className="mt-5 text-base sm:text-lg text-[#4B4B48] leading-relaxed">
                  Based in Clerkenwell, London, Coders Rank Studios was built to solve a familiar frustration for business leaders: managing separate agencies for brand design, websites, SEO, media production, print, corporate events, and administrative support.
                </p>
                <p className="mt-4 text-base text-[#4B4B48] leading-relaxed">
                  We bring strategy, creative direction, technology, performance marketing, event production, and commercial operations together under one accountable partner.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="px-6 py-3 bg-[#1E40AF] hover:bg-[#1D4ED8] text-white text-sm font-medium transition-colors"
                >
                  Explore Our 10 Disciplines
                </Link>
                <Link
                  to="/work"
                  className="px-6 py-3 border border-[#141413]/25 hover:border-[#141413] text-[#141413] text-sm font-medium transition-colors"
                >
                  View Demonstration Projects
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto min-h-[280px] overflow-hidden border border-[#141413]/12 bg-[#EFECE6]">
              <SafeImage
                src={SITE_CONFIG.images.insightsStudio}
                alt="Coders Rank Studios London leadership strategy session"
                className="w-full h-full object-cover"
                fallbackTitle="Clerkenwell, London Studio"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F2EFE9]/60 border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SITE_CONFIG.trustMetrics.map((metric) => (
              <div key={metric.label} className="bg-white border border-[#141413]/10 p-6">
                <p className="font-display text-3xl font-bold text-[#141413] tabular-nums">
                  {metric.value}
                </p>
                <p className="text-sm font-medium text-[#141413] mt-2">{metric.label}</p>
                <p className="text-xs text-[#6B6B68] mt-1">{metric.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Editorial Craft Meets Commercial Rigour',
                body: 'Every logo, website layout, and campaign film is grounded in real buyer psychology, clear positioning, and measurable commercial outcomes.',
              },
              {
                title: 'Joined-Up Execution Across Channels',
                body: 'Your web team talks to your SEO strategists, who collaborate directly with print designers and event producers—eliminating contradictory messaging.',
              },
              {
                title: 'Transparent Governance & Boundaries',
                body: 'Where services intersect regulated areas such as employment law or statutory accountancy, scope boundaries and specialist referrals are always explicit.',
              },
            ].map((card) => (
              <div key={card.title} className="bg-white border border-[#141413]/12 p-7">
                <Check className="w-5 h-5 text-[#1E40AF] mb-3" aria-hidden="true" />
                <h2 className="font-display text-lg font-semibold text-[#141413]">{card.title}</h2>
                <p className="mt-2.5 text-sm text-[#4B4B48] leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
