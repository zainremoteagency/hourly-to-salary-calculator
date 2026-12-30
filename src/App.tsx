import {useMemo, useState} from 'react';
import {
  DEFAULT_INPUTS,
  InputFieldKey,
  calculateSalary,
  parseInputsFromQuery,
  validateInputs,
} from './utils/salaryCalculator';
import {CalculatorPanel} from './components/CalculatorPanel';
import {SeoContentSection} from './components/SeoContentSection';
import {AdSlot} from './components/AdSlot';
import {LegalModal, LegalPageKey} from './components/LegalModal';

export default function App() {
  const [inputs, setInputs] = useState(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      return parseInputsFromQuery(window.location.search);
    }
    return DEFAULT_INPUTS;
  });

  const [activeLegalPage, setActiveLegalPage] = useState<LegalPageKey>(null);

  const errors = useMemo(() => validateInputs(inputs), [inputs]);
  const result = useMemo(() => calculateSalary(inputs), [inputs]);

  const handleFieldChange = (field: InputFieldKey, value: number) => {
    setInputs((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSelectRate = (hourlyRate: number) => {
    setInputs((prev) => ({
      ...prev,
      hourlyWage: hourlyRate,
    }));
  };

  const handleSelectRateAndScroll = (hourlyRate: number) => {
    handleSelectRate(hourlyRate);
    const el = document.getElementById('calculator');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleReset = () => {
    setInputs(DEFAULT_INPUTS);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      const cleanUrl = window.location.pathname;
      window.history.replaceState(null, '', cleanUrl);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="no-print bg-[#0B192C] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
          ><img src="/favicon.svg" alt="WageMetric logo" className="w-9 h-9 rounded-[10px] shadow-sm shrink-0" width={36} height={36} />WageMetric</a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a
              href="#calculator"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Calculator
            </a>
            <a
              href="#formula"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Formula
            </a>
            <a
              href="#comparison"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Comparison
            </a>
            <a
              href="#faq"
              className="hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[40px] px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              Print Report
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Hero Heading Block */}
        <section className="max-w-3xl mb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 mb-2">
            <span>United States Gross Payroll</span>
            <span aria-hidden="true">·</span>
            <span>USD ($)</span>
            <span aria-hidden="true">·</span>
            <span>Overtime & Unpaid Leave Ready</span>
          </div>

          <h1
            className="text-3xl sm:text-4xl font-extrabold text-[#0B192C] tracking-tight"
            style={{textWrap: 'balance'}}
          >
            Hourly to Salary Calculator
          </h1>

          <p className="mt-2.5 text-base text-slate-600 leading-relaxed">
            Convert any U.S. hourly wage into annual, monthly, semi-monthly, bi-weekly, weekly,
            and daily gross pay—with real-time overtime multipliers and unpaid time-off adjustments.
          </p>
        </section>

        {/* Adsterra 728x90 Leaderboard Placeholder (desktop only, spaced >= 24px from inputs) */}
        <AdSlot variant="leaderboard-728x90" />

        {/* Interactive Calculator Workspace */}
        <div className="mt-6">
          <CalculatorPanel
            inputs={inputs}
            errors={errors}
            result={result}
            onFieldChange={handleFieldChange}
            onPresetSelect={handleSelectRate}
            onReset={handleReset}
          />
        </div>

        {/* SEO Content, Tables, FAQ, Methodology & Sidebar 300x250 Ad Slot */}
        <SeoContentSection
          activeHourlyWage={inputs.hourlyWage}
          onSelectRate={handleSelectRateAndScroll}
        />
      </main>

      {/* Footer (extra mobile bottom padding clears the 320x50 sticky slot) */}
      <footer className="no-print bg-[#0B192C] text-slate-300 border-t border-white/10 mt-14 pb-24 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-white/10">
            <div>
              <span className="font-display text-lg font-bold text-white">WageMetric</span>
              <p className="mt-1 text-xs text-slate-400 max-w-md">
                Accurate U.S. hourly-to-salary conversion for job seekers, contractors, and payroll
                planning. Gross figures before federal, state, and FICA taxes.
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm">
              <button
                type="button"
                onClick={() => setActiveLegalPage('about')}
                className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalPage('privacy')}
                className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalPage('terms')}
                className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                Terms of Use
              </button>
              <button
                type="button"
                onClick={() => setActiveLegalPage('contact')}
                className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors whitespace-nowrap"
              >
                Contact
              </button>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-400">
            <p>© {new Date().getFullYear()} WageMetric · Zain Remote Agency. All rights reserved.</p>
            <p>All calculations run locally in your browser · No personal data stored.</p>
          </div>
        </div>
      </footer>

      {/* Mobile Sticky Bottom 320x50 Ad Slot */}
      <AdSlot variant="mobile-sticky-320x50" />

      {/* Legal / Info Dialog */}
      <LegalModal activePage={activeLegalPage} onClose={() => setActiveLegalPage(null)} />
    </div>
  );
}
