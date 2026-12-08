import { SeoHead } from '../components/SeoHead';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../router';

type LegalDocKey =
  | 'privacy-policy'
  | 'cookie-policy'
  | 'terms-and-conditions'
  | 'accessibility-statement';

const LEGAL_DOCS: Record<
  LegalDocKey,
  {
    title: string;
    description: string;
    sections: { heading: string; body: string }[];
  }
> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    description: 'How Coders Rank Studios handles consultation enquiries, newsletter subscriptions, and personal data.',
    sections: [
      {
        heading: '1. Data Controller & Purpose',
        body: `${SITE_CONFIG.legalName} processes enquiry and newsletter details solely to respond to commercial consultation requests, prepare project proposals, and send requested editorial briefings.`,
      },
      {
        heading: '2. Information Collected',
        body: 'When you complete our consultation or newsletter forms, we collect your name, organisation, email address, telephone number, selected services, and project notes. We never sell or broker personal data.',
      },
      {
        heading: '3. Retention & Your Rights',
        body: `You may request access, correction, or erasure of your enquiry data at any time by writing to ${SITE_CONFIG.contact.email}.`,
      },
    ],
  },
  'cookie-policy': {
    title: 'Cookie Policy',
    description: 'Information about essential storage and optional analytics or campaign consent settings.',
    sections: [
      {
        heading: '1. Essential Storage',
        body: 'Essential browser storage remembers your cookie preference selection so the site operates reliably.',
      },
      {
        heading: '2. Analytics & Tag Manager Readiness',
        body: 'Optional Google Analytics (GA4) and Google Tag Manager integrations remain inactive until explicitly enabled via our consent banner and configured with verified measurement IDs.',
      },
    ],
  },
  'terms-and-conditions': {
    title: 'Terms & Conditions',
    description: 'General website terms and service scope clarifications for Coders Rank Studios.',
    sections: [
      {
        heading: '1. Website Content & Demonstration Showcases',
        body: 'Case studies marked as Demonstration Projects and illustrative sector scenarios reflect Coders Rank Studios service frameworks and delivery methodology rather than client-specific performance guarantees.',
      },
      {
        heading: '2. Regulated & Specialist Services Boundary',
        body: 'Regulated HR/employment law advisory, statutory accountancy, formal tax advisory, and aerial drone operations (subject to CAA permissions) are governed by separate formal engagement letters and appropriate professional qualifications.',
      },
    ],
  },
  'accessibility-statement': {
    title: 'Accessibility Statement',
    description: 'Our commitment to WCAG AA legibility, keyboard navigation, and reduced-motion support.',
    sections: [
      {
        heading: '1. Accessibility Standards',
        body: 'Coders Rank Studios designs and maintains this web platform to meet WCAG AA contrast ratios, semantic HTML landmarks, keyboard focus visibility, and prefers-reduced-motion user preferences.',
      },
      {
        heading: '2. Feedback & Assistance',
        body: `If you experience any barrier accessing content or forms, please contact ${SITE_CONFIG.contact.email} or call ${SITE_CONFIG.contact.phoneDisplay}.`,
      },
    ],
  },
};

export function LegalPage({ docKey }: { docKey: LegalDocKey }) {
  const doc = LEGAL_DOCS[docKey];

  return (
    <>
      <SeoHead
        title={`${doc.title} | Coders Rank Studios London`}
        description={doc.description}
        canonicalPath={`/${docKey}`}
      />

      <section className="bg-[#FAF9F6] py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="pb-6 border-b border-[#141413]/10">
            <Link to="/" className="text-xs text-[#1E40AF] hover:underline">
              ← Return to Home
            </Link>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#141413] mt-4">
              {doc.title}
            </h1>
            <p className="mt-2 text-sm text-[#4B4B48]">{doc.description}</p>
          </div>

          <div className="space-y-6">
            {doc.sections.map((sec) => (
              <div key={sec.heading} className="space-y-2">
                <h2 className="font-display text-lg font-semibold text-[#141413]">
                  {sec.heading}
                </h2>
                <p className="text-sm text-[#4B4B48] leading-relaxed">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
