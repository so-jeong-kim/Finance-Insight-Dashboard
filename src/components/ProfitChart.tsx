import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Line,
} from 'recharts';
import type { FinancialData } from '@/types/financial';

interface ProfitChartProps {
  data: FinancialData[];
}

export default function ProfitChart({ data }: ProfitChartProps) {
  const chartData = data.map((d) => ({
    year: d.year,
    operatingProfit: d.operatingProfit / 1_000_000_000_000,
    debtRatio: d.debtRatio,
  }));

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      <div className="border border-wsj-border bg-wsj-card p-5 rounded-sm">
        <h3 className="font-serif text-lg font-semibold text-wsj-text mb-4">
          영업이익
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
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
                formatter={(value: number) => [`₩${value.toFixed(1)}T`, '영업이익']}
              />
              <Bar dataKey="operatingProfit" fill="#1D6B4F" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="border border-wsj-border bg-wsj-card p-5 rounded-sm">
        <h3 className="font-serif text-lg font-semibold text-wsj-text mb-4">
          부채비율
        </h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#D9D3C7" strokeOpacity={0.5} />
              <XAxis
                dataKey="year"
                tick={{ fill: '#5C5C5C', fontSize: 12 }}
                axisLine={{ stroke: '#D9D3C7' }}
              />
              <YAxis
                tick={{ fill: '#5C5C5C', fontSize: 12 }}
                axisLine={{ stroke: '#D9D3C7' }}
                tickFormatter={(v) => `${v}%`}
              />
              <Tooltip
                contentStyle={{
                  background: '#FFFDF8',
                  border: '1px solid #D9D3C7',
                  borderRadius: '2px',
                  fontSize: 12,
                }}
                formatter={(value: number) => [`${value.toFixed(1)}%`, '부채비율']}
              />
              <Bar dataKey="debtRatio" fill="#A63D40" fillOpacity={0.3} radius={[2, 2, 0, 0]} />
              <Line
                type="monotone"
                dataKey="debtRatio"
                stroke="#A63D40"
                strokeWidth={2}
                dot={{ fill: '#A63D40', r: 4 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
