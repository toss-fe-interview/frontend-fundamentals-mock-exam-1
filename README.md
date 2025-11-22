# 💰 적금 계산기

목표 금액에 맞는 최적의 적금 상품을 찾아보세요. 월 납입액과 저축 기간을 입력하면 예상 수령액과 이자를 자동으로 계산해드립니다.

<br/>

## 📋 목차

- [주요 기능](#-주요-기능)
- [기술 스택](#-기술-스택)
- [프로젝트 구조](#-프로젝트-구조)
- [기술적 의사결정](#-기술적-의사결정)
- [실행 방법](#-실행-방법)
- [테스트 시나리오](#-테스트-시나리오)

<br/>

## ✨ 주요 기능

### 1. 적금 계산

- 월 납입액과 저축 기간을 입력하면 예상 수령액 자동 계산
- 목표 금액 입력 시 부족/초과 금액 표시
- 권장 월 납입액 자동 계산 (1,000원 단위 반올림)

### 2. 적금 상품 조회

- 입력한 조건에 맞는 적금 상품 필터링
- 금리순 정렬 및 상품 비교
- 상품별 상세 정보 제공 (금리, 납입 범위, 가능 기간)

### 3. 계산 결과

- 선택한 상품의 예상 수령액 및 이자 계산
- 목표 금액 대비 차액 표시
- Top 2 추천 상품 제안 (금리 기준)

<br/>

## 🛠️ 기술 스택

### Core

- **React 18** - UI 라이브러리
- **TypeScript** - 타입 안정성
- **Vite 6** - 빌드 도구 (빠른 개발 환경)

### State Management & Data Fetching

- **@tanstack/react-query v5** - 서버 상태 관리
- **React Suspense** - 선언적 로딩 처리
- **react-error-boundary** - 선언적 에러 처리

### Styling

- **Emotion** - CSS-in-JS
- **tosslib** - UI 컴포넌트 라이브러리

### Routing

- **React Router DOM v7** - 클라이언트 라우팅

### Development

- **ESLint** - 코드 품질 관리
- **Prettier** - 코드 포맷팅

<br/>

## 🏗️ 프로젝트 구조

```
src/
├── App.tsx                    # 앱 루트
├── main.tsx                   # 엔트리 포인트
├── pages/
│   ├── Routes.tsx            # 라우팅 및 전역 에러/로딩 처리
│   └── SavingsCalculatorPage.tsx  # 메인 페이지
└── domains/
    └── savings/              # 적금 도메인
        ├── types/            # 타입 정의
        │   └── index.ts
        ├── constants/        # 상수 정의
        │   └── index.ts
        ├── utils/            # 유틸리티 함수
        │   ├── calculators.ts  # 계산 로직
        │   ├── formatters.ts   # 포맷팅 로직
        │   └── filters.ts      # 필터링 로직
        ├── hooks/            # 커스텀 훅
        │   └── useSavingsProducts.ts
        └── components/       # UI 컴포넌트
            ├── InputSection.tsx
            ├── ProductList.tsx
            ├── CalculationResult.tsx
            ├── LoadingState.tsx
            └── ErrorState.tsx
```

### 설계 원칙

**도메인 중심 구조 (Domain-Driven Design)**

- 기능별로 폴더를 나누는 대신 도메인(`savings`)을 중심으로 구성
- 관련 코드가 한 곳에 모여 응집도(Cohesion)가 높음
- 새로운 도메인 추가 시 독립적으로 확장 가능

**관심사 분리 (Separation of Concerns)**

- `types`: 타입 정의만 담당
- `constants`: 상수 정의만 담당
- `utils`: 순수 함수 기반 유틸리티
- `hooks`: 리액트 라이프사이클 관련 로직
- `components`: UI 렌더링만 담당

<br/>

## 🎯 기술적 의사결정

### 1. React Query + Suspense + Error Boundary

**기존 방식 (if/else 기반)**
```typescript
const [data, setData] = useState(null);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

if (loading) return <LoadingState />;
if (error) return <ErrorState />;
return <Content data={data} />;
```

**현재 방식 (선언적 처리)**
```typescript
// Routes.tsx
<ErrorBoundary FallbackComponent={ErrorState}>
  <Suspense fallback={<LoadingState />}>
    <SavingsCalculatorPage />
  </Suspense>
</ErrorBoundary>

// useSavingsProducts.ts
const { data: products } = useSuspenseQuery({
  queryKey: ['savings-products'],
  queryFn: () => http.get<SavingsProduct[]>('/api/savings-products'),
});
```

**선택 이유**
- 로딩/에러 상태 관리를 컴포넌트에서 분리
- 비즈니스 로직에 집중 가능
- 코드 가독성 향상 (SavingsCalculatorPage에 if/else 없음)
- React Query의 캐싱, 리페칭 등의 기능 활용

### 2. 도메인별 폴더 구조

**선택 이유**
- 기능별 폴더(`/components`, `/hooks`, `/utils`)보다 도메인별 폴더가 응집도가 높음
- 적금 관련 모든 코드가 `domains/savings/`에 위치
- 새로운 도메인(예: 예금, 대출) 추가 시 독립적으로 확장 가능
- 파일 찾기 용이 (도메인만 알면 바로 접근)

### 3. 순수 함수 기반 유틸리티

```typescript
// utils/calculators.ts
export function calculateExpectedAmount(
  monthlyAmount: number,
  termInMonths: number,
  annualRate: number
): number {
  return Math.floor(monthlyAmount * termInMonths * (1 + (annualRate / 100) * 0.5));
}
```

**선택 이유**
- 테스트 가능 (입력 → 출력이 명확)
- 재사용 가능 (어디서든 import하여 사용)
- 예측 가능 (side effect 없음)
- 디버깅 용이


<br/>

## 🚀 실행 방법

### 요구사항

- Node.js 22

### 설치 및 실행

```bash
# 의존성 설치
yarn install

# 개발 서버 실행
yarn dev
```

개발 서버가 실행되면 `http://localhost:5173`에서 확인할 수 있습니다.

<br/>



## 🧪 테스트 시나리오

### 기본 기능 테스트

1. **적금 상품 목록 조회**
   - 페이지 로드 시 모든 상품 표시 (12개월 기준)
   - 월 납입액 입력 시 조건에 맞는 상품만 필터링

2. **계산 기능**
   - 월 납입액: 50,000원, 저축 기간: 12개월 입력
   - 상품 선택 시 예상 수령액 자동 계산
   - 목표 금액 입력 시 부족/초과 금액 표시

3. **추천 상품**
   - 계산 결과 탭에서 Top 2 추천 상품 표시
   - 금리 높은 순으로 정렬

### 에지 케이스

- 월 납입액 0원 또는 미입력 시: 저축 기간만으로 필터링
- 조건에 맞는 상품 없음: 빈 목록 표시
- 상품 미선택 시: "상품을 선택해주세요" 메시지
- API 에러 시: ErrorState 컴포넌트 표시

<br/>

---

**개발자**: Frontend Developer  
**개발 기간**: 2025.11  
**목적**: 프론트엔드 과제 테스트
