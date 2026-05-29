import type { VercelRequest, VercelResponse } from '@vercel/node';
import AdmZip from 'adm-zip';
import { XMLParser } from 'fast-xml-parser';

const DART_BASE = 'https://opendart.fss.or.kr/api';

interface CorpItem {
  corp_code: string;
  corp_name: string;
  stock_code: string;
}

let corpCache: CorpItem[] | null = null;
let cacheTimestamp = 0;
const CACHE_TTL = 24 * 60 * 60 * 1000;

async function loadCorpCodes(apiKey: string): Promise<CorpItem[]> {
  const now = Date.now();
  if (corpCache && now - cacheTimestamp < CACHE_TTL) {
    return corpCache;
  }

  const response = await fetch(`${DART_BASE}/corpCode.xml?crtfc_key=${apiKey}`);
  if (!response.ok) {
    throw new Error('Failed to fetch corp codes');
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  const zip = new AdmZip(buffer);
  const xmlEntry = zip.getEntries().find((e) => e.entryName.endsWith('.xml'));
  if (!xmlEntry) {
    throw new Error('Corp code XML not found in archive');
  }

  const xml = xmlEntry.getData().toString('utf8');
  const parser = new XMLParser({ ignoreAttributes: false });
  const parsed = parser.parse(xml);
  const list = parsed?.result?.list;
  const items: CorpItem[] = Array.isArray(list) ? list : list ? [list] : [];

  corpCache = items.map((item) => ({
    corp_code: String(item.corp_code).padStart(8, '0'),
    corp_name: String(item.corp_name),
    stock_code: String(item.stock_code || '').trim(),
  }));
  cacheTimestamp = now;
  return corpCache;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.DART_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'DART API key not configured' });
  }

  const keyword = String(req.query.keyword || '').trim();
  if (!keyword) {
    return res.status(400).json({ error: 'keyword is required' });
  }

  try {
    const corps = await loadCorpCodes(apiKey);
    const normalized = keyword.toLowerCase();
    const companies = corps
      .filter(
        (c) =>
          c.corp_name.toLowerCase().includes(normalized) ||
          c.stock_code.includes(keyword),
      )
      .filter((c) => c.stock_code.length > 0)
      .slice(0, 20)
      .map((c) => ({
        corp_name: c.corp_name,
        stock_code: c.stock_code,
        corp_code: c.corp_code,
      }));

    return res.status(200).json({ companies });
  } catch (error) {
    console.error('Company search error:', error);
    return res.status(500).json({ error: 'Failed to search companies' });
  }
}
