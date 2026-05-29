import { formatCurrency, formatPercent } from '@/utils/format';

interface FinancialCardProps {
  label: string;
  value: string;
  subValue?: string;
  trend?: 'positive' | 'negative' | 'neutral';
}

export default function FinancialCard({
  label,
  value,
  subValue,
  trend = 'neutral',
}: FinancialCardProps) {
  const trendColor =
    trend === 'positive'
      ? 'text-wsj-positive'
      : trend === 'negative'
        ? 'text-wsj-negative'
        : 'text-wsj-text';

  return (
    <div className="border border-wsj-border bg-wsj-card p-5 rounded-sm">
      <p className="font-sans text-xs font-medium uppercase tracking-wide text-wsj-muted">
        {label}
      </p>
      <p className={`mt-2 font-sans text-2xl font-bold ${trendColor}`}>{value}</p>
      {subValue && (
        <p className="mt-1 font-sans text-sm text-wsj-muted">{subValue}</p>
      )}
    </div>
  );
}

interface SummaryCardsProps {
  revenueGrowth: number | null;
  operatingMargin: number | null;
  debtRatio: number | null;
  latestYear: string;
  latestRevenue: number;
}

export function SummaryCards({
  revenueGrowth,
  operatingMargin,
  debtRatio,
  latestYear,
  latestRevenue,
}: SummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <FinancialCard
        label={`매출 (${latestYear})`}
        value={formatCurrency(latestRevenue)}
      />
      <FinancialCard
        label="매출 성장률"
        value={formatPercent(revenueGrowth)}
        trend={
          revenueGrowth === null
            ? 'neutral'
            : revenueGrowth >= 0
              ? 'positive'
              : 'negative'
        }
      />
      <FinancialCard
        label="영업이익률"
        value={formatPercent(operatingMargin)}
        trend={
          operatingMargin === null
            ? 'neutral'
            : operatingMargin >= 0
              ? 'positive'
              : 'negative'
        }
      />
      <FinancialCard
        label="부채비율"
        value={formatPercent(debtRatio)}
        trend={
          debtRatio === null
            ? 'neutral'
            : debtRatio > 60
              ? 'negative'
              : 'positive'
        }
      />
    </div>
  );
}
