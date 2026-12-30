export interface CalculatorInputs {
  hourlyWage: number;
  hoursPerWeek: number;
  daysPerWeek: number;
  weeksPerYear: number;
  overtimeHoursPerWeek: number;
  overtimeMultiplier: number;
  unpaidWeeksOff: number;
}

export const DEFAULT_INPUTS: CalculatorInputs = {
  hourlyWage: 25,
  hoursPerWeek: 40,
  daysPerWeek: 5,
  weeksPerYear: 52,
  overtimeHoursPerWeek: 0,
  overtimeMultiplier: 1.5,
  unpaidWeeksOff: 0,
};

export const PRESET_HOURLY_RATES = [15, 20, 25, 30, 40, 50] as const;

export const COMPARISON_TABLE_RATES = [
  12, 15, 18, 20, 22, 25, 28, 30, 35, 40, 45, 50, 60, 75,
] as const;

export type InputFieldKey = keyof CalculatorInputs;

export type FieldErrors = Partial<Record<InputFieldKey, string>>;

export interface SalaryBreakdownRow {
  id: string;
  period: string;
  frequencyLabel: string;
  paychecksPerYear: number | null;
  regularPay: number;
  overtimePay: number;
  totalGross: number;
}

export interface SalaryResult {
  paidWeeks: number;
  unpaidWeeksOff: number;
  regularWeeklyPay: number;
  overtimeHourlyRate: number;
  overtimeWeeklyPay: number;
  activeWeeklyPay: number;
  annualRegularPay: number;
  annualOvertimePay: number;
  annualGross: number;
  monthlyGross: number;
  semiMonthlyGross: number;
  biWeeklyGross: number;
  weeklyAnnualizedGross: number;
  dailyGross: number;
  regularHoursYear: number;
  overtimeHoursYear: number;
  totalHoursYear: number;
  effectiveHourlyRate: number;
  overtimeSharePercent: number;
  regularSharePercent: number;
  breakdownRows: SalaryBreakdownRow[];
}

export function validateInputs(inputs: CalculatorInputs): FieldErrors {
  const errors: FieldErrors = {};

  if (!Number.isFinite(inputs.hourlyWage) || inputs.hourlyWage < 0 || inputs.hourlyWage > 10000) {
    errors.hourlyWage = 'Enter an hourly wage between $0 and $10,000.';
  }

  if (!Number.isFinite(inputs.hoursPerWeek) || inputs.hoursPerWeek < 0 || inputs.hoursPerWeek > 168) {
    errors.hoursPerWeek = 'Hours per week must be between 0 and 168.';
  }

  if (!Number.isFinite(inputs.daysPerWeek) || inputs.daysPerWeek < 1 || inputs.daysPerWeek > 7) {
    errors.daysPerWeek = 'Days per week must be between 1 and 7.';
  }

  if (!Number.isFinite(inputs.weeksPerYear) || inputs.weeksPerYear < 1 || inputs.weeksPerYear > 52) {
    errors.weeksPerYear = 'Weeks per year must be between 1 and 52.';
  }

  if (
    !Number.isFinite(inputs.overtimeHoursPerWeek) ||
    inputs.overtimeHoursPerWeek < 0 ||
    inputs.overtimeHoursPerWeek > 168
  ) {
    errors.overtimeHoursPerWeek = 'Overtime hours must be between 0 and 168.';
  } else if (inputs.hoursPerWeek + inputs.overtimeHoursPerWeek > 168) {
    errors.overtimeHoursPerWeek = 'Regular + overtime hours cannot exceed 168 hours per week.';
  }

  if (
    !Number.isFinite(inputs.overtimeMultiplier) ||
    inputs.overtimeMultiplier < 1 ||
    inputs.overtimeMultiplier > 5
  ) {
    errors.overtimeMultiplier = 'Multiplier must be between 1.0× and 5.0×.';
  }

  if (
    !Number.isFinite(inputs.unpaidWeeksOff) ||
    inputs.unpaidWeeksOff < 0 ||
    inputs.unpaidWeeksOff > 52
  ) {
    errors.unpaidWeeksOff = 'Unpaid weeks off must be between 0 and 52.';
  } else if (inputs.unpaidWeeksOff > inputs.weeksPerYear) {
    errors.unpaidWeeksOff = 'Unpaid weeks off cannot exceed working weeks per year.';
  }

  return errors;
}

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
}

