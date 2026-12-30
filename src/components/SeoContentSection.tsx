import React, {useState} from 'react';
import {ChevronDown, ArrowUpRight} from 'lucide-react';
import {
  COMPARISON_TABLE_RATES,
  formatUSD,
  formatUSDWhole,
} from '../utils/salaryCalculator';
import {AdSlot} from './AdSlot';

interface SeoContentSectionProps {
  activeHourlyWage: number;
  onSelectRate: (rate: number) => void;
}

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How do I convert an hourly wage to an annual salary?',
    answer:
      'Multiply your hourly wage by the number of hours you work per week, then multiply by the number of paid weeks in a year (typically 52 for full-time employment). For example, $25 per hour × 40 hours × 52 weeks equals $52,000 per year.',
  },
  {
    question: 'How much is $25 an hour annually?',
    answer:
      'At a standard full-time schedule of 40 hours per week for 52 weeks (2,080 hours per year), $25 per hour equals $52,000.00 per year gross, or $4,333.33 per month, $2,166.67 semi-monthly, $2,000.00 bi-weekly, and $1,000.00 per week before taxes.',
  },
  {
    question: 'What is the difference between bi-weekly and semi-monthly pay?',
    answer:
      'Bi-weekly pay occurs every two weeks, resulting in 26 paychecks per year (with two calendar months each year containing three paychecks). Semi-monthly pay occurs twice a month on fixed dates such as the 1st and 15th, resulting in 24 slightly larger paychecks per year.',
  },
  {
    question: 'How does overtime affect my annual salary?',
    answer:
      'Under the U.S. Fair Labor Standards Act (FLSA), non-exempt hourly employees generally earn 1.5× their regular hourly rate for hours worked beyond 40 in a workweek. Working 5 overtime hours per week at $25/hour adds $187.50 per week—or $9,750 in gross annual income over 52 weeks.',
  },
  {
    question: 'How should I account for unpaid time off or vacation?',
    answer:
      'If your job does not offer paid time off (PTO) or paid federal holidays, enter your expected unpaid weeks off in the calculator. Subtracting 2 unpaid weeks from 52 leaves 50 paid weeks (2,000 hours at 40 hrs/week), lowering a $25/hour annual gross from $52,000 to $50,000.',
  },
  {
    question: 'Are the results gross pay or net take-home pay?',
    answer:
      'All figures shown are gross pre-tax earnings. Your actual net take-home pay depends on federal income tax withholding (Form W-4), state and local income taxes, FICA payroll taxes (6.2% Social Security and 1.45% Medicare), health insurance premiums, and 401(k) or HSA deductions.',
  },
  {
    question: 'How many working hours are in a standard U.S. work year?',
    answer:
      'A standard full-time U.S. work year equals 2,080 hours (40 hours/week × 52 weeks). A quick mental estimate is to double your hourly rate and multiply by 1,000: $25/hour is roughly $50,000 (the exact 2,080-hour figure is $52,000).',
  },
];

const WORKED_EXAMPLES = [
  {rate: 15, annual: 31200, monthly: 2600, biWeekly: 1200, weekly: 600},
  {rate: 20, annual: 41600, monthly: 3466.67, biWeekly: 1600, weekly: 800},
  {rate: 25, annual: 52000, monthly: 4333.33, biWeekly: 2000, weekly: 1000},
  {rate: 30, annual: 62400, monthly: 5200, biWeekly: 2400, weekly: 1200},
];

