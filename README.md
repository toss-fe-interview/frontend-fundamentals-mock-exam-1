# 적금 계산기

목표 금액을 달성하기 위한 월 납입액을 계산하고, 최적의 적금 상품을 추천받을 수 있는 적금 계산기예요.

## 시작하기

### 사전 요구사항

- Node.js 22
- Yarn 4.6.0

### 설치 및 실행

```bash
# 의존성 설치
yarn install

# 개발 서버 실행
yarn dev
```

개발 서버는 `http://localhost:5173`에서 실행돼요.

## 기술 스택

- **React 18** + **TypeScript**
- **Vite 6** (SWC)
- **Emotion** (CSS-in-JS)
- **React Query** (데이터 페칭)
- **tosslib** (UI 컴포넌트 라이브러리)

## 프로젝트 구조

Feature-based 구조로 설계했어요. 함께 수정되는 파일들을 같은 디렉토리에 배치하여 응집성을 높였어요.

```
src/features/savings/
├── SavingsCalculatorPage.tsx          # 메인 페이지 컴포넌트
├── SavingsCalculatorPage.styles.ts    # 페이지 스타일
│
├── api/
│   └── savingsApi.ts                 # API 호출 함수
│
├── components/                         # UI 컴포넌트
│   ├── SavingsForm.tsx                # 입력 폼
│   ├── SavingsTab.tsx                 # 탭 컴포넌트
│   ├── ProductList.tsx                 # 상품 목록
│   ├── ProductRow.tsx                  # 상품 행
│   ├── CalculationResult.tsx          # 계산 결과
│   └── CalculationResultRow.tsx       # 계산 결과 행
│
├── contexts/
│   └── SavingsContext.tsx             # Context API
│
├── hooks/                              # Custom Hooks
│   ├── useSavingsProducts.ts          # 상품 목록 조회
│   ├── useSavingsForm.ts               # 폼 상태 관리
│   ├── useFilteredProducts.ts          # 필터링 로직
│   ├── useSavingsCalculations.ts       # 계산 로직
│   └── useSavingsCalculator.ts         # 통합 상태 관리
│
├── types/
│   └── savings.ts                     # 타입 정의
│
└── utils/                              # 유틸리티 함수
    ├── calculator.ts                   # 계산 함수
    ├── filter.ts                        # 필터링 함수
    ├── formatter.ts                     # 포맷팅 함수
    └── constants.ts                     # 상수 정의
```

## 주요 기능

### 1. 적금 상품 목록 조회

React Query의 Suspense를 사용하여 상품 목록을 조회해요. 로딩 상태는 Suspense fallback으로 처리해요.

```typescript
// hooks/useSavingsProducts.ts
export function useSavingsProducts() {
  const { data: products } = useSuspenseQuery<SavingsProduct[]>({
    queryKey: ['savings-products'],
    queryFn: fetchSavingsProducts,
  });
  return { products };
}
```

### 2. 입력 폼 관리

`useSavingsForm` Hook으로 폼 상태를 통합 관리해요. 목표 금액, 월 납입액, 저축 기간을 입력받아요.

- 숫자만 입력 가능하도록 자동 필터링
- 타입 가드를 통한 안전한 값 검증
- 접근성 개선: `aria-describedby`, `aria-required` 속성 추가

### 3. 상품 필터링

월 납입액과 저축 기간에 맞는 상품만 필터링해요.

```typescript
// utils/filter.ts
export function filterProducts(
  products: SavingsProduct[],
  monthlyAmount: number,
  period: SavingsPeriod
): SavingsProduct[] {
  if (monthlyAmount === 0) {
    return products.filter(product => product.availableTerms === period);
  }
  return products.filter(
    product =>
      product.minMonthlyAmount <= monthlyAmount &&
      monthlyAmount <= product.maxMonthlyAmount &&
      product.availableTerms === period
  );
}
```

### 4. 상품 선택

Context API를 사용하여 선택된 상품을 전역으로 관리해요. Props drilling을 피하고 깔끔한 구조를 유지해요.

### 5. 계산 결과

선택한 상품에 대해 다음을 계산해요:

- **예상 수익 금액**: `월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)`
- **목표 금액과의 차이**: `목표 금액 - 예상 수익 금액`
- **추천 월 납입 금액**: 목표 금액을 달성하기 위한 월 납입액 (1,000원 단위 반올림)

### 6. 추천 상품

조건에 맞는 상품 중 연 이자율이 가장 높은 상품 2개를 추천해요.

## 코드 품질 원칙

