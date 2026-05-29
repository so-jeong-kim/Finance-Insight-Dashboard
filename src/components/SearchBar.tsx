import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchCompanies } from '@/api/company';
import { debounce } from '@/utils/format';
import type { Company } from '@/types/financial';

interface SearchBarProps {
  onError?: (message: string) => void;
}

export default function SearchBar({ onError }: SearchBarProps) {
  const [keyword, setKeyword] = useState('');
  const [results, setResults] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const wrapperRef = useRef<HTMLDivElement>(null);

  const doSearch = useCallback(
    async (value: string) => {
      if (!value.trim()) {
        setResults([]);
        setOpen(false);
        return;
      }

      setLoading(true);
      try {
        const companies = await searchCompanies(value.trim());
        setResults(companies);
        setOpen(true);
        if (companies.length === 0) {
          onError?.('검색 결과가 없습니다.');
        }
      } catch {
        onError?.('검색 중 오류가 발생했습니다.');
        setResults([]);
      } finally {
        setLoading(false);
      }
    },
    [onError],
  );

  const debouncedSearch = useCallback(debounce(doSearch, 300), [doSearch]);

  useEffect(() => {
    debouncedSearch(keyword);
  }, [keyword, debouncedSearch]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (company: Company) => {
    setKeyword('');
    setOpen(false);
    navigate(`/company/${company.corp_code}`, { state: { company } });
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-xl">
      <div className="relative">
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder="기업명 또는 종목코드 검색"
          className="w-full border border-wsj-border bg-wsj-card px-4 py-3 font-sans text-sm text-wsj-text placeholder:text-wsj-muted focus:border-wsj-accent focus:outline-none transition-colors duration-200 rounded-sm"
        />
        {loading && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-wsj-muted">
            검색 중...
          </span>
        )}
      </div>

      {open && results.length > 0 && (
        <ul className="absolute z-20 mt-1 w-full border border-wsj-border bg-wsj-card shadow-none rounded-sm">
          {results.map((company) => (
            <li key={company.corp_code}>
              <button
                type="button"
                onClick={() => handleSelect(company)}
                className="flex w-full items-center justify-between px-4 py-3 text-left hover:bg-wsj-bg transition-colors duration-200 border-b border-wsj-border last:border-b-0"
              >
                <span className="font-sans text-sm font-medium text-wsj-text">
                  {company.corp_name}
                </span>
                <span className="font-sans text-xs text-wsj-muted">
                  {company.stock_code}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
