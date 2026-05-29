import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { fetchFinancials } from '@/api/company';
import { useCompanyStore } from '@/store/companyStore';
import { SummaryCards } from '@/components/FinancialCard';
import RevenueChart from '@/components/RevenueChart';
import ProfitChart from '@/components/ProfitChart';
import Toast from '@/components/Toast';
import { ChartSkeleton, CardSkeleton } from '@/components/Skeleton';
import { calculateSummary } from '@/utils/format';
import type { Company } from '@/types/financial';

export default function CompanyDetail() {
  const { corpCode } = useParams<{ corpCode: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { financials, setCompany, setFinancials, addRecentCompany } = useCompanyStore();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [company] = useState<Company | null>(
    (location.state as { company?: Company })?.company ?? null,
  );

  useEffect(() => {
    if (!corpCode) return;

    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchFinancials(corpCode!);
        setFinancials(data);

        if (data.length === 0) {
          setError('재무 데이터가 없습니다.');
        }

        if (company) {
          setCompany(company);
          addRecentCompany(company);
        }
      } catch {
        setError('재무 데이터를 불러오는데 실패했습니다.');
        setToastVisible(true);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, [corpCode, company, setCompany, setFinancials, addRecentCompany]);

  const summary = calculateSummary(financials);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        type="button"
        onClick={() => navigate('/')}
        className="mb-6 font-sans text-sm text-wsj-muted hover:text-wsj-accent transition-colors duration-200"
      >
        ← 목록으로
      </button>

      <header className="mb-8 border-b border-wsj-border pb-6">
        <p className="font-sans text-xs font-medium uppercase tracking-[0.15em] text-wsj-muted mb-2">
          Company Report
        </p>
        <h1 className="font-serif text-3xl font-bold text-wsj-text sm:text-4xl">
          {company?.corp_name ?? '기업 상세'}
        </h1>
        {company && (
          <div className="mt-3 flex gap-4 font-sans text-sm text-wsj-muted">
            <span>종목코드: {company.stock_code}</span>
            <span>기업코드: {company.corp_code}</span>
          </div>
        )}
      </header>

      {loading && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
          <ChartSkeleton />
          <ChartSkeleton />
        </div>
      )}

      {!loading && error && (
        <div className="border border-wsj-border bg-wsj-card p-12 text-center rounded-sm">
          <p className="font-sans text-base text-wsj-muted">{error}</p>
        </div>
      )}

      {!loading && !error && financials.length > 0 && summary && (
        <div className="space-y-8">
          <SummaryCards
            revenueGrowth={summary.revenueGrowth}
            operatingMargin={summary.operatingMargin}
            debtRatio={summary.debtRatio}
            latestYear={summary.latestYear}
            latestRevenue={summary.latestRevenue}
          />

          <RevenueChart data={financials} />
          <ProfitChart data={financials} />

          <section className="border border-wsj-border bg-wsj-card p-5 rounded-sm">
            <h3 className="font-serif text-lg font-semibold text-wsj-text mb-4">
              연도별 재무 데이터
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full font-sans text-sm">
                <thead>
                  <tr className="border-b border-wsj-border text-left text-wsj-muted">
                    <th className="pb-3 pr-4 font-medium">연도</th>
                    <th className="pb-3 pr-4 font-medium">매출액</th>
                    <th className="pb-3 pr-4 font-medium">영업이익</th>
                    <th className="pb-3 pr-4 font-medium">당기순이익</th>
                    <th className="pb-3 font-medium">부채비율</th>
                  </tr>
                </thead>
                <tbody>
                  {[...financials].reverse().map((row) => (
                    <tr key={row.year} className="border-b border-wsj-border/50 last:border-0">
                      <td className="py-3 pr-4 font-medium text-wsj-text">{row.year}</td>
                      <td className="py-3 pr-4 text-wsj-text">
                        {(row.revenue / 1_000_000_000_000).toFixed(1)}T
                      </td>
                      <td className="py-3 pr-4 text-wsj-text">
                        {(row.operatingProfit / 1_000_000_000_000).toFixed(1)}T
                      </td>
                      <td className="py-3 pr-4 text-wsj-text">
                        {(row.netIncome / 1_000_000_000_000).toFixed(1)}T
                      </td>
                      <td className="py-3 text-wsj-text">{row.debtRatio.toFixed(1)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      <Toast
        message="API 호출에 실패했습니다."
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </div>
  );
}
