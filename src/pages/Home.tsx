import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar from '@/components/SearchBar';
import Toast from '@/components/Toast';
import { useCompanyStore } from '@/store/companyStore';
import type { Company } from '@/types/financial';

const POPULAR_COMPANIES: Company[] = [
  { corp_name: '삼성전자', stock_code: '005930', corp_code: '00126380' },
  { corp_name: 'SK하이닉스', stock_code: '000660', corp_code: '00164779' },
  { corp_name: 'LG에너지솔루션', stock_code: '373220', corp_code: '01515364' },
  { corp_name: '현대차', stock_code: '005380', corp_code: '00164742' },
  { corp_name: 'NAVER', stock_code: '035420', corp_code: '00266961' },
  { corp_name: '카카오', stock_code: '035720', corp_code: '00258801' },
];

export default function Home() {
  const [toast, setToast] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const navigate = useNavigate();
  const recentCompanies = useCompanyStore((s) => s.recentCompanies);

  const showToast = (message: string) => {
    setToast(message);
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };

  const handleCompanyClick = (company: Company) => {
    navigate(`/company/${company.corp_code}`, { state: { company } });
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-12 text-center">
        <p className="font-sans text-xs font-medium uppercase tracking-[0.2em] text-wsj-muted mb-3">
          Financial Editorial
        </p>
        <h1 className="font-serif text-4xl font-bold text-wsj-text sm:text-5xl">
          Finance Insight Dashboard
        </h1>
        <p className="mt-4 font-sans text-base text-wsj-muted max-w-lg mx-auto">
          DART Open API 기반 국내 상장기업 재무제표 분석
        </p>
      </header>

      <section className="mb-16 flex justify-center">
        <SearchBar onError={showToast} />
      </section>

      <section className="mb-12">
        <h2 className="font-serif text-xl font-semibold text-wsj-text mb-4 border-b border-wsj-border pb-2">
          인기 기업
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_COMPANIES.map((company) => (
            <button
              key={company.corp_code}
              type="button"
              onClick={() => handleCompanyClick(company)}
              className="flex items-center justify-between border border-wsj-border bg-wsj-card px-4 py-3 text-left hover:border-wsj-accent transition-colors duration-200 rounded-sm"
            >
              <span className="font-sans text-sm font-medium text-wsj-text">
                {company.corp_name}
              </span>
              <span className="font-sans text-xs text-wsj-muted">
                {company.stock_code}
              </span>
            </button>
          ))}
        </div>
      </section>

      {recentCompanies.length > 0 && (
        <section>
          <h2 className="font-serif text-xl font-semibold text-wsj-text mb-4 border-b border-wsj-border pb-2">
            최근 조회
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {recentCompanies.map((company) => (
              <button
                key={company.corp_code}
                type="button"
                onClick={() => handleCompanyClick(company)}
                className="flex items-center justify-between border border-wsj-border bg-wsj-card px-4 py-3 text-left hover:border-wsj-accent transition-colors duration-200 rounded-sm"
              >
                <span className="font-sans text-sm font-medium text-wsj-text">
                  {company.corp_name}
                </span>
                <span className="font-sans text-xs text-wsj-muted">
                  {company.stock_code}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      <Toast
        message={toast}
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
      />
    </div>
  );
}
