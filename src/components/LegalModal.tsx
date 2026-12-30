import React, {useEffect} from 'react';
import {X} from 'lucide-react';

export type LegalPageKey = 'about' | 'privacy' | 'terms' | 'contact' | null;

interface LegalModalProps {
  activePage: LegalPageKey;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({activePage, onClose}) => {
  useEffect(() => {
    if (!activePage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePage, onClose]);

  if (!activePage) return null;

  const titles: Record<Exclude<LegalPageKey, null>, string> = {
    about: 'About WageMetric',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    contact: 'Contact Us',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl bg-white border border-slate-200 shadow-xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <h2 id="legal-modal-title" className="text-xl font-bold text-slate-900">
            {titles[activePage]}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
          {activePage === 'about' && (
            <>
              <p>
                <strong className="text-slate-900">WageMetric</strong> is a fast, privacy-first USA
                Hourly to Salary Calculator built to help hourly workers, freelancers, recruiters,
                and job seekers translate hourly compensation into annual, monthly, semi-monthly,
                bi-weekly, weekly, and daily gross pay.
              </p>
              <p>
                Every calculation runs 100% locally in your web browser with zero server round-trips,
                zero logins, and instant URL sharing so you can bookmark or share specific wage
                scenarios.
              </p>
            </>
          )}

          {activePage === 'privacy' && (
            <>
              <p className="text-xs text-slate-500">Last updated: December 2026</p>
              <p>
                WageMetric operates as a static client-side web application. All wage, hour, and
                overtime inputs stay strictly inside your browser session and are never transmitted
                to or stored on our servers.
              </p>
              <p>
                <strong className="text-slate-900">URL Parameters:</strong> When you click &ldquo;Share
                Link,&rdquo; your numeric calculator inputs are appended to the page URL query string
                so you can share the calculation. No personally identifiable information is included.
              </p>
              <p>
                <strong className="text-slate-900">Advertising & Cookies:</strong> Reserved
                advertisement slots on this site may display third-party ads (such as Adsterra) when
                configured by the site publisher. Third-party ad networks may use standard cookies
                or browser storage in accordance with their own privacy policies.
              </p>
            </>
          )}

          {activePage === 'terms' && (
            <>
              <p className="text-xs text-slate-500">Last updated: December 2026</p>
              <p>
                By using WageMetric, you agree that all salary calculations and reference tables are
                provided on an &ldquo;as-is&rdquo; basis for general informational and educational
                purposes only.
              </p>
              <p>
                Results reflect gross pre-tax earnings and do not account for federal, state, or
                local taxes, FICA withholdings, employer-specific payroll rounding rules, or benefit
                deductions. WageMetric does not provide financial, tax, or legal advice.
              </p>
            </>
          )}

          {activePage === 'contact' && (
            <>
              <p>
                Have feedback, spotted a payroll edge case, or want to suggest a new U.S. wage
                benchmark? Reach out to our team directly.
              </p>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2 text-xs">
                <p>
                  <strong className="text-slate-900">Publisher:</strong> Zain Remote Agency
                </p>
                <p>
                  <strong className="text-slate-900">Email:</strong>{' '}
                  <a
                    href="mailto:contact@zainremoteagency.com"
                    className="text-emerald-700 hover:underline font-medium"
                  >
                    contact@zainremoteagency.com
                  </a>
                </p>
                <p>
                  <strong className="text-slate-900">Repository:</strong>{' '}
                  <span className="font-mono-num text-slate-700">
                    github.com/zainremoteagency
                  </span>
                </p>
              </div>
            </>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] px-5 py-2 rounded-lg text-sm font-semibold bg-[#0B192C] text-white hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
