export interface Company {
  corp_name: string;
  stock_code: string;
  corp_code: string;
}

export interface FinancialData {
  year: string;
  revenue: number;
  operatingProfit: number;
  netIncome: number;
  totalAssets: number;
  totalLiabilities: number;
  debtRatio: number;
}

export interface FinancialSummary {
  revenueGrowth: number | null;
  operatingMargin: number | null;
  debtRatio: number | null;
  latestYear: string;
  latestRevenue: number;
}
