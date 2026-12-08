import { useEffect, useState } from 'react';
import { Link } from '../router';

interface CookiePreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  savedAt: string;
}

const STORAGE_KEY = 'crs_cookie_preferences_v1';

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 1200);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
    return undefined;
  }, []);

  const persist = (allowAnalytics: boolean, allowMarketing: boolean) => {
    const prefs: CookiePreferences = {
      essential: true,
      analytics: allowAnalytics,
      marketing: allowMarketing,
      savedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      window.dispatchEvent(new CustomEvent('crs:consent-updated', { detail: prefs }));
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie preferences"
      className="fixed bottom-3 left-3 right-3 sm:right-auto sm:max-w-md z-40 bg-[#FAF9F6] border border-[#141413]/15 shadow-lg p-4 text-xs text-[#141413]"
    >
      <div className="flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-3">
          <p className="font-display text-sm font-semibold text-[#141413]">Cookie Preferences</p>
          <Link
            to="/cookie-policy"
            className="text-[#1E40AF] underline underline-offset-2 whitespace-nowrap shrink-0"
          >
            Cookie Policy
          </Link>
        </div>
        <p className="text-[#4B4B48] leading-relaxed">
          We use essential cookies for core site operation and optional analytics cookies (GA4 / GTM ready) to measure enquiry performance.
        </p>

        {expanded && (
          <div className="border-t border-[#141413]/10 pt-2.5 space-y-2">
            <label className="flex items-center justify-between gap-2 text-[#141413]">
              <span>Essential site storage (Required)</span>
              <input type="checkbox" checked disabled className="accent-[#1E40AF]" />
            </label>
            <label className="flex items-center justify-between gap-2 text-[#141413] cursor-pointer">
              <span>Analytics &amp; measurement</span>
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="accent-[#1E40AF]"
              />
            </label>
            <label className="flex items-center justify-between gap-2 text-[#141413] cursor-pointer">
              <span>Campaign attribution</span>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="accent-[#1E40AF]"
              />
            </label>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => persist(true, true)}
            className="px-3 py-1.5 bg-[#1E40AF] text-white font-medium hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Accept All
          </button>
          <button
            type="button"
            onClick={() => persist(false, false)}
            className="px-3 py-1.5 bg-[#F2EFE9] text-[#141413] border border-[#141413]/15 font-medium hover:bg-[#E7E3DA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Essential Only
          </button>
          {expanded ? (
            <button
              type="button"
              onClick={() => persist(analytics, marketing)}
              className="px-2.5 py-1.5 text-[#1E40AF] font-medium hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Save Selection
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="px-2.5 py-1.5 text-[#4B4B48] hover:text-[#141413] font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              Manage
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
