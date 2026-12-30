import React, {useState} from 'react';
import {
  Check,
  Copy,
  Link2,
  Printer,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import {
  CalculatorInputs,
  FieldErrors,
  InputFieldKey,
  PRESET_HOURLY_RATES,
  SalaryResult,
  buildShareUrl,
  formatHours,
  formatShareSummary,
  formatUSD,
} from '../utils/salaryCalculator';
import {SalaryVisuals} from './SalaryVisuals';

interface CalculatorPanelProps {
  inputs: CalculatorInputs;
  errors: FieldErrors;
  result: SalaryResult;
  onFieldChange: (field: InputFieldKey, value: number) => void;
  onPresetSelect: (hourlyRate: number) => void;
  onReset: () => void;
}

export const CalculatorPanel: React.FC<CalculatorPanelProps> = ({
  inputs,
  errors,
  result,
  onFieldChange,
  onPresetSelect,
  onReset,
}) => {
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleNumberInput =
    (field: InputFieldKey) => (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value;
      if (raw === '') {
        onFieldChange(field, 0);
        return;
      }
      const parsed = Number(raw);
      if (Number.isFinite(parsed)) {
        onFieldChange(field, parsed);
      }
    };

  const handleCopySummary = async () => {
    const shareUrl = buildShareUrl(inputs);
    const summaryText = formatShareSummary(inputs, result, shareUrl);
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      // Fallback copy method if clipboard API is restricted
      const textarea = document.createElement('textarea');
      textarea.value = summaryText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2200);
    }
  };

  const handleCopyLink = async () => {
    const shareUrl = buildShareUrl(inputs);
    if (typeof window !== 'undefined' && window.history?.replaceState) {
      window.history.replaceState(null, '', shareUrl);
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <section
      id="calculator"
      aria-labelledby="calculator-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
    >
      {/* Left Column: Calculator Inputs */}
      <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-5 sm:p-6 print-card">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <h2 id="calculator-heading" className="text-lg font-bold text-slate-900">
              Wage & Schedule Inputs
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Gross USD calculations update instantly as you type
            </p>
          </div>
          <button
            type="button"
            onClick={onReset}
            className="no-print inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="mt-5 space-y-5" noValidate>
          {/* Hourly Wage + Preset Chips */}
          <div>
            <div className="flex items-baseline justify-between gap-2 mb-1.5">
              <label htmlFor="hourly-wage" className="block text-sm font-semibold text-slate-800">
                Hourly Wage (USD)
              </label>
              <span className="text-xs text-slate-500">Default $25.00/hr</span>
            </div>

            <div className="relative">
              <span
                className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500 font-mono-num font-semibold"
                aria-hidden="true"
              >
                $
              </span>
              <input
                id="hourly-wage"
                type="number"
                inputMode="decimal"
                min={0}
                max={10000}
                step={0.5}
                value={inputs.hourlyWage}
                onChange={handleNumberInput('hourlyWage')}
                aria-invalid={Boolean(errors.hourlyWage)}
                aria-describedby={errors.hourlyWage ? 'hourly-wage-error' : undefined}
                className={`w-full min-h-[46px] pl-8 pr-14 py-2.5 rounded-lg border font-mono-num tabular-nums text-lg font-semibold text-slate-900 bg-white transition-colors focus:outline-none focus:ring-2 ${
                  errors.hourlyWage
                    ? 'border-red-500 focus:ring-red-500/20'
                    : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20'
                }`}
              />
              <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3.5 text-xs font-medium text-slate-400">
                / hr
              </span>
            </div>

            {errors.hourlyWage && (
              <p id="hourly-wage-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                {errors.hourlyWage}
              </p>
            )}

            {/* Quick Preset Hourly Wage Buttons */}
            <div className="mt-3" role="group" aria-label="Quick hourly wage presets">
              <span className="block text-xs font-medium text-slate-500 mb-2">
                Quick hourly rate presets
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {PRESET_HOURLY_RATES.map((rate) => {
                  const isActive = Math.abs(inputs.hourlyWage - rate) < 0.001;
                  return (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => onPresetSelect(rate)}
                      aria-pressed={isActive}
                      className={`min-h-[40px] px-2.5 py-2 rounded-lg text-xs font-semibold font-mono-num tabular-nums transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                        isActive
                          ? 'bg-[#0B192C] text-white border border-[#0B192C]'
                          : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                      }`}
                    >
                      ${rate}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Standard Work Schedule */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="hours-per-week" className="block text-sm font-medium text-slate-800 mb-1.5">
                Hours per Week
              </label>
              <input
                id="hours-per-week"
                type="number"
                inputMode="decimal"
                min={0}
                max={168}
                step={0.5}
                value={inputs.hoursPerWeek}
                onChange={handleNumberInput('hoursPerWeek')}
                aria-invalid={Boolean(errors.hoursPerWeek)}
                aria-describedby={errors.hoursPerWeek ? 'hours-per-week-error' : undefined}
                className={`w-full min-h-[44px] px-3.5 py-2 rounded-lg border font-mono-num tabular-nums text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.hoursPerWeek
                    ? 'border-red-500 focus:ring-red-500/20'
                    : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20'
                }`}
              />
              {errors.hoursPerWeek && (
                <p id="hours-per-week-error" className="mt-1 text-xs text-red-600">
                  {errors.hoursPerWeek}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="days-per-week" className="block text-sm font-medium text-slate-800 mb-1.5">
                Days per Week
              </label>
              <input
                id="days-per-week"
                type="number"
                inputMode="decimal"
                min={1}
                max={7}
                step={0.5}
                value={inputs.daysPerWeek}
                onChange={handleNumberInput('daysPerWeek')}
                aria-invalid={Boolean(errors.daysPerWeek)}
                aria-describedby={errors.daysPerWeek ? 'days-per-week-error' : undefined}
                className={`w-full min-h-[44px] px-3.5 py-2 rounded-lg border font-mono-num tabular-nums text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.daysPerWeek
                    ? 'border-red-500 focus:ring-red-500/20'
                    : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20'
                }`}
              />
              {errors.daysPerWeek && (
                <p id="days-per-week-error" className="mt-1 text-xs text-red-600">
                  {errors.daysPerWeek}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="weeks-per-year" className="block text-sm font-medium text-slate-800 mb-1.5">
                Weeks per Year
              </label>
              <input
                id="weeks-per-year"
                type="number"
                inputMode="decimal"
                min={1}
                max={52}
                step={1}
                value={inputs.weeksPerYear}
                onChange={handleNumberInput('weeksPerYear')}
                aria-invalid={Boolean(errors.weeksPerYear)}
                aria-describedby={errors.weeksPerYear ? 'weeks-per-year-error' : undefined}
                className={`w-full min-h-[44px] px-3.5 py-2 rounded-lg border font-mono-num tabular-nums text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.weeksPerYear
                    ? 'border-red-500 focus:ring-red-500/20'
                    : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20'
                }`}
              />
              {errors.weeksPerYear && (
                <p id="weeks-per-year-error" className="mt-1 text-xs text-red-600">
                  {errors.weeksPerYear}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="unpaid-weeks-off" className="block text-sm font-medium text-slate-800 mb-1.5">
                Unpaid Weeks Off
              </label>
              <input
                id="unpaid-weeks-off"
                type="number"
                inputMode="decimal"
                min={0}
                max={52}
                step={0.5}
                value={inputs.unpaidWeeksOff}
                onChange={handleNumberInput('unpaidWeeksOff')}
                aria-invalid={Boolean(errors.unpaidWeeksOff)}
                aria-describedby={errors.unpaidWeeksOff ? 'unpaid-weeks-error' : undefined}
                className={`w-full min-h-[44px] px-3.5 py-2 rounded-lg border font-mono-num tabular-nums text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.unpaidWeeksOff
                    ? 'border-red-500 focus:ring-red-500/20'
                    : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20'
                }`}
              />
              {errors.unpaidWeeksOff && (
                <p id="unpaid-weeks-error" className="mt-1 text-xs text-red-600">
                  {errors.unpaidWeeksOff}
                </p>
              )}
            </div>
          </div>

          {/* Overtime Adjustments */}
          <div className="pt-4 border-t border-slate-100">
            <div className="flex items-baseline justify-between gap-2 mb-3">
              <span className="text-sm font-semibold text-slate-800">
                Overtime Hours & Rate
              </span>
              <span className="text-xs text-slate-500 font-mono-num tabular-nums">
                OT rate: {formatUSD(result.overtimeHourlyRate)}/hr
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="overtime-hours" className="block text-xs font-medium text-slate-600 mb-1.5">
                  Overtime Hours / Week
                </label>
                <input
                  id="overtime-hours"
                  type="number"
                  inputMode="decimal"
                  min={0}
                  max={168}
                  step={0.5}
                  value={inputs.overtimeHoursPerWeek}
                  onChange={handleNumberInput('overtimeHoursPerWeek')}
                  aria-invalid={Boolean(errors.overtimeHoursPerWeek)}
                  aria-describedby={errors.overtimeHoursPerWeek ? 'overtime-hours-error' : undefined}
                  className={`w-full min-h-[44px] px-3.5 py-2 rounded-lg border font-mono-num tabular-nums text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 ${
                    errors.overtimeHoursPerWeek
                      ? 'border-red-500 focus:ring-red-500/20'
                      : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20'
                  }`}
                />
                {errors.overtimeHoursPerWeek && (
                  <p id="overtime-hours-error" className="mt-1 text-xs text-red-600">
                    {errors.overtimeHoursPerWeek}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="overtime-multiplier" className="block text-xs font-medium text-slate-600 mb-1.5">
                  Overtime Multiplier
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="overtime-multiplier"
                    type="number"
                    inputMode="decimal"
                    min={1}
                    max={5}
                    step={0.1}
                    value={inputs.overtimeMultiplier}
                    onChange={handleNumberInput('overtimeMultiplier')}
                    aria-invalid={Boolean(errors.overtimeMultiplier)}
                    aria-describedby={errors.overtimeMultiplier ? 'overtime-multiplier-error' : undefined}
                    className={`w-full min-h-[44px] px-3.5 py-2 rounded-lg border font-mono-num tabular-nums text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 ${
                      errors.overtimeMultiplier
                        ? 'border-red-500 focus:ring-red-500/20'
                        : 'border-slate-300 focus:border-emerald-600 focus:ring-emerald-600/20'
                    }`}
                  />
                  <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Overtime multiplier presets">
                    {[1.5, 2].map((mult) => {
                      const active = Math.abs(inputs.overtimeMultiplier - mult) < 0.01;
                      return (
                        <button
                          key={mult}
                          type="button"
                          onClick={() => onFieldChange('overtimeMultiplier', mult)}
                          aria-pressed={active}
                          className={`min-h-[44px] px-2.5 rounded-lg text-xs font-semibold font-mono-num tabular-nums transition-colors whitespace-nowrap ${
                            active
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {mult}×
                        </button>
                      );
                    })}
                  </div>
                </div>
                {errors.overtimeMultiplier && (
                  <p id="overtime-multiplier-error" className="mt-1 text-xs text-red-600">
                    {errors.overtimeMultiplier}
                  </p>
                )}
              </div>
            </div>
          </div>

          {hasErrors && (
            <div
              role="status"
              className="rounded-lg border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900"
            >
              Adjust highlighted fields to ensure accurate schedule bounds.
            </div>
          )}
        </form>
      </div>

      {/* Right Column: Instant Results, Pay Period Grid, Visuals & Breakdown Table */}
      <div className="lg:col-span-7 space-y-6">
        {/* Primary Result Banner + Key Pay Periods */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden print-card">
          {/* Dominant Navy Hero Output Strip */}
          <div className="bg-[#0B192C] text-white p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-emerald-400 tracking-wide">
                  Estimated Annual Gross Salary
                </p>
                <div
                  className="mt-1 text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight font-mono-num tabular-nums text-white"
                  aria-live="polite"
                >
                  {formatUSD(result.annualGross)}
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300 font-mono-num tabular-nums">
                  <span>{formatHours(result.totalHoursYear)} total hrs/yr</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatHours(result.paidWeeks)} paid weeks</span>
                  <span aria-hidden="true">·</span>
                  <span>{formatUSD(result.effectiveHourlyRate)}/hr effective rate</span>
                </div>
              </div>

              {/* Action Controls */}
              <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  {copiedSummary ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Copied Summary
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy Result
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {copiedLink ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      Link Copied
                    </>
                  ) : (
                    <>
                      <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Share Link
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  Print
                </button>
              </div>
            </div>
          </div>

          {/* 6-Cell Instant Pay Period Summary Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 divide-x divide-y divide-slate-100 border-t border-slate-100">
            <div className="p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-500">Monthly Gross</p>
              <p className="mt-1 text-lg sm:text-xl font-bold text-slate-900 font-mono-num tabular-nums">
                {formatUSD(result.monthlyGross)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">12 pay periods / yr</p>
            </div>

            <div className="p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-500">Semi-Monthly</p>
              <p className="mt-1 text-lg sm:text-xl font-bold text-slate-900 font-mono-num tabular-nums">
                {formatUSD(result.semiMonthlyGross)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">24 pay periods / yr</p>
            </div>

            <div className="p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-500">Bi-Weekly</p>
              <p className="mt-1 text-lg sm:text-xl font-bold text-emerald-700 font-mono-num tabular-nums">
                {formatUSD(result.biWeeklyGross)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">26 paychecks / yr</p>
            </div>

            <div className="p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-500">Weekly (Active)</p>
              <p className="mt-1 text-lg sm:text-xl font-bold text-slate-900 font-mono-num tabular-nums">
                {formatUSD(result.activeWeeklyPay)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                52-wk avg: {formatUSD(result.weeklyAnnualizedGross)}
              </p>
            </div>

            <div className="p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-500">Daily Gross</p>
              <p className="mt-1 text-lg sm:text-xl font-bold text-slate-900 font-mono-num tabular-nums">
                {formatUSD(result.dailyGross)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Based on {formatHours(inputs.daysPerWeek)} days/wk
              </p>
            </div>

            <div className="p-4 sm:p-5">
              <p className="text-xs font-medium text-slate-500">Hourly Equivalent</p>
              <p className="mt-1 text-lg sm:text-xl font-bold text-slate-900 font-mono-num tabular-nums">
                {formatUSD(result.effectiveHourlyRate)}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {formatHours(result.totalHoursYear)} total hrs/yr
              </p>
            </div>
          </div>
        </div>

        {/* Bar Visualizations */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 print-card">
          <SalaryVisuals inputs={inputs} result={result} />
        </div>

        {/* Complete Pay Period Breakdown Table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden print-card">
          <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Pay Period Breakdown Table
              </h3>
              <p className="text-xs text-slate-500">
                Pre-tax gross earnings across standard U.S. payroll cycles
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Gross USD (before taxes)
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th scope="col" className="py-3 pl-5 pr-3">Pay Period</th>
                  <th scope="col" className="py-3 px-3 hidden sm:table-cell">Schedule</th>
                  <th scope="col" className="py-3 px-3 text-right">Regular</th>
                  <th scope="col" className="py-3 px-3 text-right">Overtime</th>
                  <th scope="col" className="py-3 pl-3 pr-5 text-right">Gross Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {result.breakdownRows.map((row) => (
                  <tr
                    key={row.id}
                    className={`hover:bg-slate-50/80 transition-colors ${
                      row.id === 'annual' ? 'bg-emerald-50/40 font-semibold' : ''
                    }`}
                  >
                    <td className="py-3 pl-5 pr-3 text-slate-900 font-medium whitespace-nowrap">
                      {row.period}
                    </td>
                    <td className="py-3 px-3 text-xs text-slate-500 hidden sm:table-cell whitespace-nowrap">
                      {row.frequencyLabel}
                    </td>
                    <td className="py-3 px-3 text-right font-mono-num tabular-nums text-slate-700 whitespace-nowrap">
                      {formatUSD(row.regularPay)}
                    </td>
                    <td className="py-3 px-3 text-right font-mono-num tabular-nums text-slate-600 whitespace-nowrap">
                      {row.overtimePay > 0 ? formatUSD(row.overtimePay) : '—'}
                    </td>
                    <td className="py-3 pl-3 pr-5 text-right font-mono-num tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                      {formatUSD(row.totalGross)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
