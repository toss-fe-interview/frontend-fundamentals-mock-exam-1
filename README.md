# 토스 Frontend Fundamentals 모의고사 과제 적금 계산기

목표 금액과 저축 조건을 입력하면 최적의 적금 상품을 추천하고 예상 수익을 계산해주는 웹 애플리케이션입니다.

## 시작하기

```bash
yarn dev
```

---

## 프로젝트 구조

```
src/
├── pages/
│   └── SavingsCalculatorPage/
│       ├── SavingsCalculatorPage.tsx      # 메인 페이지
│       ├── components/
│       │   ├── CalculationResult.tsx      # 계산 결과 표시
│       │   ├── ProductList.tsx            # 상품 목록 표시
│       │   ├── PageStatus.tsx             # 로딩/에러 상태
│       │   ├── ResultListRow.tsx          # 계산 결과 항목 (ListRow 확장)
│       │   ├── EmptyListRow.tsx           # 빈 상태 메시지 (ListRow 확장)
│       │   ├── SectionDivider.tsx         # 섹션 구분선
│       │   └── index.ts                   # barrel export
│       ├── hooks/
│       │   ├── useSavingsProducts.ts      # 상품 목록 조회
│       │   └── index.ts                   # barrel export
│       ├── utils/
│       │   ├── calculations.ts            # 계산 로직 (순수 함수)
│       │   ├── productFilter.ts           # 상품 필터링/정렬
│       │   ├── productFormat.ts           # 상품 포맷팅
│       │   └── index.ts                   # barrel export
│       ├── types/
│       │   ├── savings.ts                 # 타입 정의
│       │   └── index.ts                   # barrel export
│       └── constants/
│           ├── config.ts                  # 애플리케이션 설정
│           ├── ui.ts                      # UI 관련 상수
│           └── index.ts                   # barrel export
├── components/
│   └── ui/
│       └── TabPanel.tsx                   # 재사용 가능한 탭 컴포넌트
├── hooks/
│   └── useAutoFocus.ts                    # 자동 포커스 훅
└── utils/
    └── format.ts                          # 포맷팅 유틸리티
```

---

## 주요 설계 결정

### 1. Uncontrolled TabPanel 컴포넌트

- **이유**: UI 상태를 굳이 상위에서 관리할 필요 없음
- **구현**: `TabPanel`을 Uncontrolled 컴포넌트로 만들어 내부에서 상태 관리
- **효과**: 불필요한 상태 제거, 코드 간결화

### 2. TextField 숫자 입력 어댑터

- **문제**: tosslib의 `TextField`는 `type="number"` 옵션이 없음
- **해결**: `handleNumberInput` 유틸 함수로 문자열에서 숫자만 추출
- **고민**: UI 컴포넌트 라이브러리 확장이 더 나은 방법일 수 있음

```typescript
// utils/format.ts
export function handleNumberInput(value: string, setter: (num: number) => void): void {
  const numbersOnly = value.replace(/[^\d]/g, '');
  const numValue = numbersOnly === '' ? 0 : Number(numbersOnly);
  setter(numValue);
}
```

### 3. SSOT 준수 및 매직 넘버 최소화

모든 상수를 계층별로 분리하여 중앙 집중화:

**계층 구조:**

```
config.ts (원본 데이터) → ui.ts (파생 데이터) → components/utils (사용)
```

**예시:**

```typescript
// constants/config.ts - 애플리케이션 설정
export const TERM_VALUES = [6, 12, 24] as const;
export const INTEREST_RATE_MULTIPLIER = 0.5;
export const RECOMMENDED_PRODUCTS_COUNT = 2;

// constants/ui.ts - UI 관련 상수 (config 기반 파생)
import { TERM_VALUES } from './config';
export const TERM_OPTIONS = TERM_VALUES.map(value => ({
  value,
  label: `${value}개월`,
}));
```

**장점:**

- 원본 데이터와 파생 데이터 명확히 구분
- 비즈니스 로직 변경 시 `config.ts`만 수정
- 중복 없는 단방향 의존성

### 4. 입력 필드는 컴포넌트로 묶지 않음

