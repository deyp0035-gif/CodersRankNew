import { useState, type FormEvent } from 'react';
import { Link } from '../router';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { EnquiryForm } from '../components/EnquiryForm';
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  getArticleBySlug,
  type InsightCategory,
} from '../data/insights';

export function InsightsPage() {
  const [category, setCategory] = useState<InsightCategory>('All');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [newsletterMsg, setNewsletterMsg] = useState('');

  const filteredArticles =
    category === 'All'
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((a) => a.category === category);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    setNewsletterStatus('submitting');
    setNewsletterMsg('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail, consent: newsletterConsent }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNewsletterStatus('error');
        setNewsletterMsg(data.error || 'Please verify your email and consent.');
        return;
      }
      setNewsletterStatus('success');
      setNewsletterMsg(data.message || 'Subscribed.');
      setNewsletterEmail('');
      setNewsletterConsent(false);
    } catch {
      setNewsletterStatus('error');
      setNewsletterMsg('Unable to subscribe right now.');
    }
  };

  return (
    <>
      <SeoHead
        title="Insights & Commercial Resources | Coders Rank Studios London"
        description="Articles and sector guides covering digital marketing, SEO & AI search (GEO/AEO), web development, branding, construction, healthcare, and corporate events."
        canonicalPath="/insights"
      />

      <section className="border-b border-[#141413]/10 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14">
          <p className="text-xs font-medium text-[#1E40AF]">Insights &amp; Resources</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#141413] mt-2 max-w-3xl">
            Briefings on Brand, Search, Technology &amp; Growth.
          </h1>
          <p className="mt-4 text-base text-[#4B4B48] max-w-2xl leading-relaxed">
            Practical guides authored by our London strategists, developers, and production leads across nine core business and industry topics.
          </p>

          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter insights by topic">
            {INSIGHT_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#141413] text-white border-[#141413]'
                      : 'bg-white text-[#4B4B48] border-[#141413]/15 hover:border-[#141413]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#FAF9F6] border-b border-[#141413]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/insights/${article.slug}`}
                className="group bg-white border border-[#141413]/12 hover:border-[#1E40AF] transition-colors flex flex-col justify-between"
              >
                <div>
                  {article.featuredImage && (
                    <div className="aspect-[16/10] overflow-hidden bg-[#EFECE6] border-b border-[#141413]/10">
                      <SafeImage
                        src={article.featuredImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        fallbackTitle={article.title}
                        fallbackSubtitle={article.category}
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#6B6B68]">
                      <span className="font-medium text-[#1E40AF]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h2 className="font-display text-xl font-semibold text-[#141413] group-hover:text-[#1E40AF] transition-colors mt-2">
                      {article.title}
                    </h2>
                    <p className="mt-2.5 text-sm text-[#4B4B48] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t border-[#141413]/8 flex items-center justify-between text-xs">
                  <span className="text-[#6B6B68]">{article.authorRole}</span>
                  <span className="font-medium text-[#1E40AF]">Read →</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Inline Editorial Newsletter Box */}
          <div className="mt-14 bg-[#141413] text-white p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-[#93C5FD]">Editorial Dispatch</p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                Receive Quarterly Briefings in Your Inbox.
              </h2>
              <p className="mt-2 text-sm text-white/75">
                No automated spam—only concise sector playbooks, search shifts, and event notes from our London consultancy.
              </p>
            </div>
            <div className="lg:col-span-6">
              <form onSubmit={handleSubscribe} className="space-y-3" noValidate>
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="insights-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="insights-newsletter-email"
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="name@company.co.uk"
                    className="flex-1 px-4 py-3 bg-white/10 border border-white/20 text-sm text-white placeholder:text-white/50 focus:outline-none focus:border-[#93C5FD]"
                  />
                  <button
                    type="submit"
                    disabled={newsletterStatus === 'submitting'}
                    className="px-6 py-3 bg-[#1E40AF] hover:bg-[#2563EB] text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {newsletterStatus === 'submitting' ? 'Subscribing...' : 'Subscribe'}
                  </button>
                </div>
                <label className="flex items-start gap-2 text-xs text-white/75 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newsletterConsent}
                    onChange={(e) => setNewsletterConsent(e.target.checked)}
                    className="mt-0.5 accent-[#2563EB]"
                  />
                  <span>I consent to receive occasional editorial updates from Coders Rank Studios.</span>
                </label>
                {newsletterMsg && (
                  <p
                    role="status"
                    className={`text-xs ${
                      newsletterStatus === 'error' ? 'text-amber-300' : 'text-emerald-300'
                    }`}
                  >
                    {newsletterMsg}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function ArticleDetailPage({ articleSlug }: { articleSlug: string }) {
  const article = getArticleBySlug(articleSlug);

  if (!article) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold">Article Not Found</h1>
        <Link to="/insights" className="inline-block px-5 py-2.5 bg-[#1E40AF] text-white text-sm">
          Return to Insights
        </Link>
      </div>
    );
  }

  const related = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  return (
    <>
      <SeoHead
        title={article.seoTitle}
        description={article.seoDescription}
        canonicalPath={`/insights/${article.slug}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.seoDescription,
          author: {
            '@type': 'Organization',
            name: 'Coders Rank Studios',
          },
        }}
      />

      <article className="bg-[#FAF9F6] border-b border-[#141413]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
          <nav aria-label="Breadcrumb" className="text-xs text-[#6B6B68] flex items-center gap-2 mb-6">
            <Link to="/" className="hover:text-[#141413]">Home</Link>
            <span>/</span>
            <Link to="/insights" className="hover:text-[#141413]">Insights</Link>
            <span>/</span>
            <span className="text-[#141413] font-medium truncate">{article.category}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B6B68]">
            <span className="font-medium text-[#1E40AF]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>{article.authorRole}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#141413] mt-3">
            {article.title}
          </h1>
          <p className="mt-4 text-lg text-[#4B4B48] leading-relaxed">{article.excerpt}</p>

          {article.featuredImage && (
            <div className="mt-8 aspect-[16/9] overflow-hidden border border-[#141413]/12 bg-[#EFECE6]">
              <SafeImage
                src={article.featuredImage}
                alt={article.title}
                className="w-full h-full object-cover"
                fallbackTitle={article.title}
              />
            </div>
          )}

          <div className="mt-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#141413]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-base text-[#363634] leading-[1.75]">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {related.length > 0 && (
            <div className="mt-14 pt-10 border-t border-[#141413]/12">
              <h2 className="font-display text-xl font-semibold text-[#141413]">
                Related Briefings
              </h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={`/insights/${rel.slug}`}
                    className="group bg-white border border-[#141413]/12 hover:border-[#1E40AF] p-5 transition-colors"
                  >
                    <p className="text-xs font-medium text-[#1E40AF]">{rel.category}</p>
                    <h3 className="font-display text-base font-semibold text-[#141413] group-hover:text-[#1E40AF] mt-1.5">
                      {rel.title}
                    </h3>
                    <span className="mt-3 inline-block text-xs text-[#6B6B68]">
                      {rel.readTime} →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <section className="bg-[#F2EFE9]/60 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
