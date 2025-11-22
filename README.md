# Frontend Fundamentals 모의고사 - 적금 계산기

---

## 프로젝트 구조

프로젝트의 주요 폴더/파일 구조는 다음과 같습니다.

```text
src/
├── main.tsx                         # React 엔트리, App 렌더링
├── App.tsx                          # 라우트 엔트리, Routes 컴포넌트 렌더
│
├── pages/
│   ├── Routes.tsx                   # 경로 정의: '/' → SavingsCalculatorPage
│   └── SavingsCalculatorPage.tsx    # 적금 계산기 페이지 컨테이너
│
├── components/
│   ├── SavingsCalculatorHeader.tsx  # 상단 헤더/입력 섹션 (목표 금액, 월 납입액, 저축 기간)
│   ├── ProductsTab.tsx              # "적금 상품" 탭 레이아웃 및 상품 리스트 영역
│   └── ResultsTab.tsx               # "계산 결과" 탭 레이아웃 및 결과/추천 상품 영역
│
├── hooks/
│   ├── useSavingsProducts.ts        # API 호출 및 적금 상품 목록/로딩/에러 상태 관리
│   └── useSavingsCalculator.ts      # 입력/필터/선택/계산/추천 도메인 상태 및 핸들러
│
├── api/
│   └── savings.ts                   # /api/savings-products 호출 모듈 (tosslib http 사용)
│
├── types/
│   └── savings.ts                   # SavingsProduct 등 도메인 타입 정의
│
├── utils/
│   ├── format.ts                    # 금액/문구 포맷팅 유틸 (콤마, 요약 문자열 등)
│   └── savingsCalculator.ts         # 적금 계산 및 추천 상품 계산 유틸 함수 모음
│
└── vite-env.d.ts                    # Vite/TypeScript 환경 타입 선언
```

- `SavingsCalculatorPage`를 `SavingsCalculatorHeader`, `ProductsTab`, `ResultsTab` 3개의 컴포넌트로 분리했습니다.
- 입력 값/필터링/선택/계산/추천 등 도메인 상태 관리는 `useSavingsCalculator` 훅에,
  상품 목록 조회와 로딩/에러 상태 관리는 `useSavingsProducts` 훅에 분리했습니다.
- 적금 계산 및 추천 상품 계산 로직은 `utils/savingsCalculator.ts` 유틸로 분리했습니다.
