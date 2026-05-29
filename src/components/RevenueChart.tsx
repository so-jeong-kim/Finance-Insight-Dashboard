import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import type { FinancialData } from '@/types/financial';

interface RevenueChartProps {
  data: FinancialData[];
}

export default function RevenueChart({ data }: RevenueChartProps) {
  const chartData = data.map((d) => ({
    year: d.year,
    revenue: d.revenue / 1_000_000_000_000,
  }));

  return (
    <div className="border border-wsj-border bg-wsj-card p-5 rounded-sm">
      <h3 className="font-serif text-lg font-semibold text-wsj-text mb-4">
        매출액 추이
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#D9D3C7" strokeOpacity={0.5} />
            <XAxis
              dataKey="year"
              tick={{ fill: '#5C5C5C', fontSize: 12 }}
              axisLine={{ stroke: '#D9D3C7' }}
            />
            <YAxis
              tick={{ fill: '#5C5C5C', fontSize: 12 }}
              axisLine={{ stroke: '#D9D3C7' }}
              tickFormatter={(v) => `${v}T`}
            />
            <Tooltip
              contentStyle={{
                background: '#FFFDF8',
                border: '1px solid #D9D3C7',
                borderRadius: '2px',
                fontSize: 12,
              }}
              formatter={(value: number) => [`₩${value.toFixed(1)}T`, '매출액']}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#1F3A5F"
              strokeWidth={2}
              dot={{ fill: '#1F3A5F', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 font-sans text-xs text-wsj-muted">
        최근 {data.length}개년 연간 매출 (단위: 조 원)
      </p>
    </div>
  );
}
