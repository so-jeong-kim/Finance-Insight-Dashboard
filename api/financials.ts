import type { VercelRequest, VercelResponse } from '@vercel/node';

const DART_BASE = 'https://opendart.fss.or.kr/api';

interface DartAccount {
  account_nm: string;
  thstrm_amount: string;
}

interface FinancialRow {
  year: string;
  revenue: number;
  operatingProfit: number;
  netIncome: number;
  totalAssets: number;
  totalLiabilities: number;
  debtRatio: number;
}

function parseAmount(value: string | undefined): number {
  if (!value || value === '-') return 0;
  return Number(value.replace(/,/g, '')) || 0;
}

function matchAccount(name: string, patterns: string[]): boolean {
  const normalized = name.replace(/\s/g, '');
  return patterns.some((p) => normalized.includes(p.replace(/\s/g, '')));
}

function extractFromAccounts(accounts: DartAccount[]): Omit<FinancialRow, 'year' | 'debtRatio'> {
  let revenue = 0;
  let operatingProfit = 0;
  let netIncome = 0;
  let totalAssets = 0;
  let totalLiabilities = 0;

  for (const account of accounts) {
    const name = account.account_nm;
    const amount = parseAmount(account.thstrm_amount);

    if (
      matchAccount(name, ['매출액', '수익(매출)', '영업수익', '매출']) &&
      !matchAccount(name, ['매출원가', '매출총'])
    ) {
      revenue = amount || revenue;
    } else if (matchAccount(name, ['영업이익'])) {
      operatingProfit = amount;
    } else if (matchAccount(name, ['당기순이익', '분기순이익', '순이익'])) {
      netIncome = amount;
    } else if (matchAccount(name, ['자산총계'])) {
      totalAssets = amount;
    } else if (matchAccount(name, ['부채총계'])) {
      totalLiabilities = amount;
    }
  }

  return { revenue, operatingProfit, netIncome, totalAssets, totalLiabilities };
}

async function fetchYearData(
  apiKey: string,
  corpCode: string,
  year: number,
): Promise<FinancialRow | null> {
  const url = `${DART_BASE}/fnlttSinglAcnt.json?crtfc_key=${apiKey}&corp_code=${corpCode}&bsns_year=${year}&reprt_code=11011&fs_div=CFS`;

  const response = await fetch(url);
  if (!response.ok) return null;

  const data = await response.json();
  if (data.status !== '000' || !data.list?.length) return null;

  const accounts: DartAccount[] = data.list;
  const extracted = extractFromAccounts(accounts);

  if (
    extracted.revenue === 0 &&
    extracted.operatingProfit === 0 &&
    extracted.totalAssets === 0
  ) {
    return null;
  }

  const debtRatio =
    extracted.totalAssets > 0
      ? (extracted.totalLiabilities / extracted.totalAssets) * 100
      : 0;

  return {
    year: String(year),
    ...extracted,
    debtRatio,
  };
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.DART_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'DART API key not configured' });
  }

  const corpCode = String(req.query.corpCode || '').padStart(8, '0');
  if (!corpCode || corpCode === '00000000') {
    return res.status(400).json({ error: 'corpCode is required' });
  }

  try {
    const currentYear = new Date().getFullYear();
    const years = [currentYear - 1, currentYear - 2, currentYear - 3];

    const results = await Promise.all(
      years.map((year) => fetchYearData(apiKey, corpCode, year)),
    );

    const financials = results
      .filter((r): r is FinancialRow => r !== null)
      .sort((a, b) => Number(a.year) - Number(b.year));

    return res.status(200).json({ financials });
  } catch (error) {
    console.error('Financials fetch error:', error);
    return res.status(500).json({ error: 'Failed to fetch financial data' });
  }
}
