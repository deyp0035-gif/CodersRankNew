import { SeoHead } from '../components/SeoHead';
import { EnquiryForm } from '../components/EnquiryForm';
import { PACKAGE_TIERS } from '../data/packages';

export function ContactPage() {
  return (
    <>
      <SeoHead
        title="Contact & Book a Free Consultation | Coders Rank Studios London"
        description="Speak with Coders Rank Studios in Clerkenwell, London regarding branding, website development, SEO, corporate events, or business solutions."
        canonicalPath="/contact"
      />

      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14">
          <p className="text-xs font-medium text-[#1E40AF]">Consultation &amp; Enquiries</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413] mt-2 max-w-3xl">
            Book a Free Consultation With Our London Team.
          </h1>
          <p className="mt-4 text-base text-[#4B4B48] max-w-2xl leading-relaxed">
            Share your objectives across one or multiple service lines. We respond within one UK working day with clear recommendations and next steps.
          </p>
        </div>
      </section>

      <section className="bg-[#F2EFE9]/50 py-16 lg:py-20 border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>

      <section className="bg-[#FAF9F6] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PACKAGE_TIERS.map((tier) => (
              <div key={tier.id} className="bg-white border border-[#141413]/12 p-6">
                <p className="font-display text-lg font-bold text-[#141413]">{tier.name}</p>
                <p className="text-xs font-medium text-[#1E40AF] mt-1">{tier.subtitle}</p>
                <p className="mt-3 text-sm text-[#4B4B48] leading-relaxed">{tier.description}</p>
                <p className="mt-4 text-xs font-medium text-[#141413]">{tier.pricingLabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
