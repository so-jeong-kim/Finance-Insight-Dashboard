# Finance Insight Dashboard

DART(Open DART) API를 활용하여 국내 상장기업의 재무제표 데이터를 시각적으로 분석할 수 있는 웹 애플리케이션입니다.

Wall Street Journal 스타일의 에디토리얼 디자인을 적용하여, 신뢰감과 데이터 가독성을 우선한 금융 리포트형 UI를 제공합니다.

## 주요 기능

| 기능 | 설명 |
|------|------|
| 기업 검색 | 기업명 또는 종목코드로 상장기업 검색 (Debounce 적용) |
| 재무제표 조회 | 최근 3개년 매출액, 영업이익, 당기순이익, 자산/부채 데이터 |
| 차트 시각화 | 매출 Line Chart, 영업이익 Bar Chart, 부채비율 Composed Chart |
| 재무 요약 카드 | 매출 성장률, 영업이익률, 부채비율 등 핵심 지표 |
| 인기/최근 조회 | 주요 기업 바로가기 및 최근 조회 기업 기록 (localStorage) |

## 기술 스택

### Frontend
- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router DOM
- Zustand (상태 관리)
- Recharts (차트)
- Axios (HTTP Client)

### Backend
- Vercel Serverless Functions (Node.js)
- Open DART API

### Deployment
- Vercel

## 시스템 아키텍처

```
Client (React/Vite)
    ↓
Vercel Serverless API (/api/*)
    ↓
DART Open API
```

DART API Key는 서버리스 함수에서만 사용되며, 클라이언트에 노출되지 않습니다.

## 프로젝트 구조

```
finance-insight-dashboard/
├── api/                          # Vercel Serverless Functions
│   ├── company-search.ts         # 기업 검색 API
│   └── financials.ts             # 재무제표 조회 API
├── src/
│   ├── api/
│   │   └── company.ts            # 클라이언트 API 클라이언트
│   ├── components/
│   │   ├── SearchBar.tsx         # 검색바 (Debounce)
│   │   ├── FinancialCard.tsx     # 재무 요약 카드
│   │   ├── RevenueChart.tsx      # 매출 Line Chart
│   │   ├── ProfitChart.tsx       # 영업이익/부채비율 Chart
│   │   ├── Toast.tsx             # 에러 알림
│   │   └── Skeleton.tsx          # 로딩 Skeleton UI
│   ├── pages/
│   │   ├── Home.tsx              # 홈 (검색, 인기/최근 기업)
│   │   └── CompanyDetail.tsx     # 기업 상세 (차트, 요약)
│   ├── store/
│   │   └── companyStore.ts       # Zustand 상태 관리
│   ├── types/
│   │   └── financial.ts          # TypeScript 타입 정의
│   ├── utils/
│   │   └── format.ts             # 포맷팅, 지표 계산 유틸
│   ├── App.tsx
│   └── main.tsx
├── vite-plugin-api.ts            # 로컬 개발용 API 미들웨어
├── vercel.json
├── .env.example
└── package.json
```

## API 설계

### 기업 검색

```
GET /api/company-search?keyword=삼성전자
```

**Response**
```json
{
  "companies": [
    {
      "corp_name": "삼성전자",
      "stock_code": "005930",
      "corp_code": "00126380"
    }
  ]
}
```

### 재무제표 조회

```
GET /api/financials?corpCode=00126380
```

**Response**
```json
{
  "financials": [
    {
      "year": "2023",
      "revenue": 258935494000000,
      "operatingProfit": 6566976000000,
      "netIncome": 15487100000000,
      "totalAssets": 0,
      "totalLiabilities": 0,
      "debtRatio": 25.4
    }
  ]
}
```

## 디자인 시스템 (WSJ Theme)

| 용도 | 색상 |
|------|------|
| Background | `#F7F3EB` |
| Card Background | `#FFFDF8` |
| Text Primary | `#1A1A1A` |
| Text Secondary | `#5C5C5C` |
| Border | `#D9D3C7` |
| Accent | `#1F3A5F` |
| Positive | `#1D6B4F` |
| Negative | `#A63D40` |

- **제목**: Playfair Display (Serif)
- **본문/UI**: Inter (Sans-serif)
- 얇은 테두리, 그림자 없음, 넓은 여백

## 시작하기

### 1. 사전 요구사항

- Node.js 18+
- [Open DART](https://opendart.fss.or.kr/) API 인증키

### 2. 설치

```bash
git clone git@github.com:so-jeong-kim/Finance-Insight-Dashboard.git
cd Finance-Insight-Dashboard
npm install
```

### 3. 환경변수 설정

```bash
cp .env.example .env.local
```

`.env.local` 파일에 DART API Key를 입력합니다.

```env
DART_API_KEY=YOUR_DART_API_KEY
VITE_API_BASE_URL=
```

### 4. 로컬 개발

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

로컬 개발 시 `vite-plugin-api.ts`가 `/api/*` 요청을 Vercel Serverless Function과 동일하게 처리합니다.

### 5. 빌드

```bash
npm run build
npm run preview
```

## Vercel 배포

1. GitHub 리포지토리를 Vercel에 연결
2. Environment Variables에 `DART_API_KEY` 설정
3. Deploy

빌드 명령어: `npm run build`  
Output Directory: `dist`

## MVP 범위

### 포함
- 기업 검색
- 재무 데이터 조회 (최근 3개년)
- 차트 시각화
- 반응형 UI
- Skeleton 로딩 UI
- Toast 에러 처리

### 제외 (추후 개발)
- 로그인 / 즐겨찾기
- 실시간 알림
- AI 분석 / 기업 비교
- 다크모드

## 데이터 출처

[금융감독원 전자공시시스템 (DART)](https://opendart.fss.or.kr/)

## License

Private
