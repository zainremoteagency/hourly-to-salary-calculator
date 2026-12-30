import React from 'react';
import {
  CalculatorInputs,
  PRESET_HOURLY_RATES,
  SalaryResult,
  formatHours,
  formatUSD,
  formatUSDWhole,
} from '../utils/salaryCalculator';

interface SalaryVisualsProps {
  inputs: CalculatorInputs;
  result: SalaryResult;
}

export const SalaryVisuals: React.FC<SalaryVisualsProps> = ({inputs, result}) => {
  const hasOvertime = result.annualOvertimePay > 0;
  const paidWeeksPct = inputs.weeksPerYear > 0 ? (result.paidWeeks / 52) * 100 : 0;
  const unpaidPct = Math.max(0, 100 - paidWeeksPct);

  // Benchmark rates for visual comparison against user's current effective rate
  const maxBenchmarkAnnual = Math.max(
    result.annualGross,
    50 * inputs.hoursPerWeek * result.paidWeeks,
    104000
  );

  return (
    <div className="space-y-6">
      {/* Earnings Composition Bar */}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-sm font-semibold text-slate-900">
            Annual Earnings Composition
          </h3>
          <span className="text-xs text-slate-500 font-mono-num tabular-nums">
            {formatUSD(result.annualGross)} gross / year
          </span>
        </div>

        <div
          className="h-4 w-full rounded-md bg-slate-100 overflow-hidden flex border border-slate-200"
          role="img"
          aria-label={`Regular pay ${result.regularSharePercent.toFixed(1)}% and overtime pay ${result.overtimeSharePercent.toFixed(1)}%`}
        >
          <div
            className="h-full bg-[#0B192C] transition-[width] duration-200"
            style={{width: `${Math.max(0, Math.min(100, result.regularSharePercent))}%`}}
          />
          {hasOvertime && (
            <div
              className="h-full bg-emerald-600 transition-[width] duration-200"
              style={{width: `${Math.max(0, Math.min(100, result.overtimeSharePercent))}%`}}
            />
          )}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-xs bg-[#0B192C]" aria-hidden="true" />
            <span>Regular Base:</span>
            <span className="font-semibold text-slate-900 font-mono-num tabular-nums">
              {formatUSD(result.annualRegularPay)}
            </span>
            <span className="text-slate-400 font-mono-num tabular-nums">
              ({result.regularSharePercent.toFixed(1)}%)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-xs bg-emerald-600" aria-hidden="true" />
            <span>Overtime Pay:</span>
            <span className="font-semibold text-slate-900 font-mono-num tabular-nums">
              {formatUSD(result.annualOvertimePay)}
            </span>
            <span className="text-slate-400 font-mono-num tabular-nums">
              ({result.overtimeSharePercent.toFixed(1)}%)
            </span>
          </div>
        </div>
      </div>

      {/* Paid Working Schedule vs Unpaid Leave Bar */}
      <div className="pt-4 border-t border-slate-100">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
          <h3 className="text-sm font-semibold text-slate-900">
            Annual Work Schedule Coverage
          </h3>
          <span className="text-xs text-slate-500 font-mono-num tabular-nums">
            {formatHours(result.paidWeeks)} paid wks · {formatHours(result.totalHoursYear)} hrs/yr
          </span>
        </div>

        <div
          className="h-3 w-full rounded-md bg-slate-100 overflow-hidden flex border border-slate-200"
          role="img"
          aria-label={`${formatHours(result.paidWeeks)} paid weeks out of 52 calendar weeks`}
        >
          <div
            className="h-full bg-emerald-600 transition-[width] duration-200"
            style={{width: `${Math.max(0, Math.min(100, paidWeeksPct))}%`}}
          />
          {unpaidPct > 0 && (
            <div
              className="h-full bg-slate-300 transition-[width] duration-200"
              style={{width: `${Math.max(0, Math.min(100, unpaidPct))}%`}}
            />
          )}
        </div>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            Paid Working Time:{' '}
            <strong className="text-slate-900 font-mono-num tabular-nums">
              {formatHours(result.regularHoursYear)} reg
              {result.overtimeHoursYear > 0 ? ` + ${formatHours(result.overtimeHoursYear)} OT` : ''} hrs
            </strong>
          </span>
          <span>
            Non-Working / Unpaid:{' '}
            <strong className="text-slate-900 font-mono-num tabular-nums">
              {formatHours(52 - result.paidWeeks)} wks
            </strong>
          </span>
        </div>
      </div>

      {/* Benchmark Comparison Bars */}
      <div className="pt-4 border-t border-slate-100">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h3 className="text-sm font-semibold text-slate-900">
            How Your Rate Compares (at {formatHours(inputs.hoursPerWeek)} hrs/wk,{' '}
            {formatHours(result.paidWeeks)} wks)
          </h3>
          <span className="text-xs text-slate-500">Gross annual scale</span>
        </div>

        <div className="space-y-2.5">
          {PRESET_HOURLY_RATES.map((rate) => {
            const benchmarkAnnual = rate * inputs.hoursPerWeek * result.paidWeeks;
            const widthPct =
              maxBenchmarkAnnual > 0
                ? Math.min(100, Math.max(4, (benchmarkAnnual / maxBenchmarkAnnual) * 100))
                : 0;
            const isMatchingRate = Math.abs(inputs.hourlyWage - rate) < 0.01;

            return (
              <div key={rate} className="grid grid-cols-[56px_1fr_88px] items-center gap-3 text-xs">
                <span
                  className={`font-mono-num tabular-nums ${
                    isMatchingRate ? 'font-bold text-emerald-700' : 'text-slate-600'
                  }`}
                >
                  ${rate}/hr
                </span>
                <div className="h-2.5 rounded-sm bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-sm transition-[width] duration-200 ${
                      isMatchingRate ? 'bg-emerald-600' : 'bg-slate-400/70'
                    }`}
                    style={{width: `${widthPct}%`}}
                  />
                </div>
                <span
                  className={`text-right font-mono-num tabular-nums ${
                    isMatchingRate ? 'font-bold text-slate-900' : 'text-slate-600'
                  }`}
                >
                  {formatUSDWhole(benchmarkAnnual)}
                </span>
              </div>
            );
          })}

          {!PRESET_HOURLY_RATES.some((r) => Math.abs(inputs.hourlyWage - r) < 0.01) && (
            <div className="grid grid-cols-[56px_1fr_88px] items-center gap-3 text-xs pt-1 border-t border-dashed border-slate-200">
              <span className="font-mono-num tabular-nums font-bold text-emerald-700 truncate">
                {formatUSDWhole(inputs.hourlyWage)}/hr
              </span>
              <div className="h-2.5 rounded-sm bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-sm bg-emerald-600 transition-[width] duration-200"
                  style={{
                    width: `${
                      maxBenchmarkAnnual > 0
                        ? Math.min(100, Math.max(4, (result.annualGross / maxBenchmarkAnnual) * 100))
                        : 0
                    }%`,
                  }}
                />
              </div>
              <span className="text-right font-mono-num tabular-nums font-bold text-slate-900">
                {formatUSDWhole(result.annualGross)}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