이 프로젝트는 [Frontend Fundamentals](https://frontend-fundamentals.com/code-quality/)의 원칙을 따르고 있어요.

### 가독성 (Readability)

- 책임별로 컴포넌트와 Hook 분리
- 매직 넘버를 상수로 추출 (`SAVINGS_CONSTANTS`)
- 명확한 변수명과 함수명 사용
- 위에서 아래로 읽기 쉬운 코드 구조

### 예측 가능성 (Predictability)

- 모든 함수에 명시적 타입 정의
- 타입 가드를 통한 안전한 타입 체크
- 빈 핸들러 제거
- `useMemo`, `useCallback`으로 성능 최적화 명시

### 응집성 (Cohesion)

- 함께 수정되는 파일을 같은 디렉토리에 배치
- 폼 관련 상태와 로직을 `useSavingsForm`에 모음
- 스타일을 `SavingsCalculatorPage.styles.ts`에 모음
- 인라인 스타일을 상수로 추출

### 결합도 (Coupling)

- 각 컴포넌트와 Hook이 단일 책임을 가짐
- Context API로 Props drilling 제거
- Custom Hook으로 재사용 가능한 로직 분리

## 접근성 (A11y)

[A11y Fundamentals](https://frontend-fundamentals.com/a11y/) 원칙을 준수하여 접근성을 개선했어요.

### 주요 개선 사항

- **시맨틱 HTML**: `<form>`, `<section>`, `<ul>` 등 적절한 태그 사용
- **ARIA 속성**: `aria-label`, `aria-describedby`, `aria-required` 등 추가
- **키보드 네비게이션**: 모든 인터랙티브 요소에 키보드 접근 가능
- **스크린 리더 지원**: 스크린 리더 전용 텍스트 및 `aria-live` 속성 추가
- **탭 인터랙션**: `role="tablist"`, `role="tab"`, `role="tabpanel"`로 탭 구조 명확화

## 주요 컴포넌트

### SavingsCalculatorPage

메인 페이지 컴포넌트예요. Suspense를 사용하여 로딩 상태를 처리하고, `useSavingsCalculator` Hook으로 상태를 통합 관리해요.

### SavingsForm

목표 금액, 월 납입액, 저축 기간을 입력받는 폼 컴포넌트예요. 숫자만 입력 가능하도록 자동 필터링하고, 타입 가드로 안전하게 값을 검증해요.

### ProductList

필터링된 상품 목록을 표시해요. 빈 상태일 때는 적절한 메시지를 표시하고, `aria-live`로 상태 변경을 스크린 리더에 알려요.

### CalculationResult

선택한 상품에 대한 계산 결과를 표시해요. `useSavingsCalculations` Hook으로 계산 로직을 분리하여 재사용성을 높였어요.

## 주요 Hook

### useSavingsCalculator

적금 계산기의 모든 상태를 통합 관리하는 Hook이에요. 폼 상태, 상품 목록, 필터링, 탭 상태를 한 곳에서 관리해요.

### useSavingsCalculations

계산 결과를 반환하는 Hook이에요. `useMemo`를 사용하여 불필요한 재계산을 방지해요.

### useFilteredProducts

월 납입액과 저축 기간에 맞는 상품만 필터링하는 Hook이에요.

## 설계 결정

### Feature-based 구조 선택

함께 수정되는 파일들을 같은 디렉토리에 배치하여 응집성을 높였어요. 적금 기능과 관련된 모든 파일이 `features/savings`에 모여있어 유지보수가 쉬워요.

### Context API 사용

선택된 상품을 전역으로 관리하기 위해 Context API를 사용했어요. Props drilling을 피하고 깔끔한 구조를 유지할 수 있어요.

### React Query Suspense

로딩 상태를 Suspense로 처리하여 코드를 간결하게 만들었어요. 에러 바운더리와 함께 사용하면 더욱 견고한 에러 처리가 가능해요.

### 타입 분리 전략

- **도메인 타입** (`types/savings.ts`): 여러 곳에서 사용되는 타입
- **구현 타입** (각 파일 내부): 특정 컴포넌트/Hook에서만 사용되는 타입

이렇게 분리하면 함께 수정되는 타입이 같은 파일에 있어 응집성이 높아져요.

## 개발

### 개발 서버 실행

```bash
yarn dev
```

### 코드 린트

```bash
npx eslint src --ext .ts,.tsx
```

### 코드 포맷팅

```bash
npx prettier --write "src/**/*.{ts,tsx}"
```

## 참고 자료

- [Frontend Fundamentals - 코드 품질](https://frontend-fundamentals.com/code-quality/)
- [A11y Fundamentals](https://frontend-fundamentals.com/a11y/)
- [React 공식 문서](https://react.dev/)
- [TypeScript 공식 문서](https://www.typescriptlang.org/)

---

**기억하세요**: 코드는 한 번 작성되지만 수백 번 읽혀요. 읽기 쉬운 코드를 작성하는 것이 가장 중요해요.
