import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Company, FinancialData } from '@/types/financial';

interface CompanyState {
  selectedCompany: Company | null;
  financials: FinancialData[];
  recentCompanies: Company[];
  setCompany: (company: Company) => void;
  setFinancials: (data: FinancialData[]) => void;
  addRecentCompany: (company: Company) => void;
  clearFinancials: () => void;
}

export const useCompanyStore = create<CompanyState>()(
  persist(
    (set, get) => ({
      selectedCompany: null,
      financials: [],
      recentCompanies: [],
      setCompany: (company) => set({ selectedCompany: company }),
      setFinancials: (data) => set({ financials: data }),
      addRecentCompany: (company) => {
        const filtered = get().recentCompanies.filter(
          (c) => c.corp_code !== company.corp_code,
        );
        set({ recentCompanies: [company, ...filtered].slice(0, 5) });
      },
      clearFinancials: () => set({ financials: [] }),
    }),
    {
      name: 'finance-insight-storage',
      partialize: (state) => ({ recentCompanies: state.recentCompanies }),
    },
  ),
);
