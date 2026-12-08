import { ArrowRight, Check } from 'lucide-react';
import { Link, useRouter } from '../router';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { EnquiryForm } from '../components/EnquiryForm';
import { EVENTS_OVERVIEW } from '../data/events';
import { getCategoryBySlug } from '../data/services';

export function EventsPage() {
  const { navigate } = useRouter();
  const eventsCategory = getCategoryBySlug('events-organising-and-management');

  return (
    <>
      <SeoHead
        title="Corporate Events Organising & Management | Coders Rank Studios London"
        description="End-to-end corporate event management from concept, venue sourcing, and branding to guest ticketing, photography, on-site coordination, and post-event reporting."
        canonicalPath="/events"
      />

      {/* Events Hero */}
      <section className="bg-[#141413] text-[#FAF9F6] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div>
                <p className="text-xs font-medium text-[#93C5FD]">
                  Events Organising &amp; Management
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white mt-2">
                  {EVENTS_OVERVIEW.headline}
                </h1>
                <p className="mt-4 text-base sm:text-lg text-white/75 leading-relaxed">
                  {EVENTS_OVERVIEW.subheadline}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/events', { scrollToId: 'consultation-form' })}
                  className="px-6 py-3.5 bg-[#1E40AF] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Plan Your Next Corporate Event
                </button>
                <Link
                  to="/work/demonstration-project-03-flagship-industry-summit"
                  className="px-6 py-3.5 border border-white/25 hover:border-white text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  View Event Demonstration Case
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto min-h-[280px] overflow-hidden border border-white/15">
              <SafeImage
                src={EVENTS_OVERVIEW.heroImage}
                alt="Corporate conference and keynote event inside a modern London venue"
                className="w-full h-full object-cover"
                fallbackTitle="Coders Rank Studios Events Practice"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Delivery Pillars */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6] border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-10 border-b border-[#141413]/10">
            <p className="text-xs font-medium text-[#1E40AF]">End-to-End Scope</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mt-2">
              One Accountable Event Partner From Initial Concept to Post-Event Reporting.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {EVENTS_OVERVIEW.pillars.map((pillar) => (
              <div
                key={pillar.code}
                className="bg-white border border-[#141413]/12 p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-[#1E40AF] tabular-nums">
                    {pillar.code}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#141413] mt-2">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#4B4B48] leading-relaxed">{pillar.summary}</p>
                  <ul className="mt-5 pt-5 border-t border-[#141413]/10 space-y-2.5 text-sm text-[#141413]">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Individual Event Services Links */}
      {eventsCategory && (
        <section className="py-16 bg-[#F2EFE9]/50 border-b border-[#141413]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#141413]/10">
              <div>
                <p className="text-xs font-medium text-[#1E40AF]">23 Event Capabilities</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413] mt-1">
                  Explore Individual Event Services
                </h2>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {eventsCategory.services.map((srv) => (
                <Link
                  key={srv.slug}
                  to={`/services/${eventsCategory.slug}/${srv.slug}`}
                  className="group bg-white border border-[#141413]/10 hover:border-[#1E40AF] p-4 flex items-center justify-between gap-2 transition-colors"
                >
                  <span className="text-sm font-medium text-[#141413] group-hover:text-[#1E40AF] truncate">
                    {srv.title}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#1E40AF] shrink-0" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[#FAF9F6] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm defaultService="Events Organising and Management" />
        </div>
      </section>
    </>
  );
}