export const SeoContentSection: React.FC<SeoContentSectionProps> = ({
  activeHourlyWage,
  onSelectRate,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Main Editorial Content Column */}
      <div className="lg:col-span-8 space-y-10">
        {/* How-To Formula */}
        <article id="formula" className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            How to Convert Hourly Wage to Annual Salary
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Converting an hourly rate into an annual salary gives you a clear baseline for comparing
            job offers, qualifying for leases or mortgages, and building a monthly household budget.
            For a standard U.S. full-time schedule, the core formula multiplies your hourly pay by
            your weekly hours and total paid weeks in a year:
          </p>

          <div className="mt-5 rounded-lg bg-slate-50 border border-slate-200 p-4 sm:p-5">
            <p className="text-xs font-semibold text-slate-500">Standard Salary Formula</p>
            <p className="mt-1.5 text-base sm:text-lg font-bold text-[#0B192C] font-mono-num">
              Annual Salary = Hourly Wage × Hours per Week × Paid Weeks per Year
            </p>
            <p className="mt-2 text-xs text-slate-600">
              With overtime: add{' '}
              <span className="font-mono-num font-medium text-slate-800">
                (Hourly Wage × Overtime Multiplier × Overtime Hours/Week × Paid Weeks)
              </span>
              .
            </p>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Because 40 hours per week across 52 weeks equals exactly{' '}
            <strong className="text-slate-900">2,080 working hours</strong>, you can estimate any
            full-time salary mentally by doubling the hourly wage and adding three zeros—for
            example, $25/hour is just over $50,000 ($52,000 exact).
          </p>
        </article>

        {/* Worked Examples: $15, $20, $25, $30 */}
        <section aria-labelledby="examples-heading" className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="examples-heading" className="text-2xl font-bold text-slate-900 tracking-tight">
              Common Hourly Wage Examples ($15 to $30/hr)
            </h2>
            <span className="text-xs text-slate-500">40 hrs/wk · 52 paid weeks (2,080 hrs)</span>
          </div>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WORKED_EXAMPLES.map((item) => {
              const isCurrent = Math.abs(activeHourlyWage - item.rate) < 0.01;
              return (
                <div
                  key={item.rate}
                  className={`rounded-lg border p-4 transition-colors ${
                    isCurrent
                      ? 'border-emerald-600 bg-emerald-50/40'
                      : 'border-slate-200 bg-slate-50/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-slate-900 font-mono-num tabular-nums">
                      ${item.rate}.00 / hour
                    </h3>
                    <button
                      type="button"
                      onClick={() => onSelectRate(item.rate)}
                      className="no-print inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap"
                    >
                      Load ${item.rate}/hr
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <dl className="mt-3 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-slate-500">Annual Gross:</dt>
                      <dd className="font-bold text-slate-900 font-mono-num tabular-nums">
                        {formatUSDWhole(item.annual)} / yr
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-500">Monthly Gross:</dt>
                      <dd className="font-medium text-slate-700 font-mono-num tabular-nums">
                        {formatUSD(item.monthly)} / mo
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-500">Bi-Weekly (26/yr):</dt>
                      <dd className="font-medium text-slate-700 font-mono-num tabular-nums">
                        {formatUSD(item.biWeekly)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-500">Weekly Gross:</dt>
                      <dd className="font-medium text-slate-700 font-mono-num tabular-nums">
                        {formatUSD(item.weekly)}
                      </dd>
                    </div>
                  </dl>
                </div>
              );
            })}
          </div>
        </section>

        {/* Full-Time vs Part-Time & Overtime Explained */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Full-Time vs. Part-Time Schedules
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              While the IRS and Affordable Care Act generally define full-time work as at least 30
              hours per week (or 130 hours per month), U.S. payroll standards treat{' '}
              <strong className="text-slate-900">40 hours per week</strong> as the full-time
              benchmark.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span>Full-time (40 hrs/wk at $25):</span>
                <span className="font-semibold font-mono-num tabular-nums">$52,000/yr</span>
              </li>
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span>Reduced full-time (32 hrs/wk at $25):</span>
                <span className="font-semibold font-mono-num tabular-nums">$41,600/yr</span>
              </li>
              <li className="flex justify-between">
                <span>Half-time (20 hrs/wk at $25):</span>
                <span className="font-semibold font-mono-num tabular-nums">$26,000/yr</span>
              </li>
            </ul>
          </article>

          <article className="bg-white rounded-xl border border-slate-200 p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Overtime Pay Explained (1.5× & 2.0×)
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              Under the federal <strong className="text-slate-900">Fair Labor Standards Act (FLSA)</strong>,
              non-exempt hourly employees must receive at least{' '}
              <strong className="text-slate-900">1.5×</strong> their regular hourly rate for hours
              worked past 40 in a single workweek. Certain states (such as California) and holiday
              shifts also apply <strong className="text-slate-900">2.0× double-time</strong>.
            </p>
            <div className="mt-4 rounded-lg bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-700">
              <p className="font-semibold text-slate-900">Example: $25/hr + 5 hrs/wk Overtime</p>
              <p className="mt-1 font-mono-num tabular-nums">
                Regular: $1,000/wk + OT (5 × $37.50): $187.50/wk ={' '}
                <strong className="text-emerald-700">$61,750/yr</strong>
              </p>
            </div>
          </article>
        </section>

        {/* Adsterra Native In-Content Placeholder (spaced >= 24px from neighboring elements) */}
        <AdSlot variant="native-in-content" />

        {/* Comprehensive Comparison Table ($12 - $75/hr) */}
        <section
          id="comparison"
          aria-labelledby="comparison-heading"
          className="bg-white rounded-xl border border-slate-200 overflow-hidden"
        >
          <div className="p-6 border-b border-slate-100">
            <h2 id="comparison-heading" className="text-2xl font-bold text-slate-900 tracking-tight">
              Hourly to Annual Salary Comparison Table
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Gross pre-tax earnings based on a 40-hour workweek and 52 paid weeks (2,080 hours/year).
              Click any row to load that rate into the calculator.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th scope="col" className="py-3 pl-6 pr-3">Hourly Rate</th>
                  <th scope="col" className="py-3 px-3 text-right">Weekly</th>
                  <th scope="col" className="py-3 px-3 text-right">Bi-Weekly</th>
                  <th scope="col" className="py-3 px-3 text-right">Monthly</th>
                  <th scope="col" className="py-3 px-3 text-right">Annual Gross</th>
                  <th scope="col" className="no-print py-3 pl-3 pr-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {COMPARISON_TABLE_RATES.map((rate) => {
                  const weekly = rate * 40;
                  const annual = weekly * 52;
                  const biWeekly = annual / 26;
                  const monthly = annual / 12;
                  const isActive = Math.abs(activeHourlyWage - rate) < 0.01;

                  return (
                    <tr
                      key={rate}
                      className={`transition-colors ${
                        isActive ? 'bg-emerald-50/50' : 'hover:bg-slate-50/80'
                      }`}
                    >
                      <td className="py-3 pl-6 pr-3 font-semibold text-slate-900 font-mono-num tabular-nums whitespace-nowrap">
                        ${rate}.00/hr
                      </td>
                      <td className="py-3 px-3 text-right text-slate-600 font-mono-num tabular-nums whitespace-nowrap">
                        {formatUSDWhole(weekly)}
                      </td>
                      <td className="py-3 px-3 text-right text-slate-600 font-mono-num tabular-nums whitespace-nowrap">
                        {formatUSD(biWeekly)}
                      </td>
                      <td className="py-3 px-3 text-right text-slate-600 font-mono-num tabular-nums whitespace-nowrap">
                        {formatUSD(monthly)}
                      </td>
                      <td className="py-3 px-3 text-right font-bold text-slate-900 font-mono-num tabular-nums whitespace-nowrap">
                        {formatUSDWhole(annual)}
                      </td>
                      <td className="no-print py-3 pl-3 pr-6 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onSelectRate(rate)}
                          className="text-xs font-semibold text-emerald-700 hover:text-emerald-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                        >
                          Use rate
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* FAQ Accordion */}
        <section id="faq" aria-labelledby="faq-heading" className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8">
          <h2 id="faq-heading" className="text-2xl font-bold text-slate-900 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Answers to common questions about U.S. hourly wages, overtime pay, and payroll cycles.
          </p>

          <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-button-${idx}`;
              return (
                <div key={item.question}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleFaq(idx)}
                      className="w-full py-4 flex items-center justify-between gap-4 text-left text-sm sm:text-base font-semibold text-slate-900 hover:text-emerald-700 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-emerald-600' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    hidden={!isOpen}
                    className="pb-4 text-sm leading-relaxed text-slate-600"
                  >
                    {item.answer}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Methodology & Gross vs Net Disclaimer */}
        <section
          aria-labelledby="methodology-heading"
          className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 space-y-4"
        >
          <h2 id="methodology-heading" className="text-xl font-bold text-slate-900">
            Calculation Methodology & Gross vs. Net Disclaimer
          </h2>
          <p className="text-sm leading-relaxed text-slate-600">
            WageMetric computes annual gross salary by separating regular working hours and overtime
            hours, multiplying each by its respective hourly rate, and scaling across your net paid
            weeks (<span className="font-mono-num">Weeks per Year − Unpaid Weeks Off</span>).
            Standard U.S. payroll periods are derived directly from annual gross pay: Monthly (÷ 12),
            Semi-Monthly (÷ 24), Bi-Weekly (÷ 26), and Annualized Weekly (÷ 52).
          </p>
          <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 text-xs leading-relaxed text-slate-600">
            <strong className="text-slate-900">Gross vs. Net Disclaimer:</strong> All amounts
            displayed by this calculator represent <strong>gross pay before taxes and deductions</strong>.
            Actual net take-home pay will vary based on federal income tax brackets, state and
            municipal taxes, FICA contributions (Social Security 6.2% up to the annual wage cap and
            Medicare 1.45%), health insurance premiums, and pre-tax 401(k)/HSA withholdings. This
            tool is for informational planning and does not constitute tax or legal advice.
          </div>
        </section>
      </div>

      {/* Right Desktop Sidebar: 300x250 Adsterra Slot + Quick Reference */}
      <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5">
          <h3 className="text-base font-bold text-slate-900">
            Quick U.S. Payroll Benchmarks
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Standard constants used in U.S. compensation offers
          </p>
          <dl className="mt-4 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <dt className="text-slate-600">Standard Work Year</dt>
              <dd className="font-semibold text-slate-900 font-mono-num tabular-nums">
                2,080 hours
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <dt className="text-slate-600">Monthly Hours Avg</dt>
              <dd className="font-semibold text-slate-900 font-mono-num tabular-nums">
                173.33 hours
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <dt className="text-slate-600">Bi-Weekly Paychecks</dt>
              <dd className="font-semibold text-slate-900 font-mono-num tabular-nums">
                26 / year
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <dt className="text-slate-600">Semi-Monthly Paychecks</dt>
              <dd className="font-semibold text-slate-900 font-mono-num tabular-nums">
                24 / year
              </dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-slate-600">FLSA Overtime Rate</dt>
              <dd className="font-semibold text-emerald-700 font-mono-num tabular-nums">
                1.5× regular pay
              </dd>
            </div>
          </dl>
        </div>

        {/* Adsterra 300x250 Sidebar Slot (spaced >= 24px via my-6) */}
        <AdSlot variant="sidebar-300x250" />
      </aside>
    </div>
  );
};
