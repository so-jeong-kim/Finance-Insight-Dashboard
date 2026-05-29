import type { FinancialData, FinancialSummary } from '@/types/financial';

export function formatCurrency(value: number): string {
  if (value === 0) return '₩0';

  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (abs >= 1_000_000_000_000) {
    return `${sign}₩${(abs / 1_000_000_000_000).toFixed(1)}T`;
  }
  if (abs >= 100_000_000) {
    return `${sign}₩${(abs / 100_000_000).toFixed(0)}억`;
  }
  if (abs >= 10_000) {
    return `${sign}₩${(abs / 10_000).toFixed(0)}만`;
  }
  return `${sign}₩${abs.toLocaleString('ko-KR')}`;
}

export function formatPercent(value: number | null, digits = 1): string {
  if (value === null || Number.isNaN(value)) return '—';
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(digits)}%`;
}

export function calculateSummary(financials: FinancialData[]): FinancialSummary | null {
  if (financials.length === 0) return null;

  const sorted = [...financials].sort((a, b) => Number(b.year) - Number(a.year));
  const latest = sorted[0];
  const previous = sorted[1];

  const revenueGrowth =
    previous && previous.revenue > 0
      ? ((latest.revenue - previous.revenue) / previous.revenue) * 100
      : null;

  const operatingMargin =
    latest.revenue > 0 ? (latest.operatingProfit / latest.revenue) * 100 : null;

  const debtRatio =
    latest.totalAssets > 0
      ? (latest.totalLiabilities / latest.totalAssets) * 100
      : latest.debtRatio;

  return {
    revenueGrowth,
    operatingMargin,
    debtRatio,
    latestYear: latest.year,
    latestRevenue: latest.revenue,
  };
}

export function debounce<T extends (...args: Parameters<T>) => void>(
  fn: T,
  delay: number,
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
