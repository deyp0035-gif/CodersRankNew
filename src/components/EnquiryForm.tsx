import { useState, type FormEvent } from 'react';
import { Check, MessageCircle, Mail, Phone } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/services';
import { INDUSTRIES } from '../data/industries';
import { SITE_CONFIG } from '../data/siteConfig';
import { Link } from '../router';

interface EnquiryFormProps {
  defaultService?: string;
  defaultIndustry?: string;
  compact?: boolean;
}

const BUDGET_OPTIONS = [
  "Let's Discuss Requirements",
  'Under £3,000 (Starter Project)',
  '£3,000 – £10,000',
  '£10,000 – £25,000',
  '£25,000+ / Ongoing Retainer',
];

const CONTACT_METHODS = ['Email', 'Telephone', 'WhatsApp', 'Video Consultation'];

export function EnquiryForm({ defaultService, defaultIndustry, compact = false }: EnquiryFormProps) {
  const [renderedAt] = useState<number>(() => Date.now());
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState(defaultIndustry || '');
  const [selectedServices, setSelectedServices] = useState<string[]>(
    defaultService ? [defaultService] : []
  );
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [preferredContact, setPreferredContact] = useState('Email');
  const [projectDescription, setProjectDescription] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState(''); // Honeypot

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const toggleService = (serviceLabel: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceLabel)
        ? prev.filter((item) => item !== serviceLabel)
        : [...prev, serviceLabel]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (fullName.trim().length < 2) {
      setStatus('error');
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus('error');
      setErrorMessage('Please provide a valid email address.');
      return;
    }
    if (selectedServices.length === 0) {
      setStatus('error');
      setErrorMessage('Please select at least one service you would like to discuss.');
      return;
    }
    if (projectDescription.trim().length < 10) {
      setStatus('error');
      setErrorMessage('Please share a brief overview of your project or business goals.');
      return;
    }
    if (!consentAccepted) {
      setStatus('error');
      setErrorMessage('Please confirm consent to our Privacy Policy before submitting.');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          companyName,
          email,
          phone,
          industry,
          servicesRequired: selectedServices,
          budget,
          preferredContact,
          projectDescription,
          consentAccepted,
          companyWebsite,
          renderedAt,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setStatus('error');
        setErrorMessage(
          `Direct form API is unavailable on this static host. Please send your brief directly to ${SITE_CONFIG.contact.email} or via WhatsApp on ${SITE_CONFIG.contact.phoneDisplay}.`
        );
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setStatus('error');
        setErrorMessage(data.error || 'Could not submit enquiry. Please check your details.');
        return;
      }
      setStatus('success');
      setReferenceId(data.referenceId || 'ENQ-CONFIRMED');
    } catch {
      setStatus('error');
      setErrorMessage('Network error submitting enquiry. Please email or WhatsApp us directly.');
    }
  };

  const resetForm = () => {
    setFullName('');
    setCompanyName('');
    setEmail('');
    setPhone('');
    setSelectedServices([]);
    setProjectDescription('');
    setConsentAccepted(false);
    setStatus('idle');
    setReferenceId('');
  };

  return (
    <div id="consultation-form" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
      {/* Left: Direct Contact Channels */}
      <div className="lg:col-span-4 space-y-6">
        <div>
          <p className="text-xs font-medium text-[#1E40AF]">Direct Enquiries</p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#141413] mt-2">
            Let&apos;s Make Something Great Happen.
          </h2>
          <p className="mt-4 text-base text-[#4B4B48] leading-relaxed">
            Whether you require a complete brand and website build, integrated growth marketing, corporate event production, or operational support, speak directly with our London consultancy team.
          </p>
        </div>

        <div className="border-t border-[#141413]/10 pt-6 space-y-4 text-sm">
          <div className="flex items-start gap-3">
            <Mail className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#141413]">Email</p>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="text-[#4B4B48] hover:text-[#1E40AF] transition-colors"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#141413]">Telephone</p>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="font-mono text-xs tabular-nums text-[#4B4B48] hover:text-[#1E40AF] transition-colors"
              >
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MessageCircle className="w-4 h-4 text-[#1E40AF] mt-0.5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-medium text-[#141413]">WhatsApp Direct</p>
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1E40AF] font-medium hover:underline"
              >
                Start a WhatsApp Conversation →
              </a>
            </div>
          </div>
        </div>

        {!compact && (
          <div className="bg-[#F2EFE9] border border-[#141413]/10 p-5 text-xs text-[#4B4B48] space-y-1.5">
            <p className="font-medium text-[#141413]">Consultation Commitment</p>
            <p className="leading-relaxed">
              Every initial consultation is confidential and obligation-free. We respond to all structured briefs within one UK working day.
            </p>
          </div>
        )}
      </div>

      {/* Right: Validated Multi-Service Form */}
      <div className="lg:col-span-8 bg-white border border-[#141413]/12 p-6 sm:p-8 lg:p-10">
        {status === 'success' ? (
          <div className="py-10 space-y-5">
            <div className="inline-flex items-center justify-center w-11 h-11 bg-[#1E40AF] text-white">
              <Check className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-[#141413]">
              Consultation Request Received
            </h3>
            <p className="text-base text-[#4B4B48] max-w-xl leading-relaxed">
              Thank you, {fullName}. Your enquiry has been logged under reference{' '}
              <span className="font-mono text-sm font-medium text-[#141413]">{referenceId}</span>. A senior consultant will review your selected services and reply via {preferredContact.toLowerCase()}.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-5 py-2.5 bg-[#141413] text-white text-sm font-medium hover:bg-[#2B2B29] transition-colors cursor-pointer"
              >
                Submit Another Enquiry
              </button>
              <a
                href={SITE_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 border border-[#141413]/20 text-[#141413] text-sm font-medium hover:bg-[#F2EFE9] transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-[#1E40AF]" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Anti-spam honeypot field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="company-website-trap">Company Website</label>
              <input
                id="company-website-trap"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={companyWebsite}
                onChange={(e) => setCompanyWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="enq-fullname" className="block text-xs font-medium text-[#141413] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="enq-fullname"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Jane Smith"
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#141413]/20 text-sm text-[#141413] focus:outline-none focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <label htmlFor="enq-company" className="block text-xs font-medium text-[#141413] mb-1.5">
                  Company Name
                </label>
                <input
                  id="enq-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Your organisation"
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#141413]/20 text-sm text-[#141413] focus:outline-none focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <label htmlFor="enq-email" className="block text-xs font-medium text-[#141413] mb-1.5">
                  Email Address *
                </label>
                <input
                  id="enq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.co.uk"
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#141413]/20 text-sm text-[#141413] focus:outline-none focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <label htmlFor="enq-phone" className="block text-xs font-medium text-[#141413] mb-1.5">
                  Phone Number
                </label>
                <input
                  id="enq-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+44 20 ..."
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#141413]/20 text-sm text-[#141413] focus:outline-none focus:border-[#1E40AF]"
                />
              </div>

              <div>
                <label htmlFor="enq-industry" className="block text-xs font-medium text-[#141413] mb-1.5">
                  Industry
                </label>
                <select
                  id="enq-industry"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#141413]/20 text-sm text-[#141413] focus:outline-none focus:border-[#1E40AF]"
                >
                  <option value="">Select your sector</option>
                  {INDUSTRIES.map((ind) => (
                    <option key={ind.slug} value={ind.title}>
                      {ind.title}
                    </option>
                  ))}
                  <option value="Other Sector">Other Sector</option>
                </select>
              </div>

              <div>
                <label htmlFor="enq-budget" className="block text-xs font-medium text-[#141413] mb-1.5">
                  Approximate Budget
                </label>
                <select
                  id="enq-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#141413]/20 text-sm text-[#141413] focus:outline-none focus:border-[#1E40AF]"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Multi-Service Selection */}
            <fieldset>
              <legend className="block text-xs font-medium text-[#141413] mb-2">
                Services Required * <span className="text-[#6B6B68] font-normal">(Select all that apply)</span>
              </legend>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SERVICE_CATEGORIES.map((cat) => {
                  const checked = selectedServices.includes(cat.title);
                  return (
                    <label
                      key={cat.slug}
                      className={`flex items-center gap-2.5 px-3 py-2 border text-xs cursor-pointer transition-colors ${
                        checked
                          ? 'bg-[#1E40AF]/8 border-[#1E40AF] text-[#141413] font-medium'
                          : 'bg-[#FAF9F6] border-[#141413]/15 text-[#4B4B48] hover:border-[#141413]/35'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleService(cat.title)}
                        className="accent-[#1E40AF] shrink-0"
                      />
                      <span className="truncate">{cat.title}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {/* Preferred Contact Method */}
            <fieldset>
              <legend className="block text-xs font-medium text-[#141413] mb-2">
                Preferred Contact Method
              </legend>
              <div className="flex flex-wrap gap-2">
                {CONTACT_METHODS.map((method) => {
                  const active = preferredContact === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPreferredContact(method)}
                      className={`px-3.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#141413] text-white border-[#141413]'
                          : 'bg-[#FAF9F6] text-[#4B4B48] border-[#141413]/20 hover:border-[#141413]/40'
                      }`}
                    >
                      {method}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor="enq-description" className="block text-xs font-medium text-[#141413] mb-1.5">
                Project Description *
              </label>
              <textarea
                id="enq-description"
                rows={4}
                required
                value={projectDescription}
                onChange={(e) => setProjectDescription(e.target.value)}
                placeholder="Tell us about your objectives, timeline, event date, or current challenges..."
                className="w-full px-3.5 py-2.5 bg-[#FAF9F6] border border-[#141413]/20 text-sm text-[#141413] focus:outline-none focus:border-[#1E40AF]"
              />
            </div>

            <div className="space-y-3">
              <label className="flex items-start gap-2.5 text-xs text-[#4B4B48] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="mt-0.5 accent-[#1E40AF] shrink-0"
                />
                <span className="leading-relaxed">
                  I agree to Coders Rank Studios storing and processing my submitted details solely to respond to this consultation enquiry in accordance with our{' '}
                  <Link to="/privacy-policy" className="text-[#1E40AF] underline">
                    Privacy Policy
                  </Link>
                  . We do not sell or share enquiry data with third-party brokers.
                </span>
              </label>
            </div>

            {status === 'error' && errorMessage && (
              <div
                role="alert"
                className="p-3 bg-red-50 border border-red-200 text-xs text-red-900"
              >
                {errorMessage}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="px-7 py-3.5 bg-[#1E40AF] hover:bg-[#1D4ED8] disabled:opacity-60 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {status === 'submitting' ? 'Sending Enquiry...' : 'Book a Free Consultation'}
              </button>
              <span className="text-xs text-[#6B6B68]">
                Protected by anti-spam validation · Encrypted submission
              </span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
