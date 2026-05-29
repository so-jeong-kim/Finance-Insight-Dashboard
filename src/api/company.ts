import axios from 'axios';
import type { Company, FinancialData } from '@/types/financial';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 30000,
});

export async function searchCompanies(keyword: string): Promise<Company[]> {
  const { data } = await api.get<{ companies: Company[] }>('/api/company-search', {
    params: { keyword },
  });
  return data.companies;
}

export async function fetchFinancials(corpCode: string): Promise<FinancialData[]> {
  const { data } = await api.get<{ financials: FinancialData[] }>('/api/financials', {
    params: { corpCode },
  });
  return data.financials;
}