export function calculateSalary(rawInputs: CalculatorInputs): SalaryResult {
  const hourlyWage = clamp(rawInputs.hourlyWage, 0, 10000);
  const hoursPerWeek = clamp(rawInputs.hoursPerWeek, 0, 168);
  const daysPerWeek = clamp(rawInputs.daysPerWeek, 1, 7);
  const weeksPerYear = clamp(rawInputs.weeksPerYear, 1, 52);
  const overtimeHoursPerWeek = clamp(
    rawInputs.overtimeHoursPerWeek,
    0,
    Math.max(0, 168 - hoursPerWeek)
  );
  const overtimeMultiplier = clamp(rawInputs.overtimeMultiplier, 1, 5);
  const unpaidWeeksOff = clamp(rawInputs.unpaidWeeksOff, 0, weeksPerYear);

  const paidWeeks = Math.max(0, weeksPerYear - unpaidWeeksOff);
  const regularWeeklyPay = hourlyWage * hoursPerWeek;
  const overtimeHourlyRate = hourlyWage * overtimeMultiplier;
  const overtimeWeeklyPay = overtimeHourlyRate * overtimeHoursPerWeek;
  const activeWeeklyPay = regularWeeklyPay + overtimeWeeklyPay;

  const annualRegularPay = regularWeeklyPay * paidWeeks;
  const annualOvertimePay = overtimeWeeklyPay * paidWeeks;
  const annualGross = annualRegularPay + annualOvertimePay;

  const monthlyGross = annualGross / 12;
  const semiMonthlyGross = annualGross / 24;
  const biWeeklyGross = annualGross / 26;
  const weeklyAnnualizedGross = annualGross / 52;
  const dailyGross = daysPerWeek > 0 ? activeWeeklyPay / daysPerWeek : 0;

  const regularHoursYear = hoursPerWeek * paidWeeks;
  const overtimeHoursYear = overtimeHoursPerWeek * paidWeeks;
  const totalHoursYear = regularHoursYear + overtimeHoursYear;
  const effectiveHourlyRate = totalHoursYear > 0 ? annualGross / totalHoursYear : hourlyWage;

  const overtimeSharePercent = annualGross > 0 ? (annualOvertimePay / annualGross) * 100 : 0;
  const regularSharePercent = annualGross > 0 ? 100 - overtimeSharePercent : 100;

  const breakdownRows: SalaryBreakdownRow[] = [
    {
      id: 'annual',
      period: 'Annual',
      frequencyLabel: '1× / year',
      paychecksPerYear: 1,
      regularPay: annualRegularPay,
      overtimePay: annualOvertimePay,
      totalGross: annualGross,
    },
    {
      id: 'monthly',
      period: 'Monthly',
      frequencyLabel: '12× / year',
      paychecksPerYear: 12,
      regularPay: annualRegularPay / 12,
      overtimePay: annualOvertimePay / 12,
      totalGross: monthlyGross,
    },
    {
      id: 'semi-monthly',
      period: 'Semi-Monthly',
      frequencyLabel: '24× / year (1st & 15th)',
      paychecksPerYear: 24,
      regularPay: annualRegularPay / 24,
      overtimePay: annualOvertimePay / 24,
      totalGross: semiMonthlyGross,
    },
    {
      id: 'bi-weekly',
      period: 'Bi-Weekly',
      frequencyLabel: '26× / year (every 2 wks)',
      paychecksPerYear: 26,
      regularPay: annualRegularPay / 26,
      overtimePay: annualOvertimePay / 26,
      totalGross: biWeeklyGross,
    },
    {
      id: 'weekly-avg',
      period: 'Weekly (52-wk avg)',
      frequencyLabel: '52× / year',
      paychecksPerYear: 52,
      regularPay: annualRegularPay / 52,
      overtimePay: annualOvertimePay / 52,
      totalGross: weeklyAnnualizedGross,
    },
    {
      id: 'weekly-active',
      period: 'Weekly (Active)',
      frequencyLabel: `${formatHours(paidWeeks)} paid wks`,
      paychecksPerYear: Math.round(paidWeeks),
      regularPay: regularWeeklyPay,
      overtimePay: overtimeWeeklyPay,
      totalGross: activeWeeklyPay,
    },
    {
      id: 'daily',
      period: 'Daily (Working Day)',
      frequencyLabel: `${formatHours(daysPerWeek)} days / wk`,
      paychecksPerYear: Math.round(paidWeeks * daysPerWeek),
      regularPay: daysPerWeek > 0 ? regularWeeklyPay / daysPerWeek : 0,
      overtimePay: daysPerWeek > 0 ? overtimeWeeklyPay / daysPerWeek : 0,
      totalGross: dailyGross,
    },
  ];

  return {
    paidWeeks,
    unpaidWeeksOff,
    regularWeeklyPay,
    overtimeHourlyRate,
    overtimeWeeklyPay,
    activeWeeklyPay,
    annualRegularPay,
    annualOvertimePay,
    annualGross,
    monthlyGross,
    semiMonthlyGross,
    biWeeklyGross,
    weeklyAnnualizedGross,
    dailyGross,
    regularHoursYear,
    overtimeHoursYear,
    totalHoursYear,
    effectiveHourlyRate,
    overtimeSharePercent,
    regularSharePercent,
    breakdownRows,
  };
}

const usdExactFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const usdWholeFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const numberFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatUSD(amount: number): string {
  return usdExactFormatter.format(Number.isFinite(amount) ? amount : 0);
}

export function formatUSDWhole(amount: number): string {
  return usdWholeFormatter.format(Number.isFinite(amount) ? amount : 0);
}

export function formatHours(value: number): string {
  return numberFormatter.format(Number.isFinite(value) ? value : 0);
}

export function parseInputsFromQuery(search: string): CalculatorInputs {
  const params = new URLSearchParams(search);
  const parseNum = (key: string, fallback: number, min: number, max: number): number => {
    const raw = params.get(key);
    if (raw === null) return fallback;
    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) return fallback;
    return clamp(parsed, min, max);
  };

  const weeks = parseNum('weeks', DEFAULT_INPUTS.weeksPerYear, 1, 52);
  const hours = parseNum('hours', DEFAULT_INPUTS.hoursPerWeek, 0, 168);

  return {
    hourlyWage: parseNum('rate', DEFAULT_INPUTS.hourlyWage, 0, 10000),
    hoursPerWeek: hours,
    daysPerWeek: parseNum('days', DEFAULT_INPUTS.daysPerWeek, 1, 7),
    weeksPerYear: weeks,
    overtimeHoursPerWeek: parseNum('ot', DEFAULT_INPUTS.overtimeHoursPerWeek, 0, Math.max(0, 168 - hours)),
    overtimeMultiplier: parseNum('otm', DEFAULT_INPUTS.overtimeMultiplier, 1, 5),
    unpaidWeeksOff: parseNum('unpaid', DEFAULT_INPUTS.unpaidWeeksOff, 0, weeks),
  };
}

export function buildShareUrl(inputs: CalculatorInputs): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  url.searchParams.set('rate', String(inputs.hourlyWage));
  url.searchParams.set('hours', String(inputs.hoursPerWeek));
  url.searchParams.set('days', String(inputs.daysPerWeek));
  url.searchParams.set('weeks', String(inputs.weeksPerYear));
  url.searchParams.set('ot', String(inputs.overtimeHoursPerWeek));
  url.searchParams.set('otm', String(inputs.overtimeMultiplier));
  url.searchParams.set('unpaid', String(inputs.unpaidWeeksOff));
  url.hash = '';
  return url.toString();
}

export function formatShareSummary(inputs: CalculatorInputs, result: SalaryResult, shareUrl: string): string {
  const lines = [
    `USA Hourly to Salary Summary (${formatUSD(inputs.hourlyWage)}/hr)`,
    `Schedule: ${formatHours(inputs.hoursPerWeek)} hrs/wk · ${formatHours(inputs.daysPerWeek)} days/wk · ${formatHours(result.paidWeeks)} paid wks/yr`,
  ];

  if (inputs.overtimeHoursPerWeek > 0) {
    lines.push(
      `Overtime: ${formatHours(inputs.overtimeHoursPerWeek)} hrs/wk @ ${inputs.overtimeMultiplier}× (${formatUSD(result.overtimeHourlyRate)}/hr)`
    );
  }

  if (inputs.unpaidWeeksOff > 0) {
    lines.push(`Unpaid Time Off: ${formatHours(inputs.unpaidWeeksOff)} weeks/year`);
  }

  lines.push(
    `--------------------------------`,
    `Annual Gross Salary: ${formatUSD(result.annualGross)}`,
    `Monthly Gross: ${formatUSD(result.monthlyGross)}`,
    `Semi-Monthly (24/yr): ${formatUSD(result.semiMonthlyGross)}`,
    `Bi-Weekly (26/yr): ${formatUSD(result.biWeeklyGross)}`,
    `Weekly (Active): ${formatUSD(result.activeWeeklyPay)}`,
    `Daily Gross: ${formatUSD(result.dailyGross)}`,
    `Effective Hourly Rate: ${formatUSD(result.effectiveHourlyRate)}/hr (${formatHours(result.totalHoursYear)} total hrs/yr)`,
    ``,
    `Calculated with WageMetric (gross pay before taxes): ${shareUrl}`
  );

  return lines.join('\n');
}