- **이유**: 확장성을 고려하여 명시적으로 유지
- 3개의 독립적인 입력 필드를 컴포넌트로 묶으면:
  - Props drilling 증가
  - 필드 간 UI 요소 추가 어려움
  - 조건부 렌더링 복잡도 증가
- **결론**: 현재 구조가 확장과 유지보수에 유리

### 5. 관심사 분리 및 순수 함수 기반 설계

**utils 폴더 구조:**

- `calculations.ts`: 금융 계산 로직 (순수 함수)
- `productFilter.ts`: 상품 필터링/정렬 로직
- `productFormat.ts`: 상품 포맷팅 로직

```typescript
// utils/calculations.ts - 순수 계산 로직만
export function calculateExpectedAmount(monthlyAmount: number, term: number, annualRate: number): number {
  return monthlyAmount * term * (1 + (annualRate / 100) * INTEREST_RATE_MULTIPLIER);
}

// utils/productFilter.ts - 데이터 처리 로직
function isMonthlyAmountInRange(monthlyAmount: number, minAmount: number, maxAmount: number): boolean {
  if (monthlyAmount === 0) return true;
  return monthlyAmount >= minAmount && monthlyAmount <= maxAmount;
}

export function filterProducts(products: SavingsProduct[], monthlyAmount: number, term: number): SavingsProduct[] {
  return products.filter(
    product =>
      isMonthlyAmountInRange(monthlyAmount, product.minMonthlyAmount, product.maxMonthlyAmount) &&
      isTermMatched(term, product.availableTerms)
  );
}

// utils/productFormat.ts - 포맷팅 로직
export function formatAnnualRate(rate: number): string {
  return `연 이자율: ${rate}%`;
}
```

**장점:**

- 파일명과 내용이 일치
- 조건 체크 로직도 순수 함수로 분리
- 테스트 범위 명확
- 확장 시 어느 파일을 수정할지 자명

### 6. 공통 패턴 추출 및 컴포넌트 확장

**재사용 가능한 컴포넌트:**

```typescript
// ResultListRow: 계산 결과 항목 표시 (ListRow 확장)
<ResultListRow label="예상 수익 금액" value={formatCurrency(amount)} />

// EmptyListRow: 빈 상태 메시지 표시 (ListRow 확장)
<EmptyListRow message="조건에 맞는 상품이 없습니다." />

// SectionDivider: 섹션 구분선 (Spacing + Border + Spacing)
<SectionDivider borderHeight={16} spacingSize={8} />
```

**포맷팅 유틸 추상화:**

```typescript
// utils/format.ts
export function formatCurrency(value: number, unit = '원'): string {
  return `${formatNumber(value)}${unit}`;
}

export function formatCurrencyWithSign(value: number, unit = '원'): string {
  return `${formatAmountWithSign(value)}${unit}`;
}
```

**장점:**

- 반복 패턴 제거 (DRY 원칙)
- 명확한 의도 표현
- 일관된 스타일 보장
- 확장 가능한 props 제공

---

## UX 개선 사항

- **자동 포커스**: 페이지 로드 완료 시 목표 금액 입력 필드에 자동 포커스
- **자동 콤마 포맷팅**: 금액 입력 시 천 단위 콤마 자동 추가
- **실시간 필터링**: 입력값 변경 시 즉시 상품 목록 업데이트
- **명확한 상태 피드백**: 로딩, 에러, 빈 상태에 대한 안내 메시지

---

## 아키텍처 특징

### Barrel Export 패턴

모든 폴더에 `index.ts`를 두어 일관된 import 경로 제공:

```typescript
// Before
import { CalculationResult } from './components/CalculationResult';
import { ProductList } from './components/ProductList';
import { filterProducts } from './utils/calculations';

// After
import { CalculationResult, ProductList } from './components';
import { filterProducts } from './utils';
```

### 계층별 상수 관리

- `config.ts`: 비즈니스 로직 설정 (원본 데이터)
- `ui.ts`: 사용자 인터페이스 텍스트 (파생 데이터)
- 단방향 의존성으로 SSOT 준수
