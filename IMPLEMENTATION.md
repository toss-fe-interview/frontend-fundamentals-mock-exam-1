# 적금 계산기 구현 체크리스트

## 프로젝트 메타 정보

**AI 모델:** Claude Sonnet 4.5 (claude-sonnet-4-5-20250929)
**토큰 사용량:** 160.1k / 200.0k (80%)

---

## 작업 목록

- [x] **적금 상품 목록 연동하기**
  - [x] HTTP client 구현 확인
  - [x] 적금 상품 목록 API 상품 목록 가져오기 `GET /api/savings-products`
  - [x] 원단위 표시할 때 콤마(,) 출력

- [x] **저축 목표 입력 기능 만들기**
  - [x] 목표 금액, 월 납입액, 저축 기간을 사용자가 입력할 수 있는 기능 구현
    - 월납입액 조건: `product.minMonthlyAmount` 보다 크고 `product.maxMonthlyAmount` 보다 작아야 함
    - 저축 기간 조건: `product.availableTerms` (저축 기간)과 동일
  - [x] 입력 조건에 맞게 하단 적금 상품 목록에 보이는 상품 목록(`ProductList`) 필터링

- [x] **적금 상품 목록에서 선택 기능 만들기**
  - [x] 적금 상품 목록에서 적금 상품을 선택하면 오른쪽에 선택 아이콘 표시
  - [x] 적금은 하나만 선택
  - [x] 선택한 적금 상품의 정보는 이후 구현 중 "계산 결과" 탭에서 사용

- [x] **계산 결과 탭 만들기**
  - [x] 계산 결과 구현
    - [x] 계산 결과 탭 클릭시 `CalculationResult` 가 보이게 `SavingsCalculatorPage` 를 수정
    - [x] 적금 상품 목록에서 사용자가 선택한 적금 상품에 대해 아래 공식에 맞게 금액을 계산
      - 예상 수익 금액 공식: `최종 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)`
      - 목표 금액과의 차이 공식: `목표 금액과의 차이 = 목표 금액 - 예상 수익 금액`
      - 추천 월 납입 금액 공식: `월 납입액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))` , 1,000원 단위로 반올림
    - [x] 사용자가 적금 상품을 선택하지 않았다면 "상품을 선택해주세요"를 출력
  - [x] 추천 상품 목록
    - [x] 사용자 입력 조건에 맞는 적금 상품 중 연 이자율이 가장 높은 2개의 상품을 출력
    - [x] 사용자가 선택한 상품이 있다면 적금 상품 목록과 마찬가지로 선택 아이콘을 표기

---

## 구현 상세

### ✅ 1. 적금 상품 목록 연동하기

**구현 내용:**

- FSD(Feature-Sliced Design) 아키텍처 적용
- Tanstack Query를 활용한 서버 상태 관리
- Suspense를 통한 선언적 로딩 처리

**파일 구조:**

```
src/
├── entities/
│   └── savings/
│       ├── model/
│       │   └── types.ts              # SavingsProduct 타입 정의
│       ├── api/
│       │   ├── savingsApi.ts         # API 호출 함수
│       │   └── queries.ts            # React Query 훅
│       └── ui/
│           └── ProductList.tsx       # 상품 목록 UI 컴포넌트
├── shared/
│   └── lib/
│       └── formatters.ts             # 숫자 포맷팅 유틸리티
└── pages/
    └── SavingsCalculatorPage.tsx    # 메인 페이지
```

**주요 설계 결정:**

1. **Tanstack Query 도입**
   - 이유: 서버 상태 관리, 캐싱, 자동 리프레시 등 확장성 확보
   - `useSuspenseQuery` 사용으로 로딩 상태를 Suspense에 위임
   - 쿼리 키 계층 구조: `['savings', 'savings-products']`

2. **FSD 아키텍처**
   - `entities/savings`: 적금 도메인 데이터와 비즈니스 로직
   - `shared/lib`: 범용 유틸리티 함수
   - `pages`: UI 조합 레이어
   - 관심사 분리로 유지보수성 향상

3. **타입 안정성**
   - `SavingsProduct` 인터페이스로 API 응답 구조 명확화
   - JSDoc 주석으로 각 필드 의미 문서화

4. **숫자 포맷팅**
   - `toLocaleString('ko-KR')` 사용
   - 브라우저 내장 API로 안정성 확보
   - 국제화(i18n) 지원 가능

**커밋 전략:**

- Commit 1: FSD 구조 및 타입 시스템
- Commit 2: Tanstack Query 설정 및 API 레이어
- Commit 3: UI 컴포넌트 구현 및 페이지 연동

---

### ✅ 2. 저축 목표 입력 기능 만들기

**구현 내용:**

- 폼 상태 관리 및 자동 포맷팅
- 클라이언트 사이드 필터링 로직
- useMemo를 통한 성능 최적화

**파일 구조:**

```
src/
├── features/
│   └── savings/
│       ├── model/
│       │   ├── useSavingsForm.ts         # 폼 상태 관리 훅
│       │   └── useFilteredProducts.ts    # 필터링된 상품 제공 훅
│       └── lib/
│           └── filterProducts.ts         # 순수 필터링 로직
├── entities/
│   └── savings/
│       └── ui/
│           └── ProductList.tsx           # Props 기반으로 변경
└── pages/
    └── SavingsCalculatorPage.tsx        # 폼 & 필터링 연동
```

**주요 설계 결정:**

1. **라이브러리 선택: react-hook-form & zod 불사용**
   - 이유:
     - 폼이 단순함 (3개 필드)
     - 제출(submit) 액션 없음 (실시간 필터링만)
     - 복잡한 유효성 검증 불필요
     - 직접 구현이 더 명확하고 가벼움
   - useState + useCallback으로 충분히 관리 가능

2. **클라이언트 사이드 필터링**
   - 장점:
     - 서버에서 이미 전체 상품(20개) 조회
     - 네트워크 요청 없이 즉각적인 반응성
     - Tanstack Query 캐시 활용
   - 구현:
     - `filterProductsByConditions`: 순수 함수로 구현
     - `useFilteredProducts`: useMemo로 최적화
     - 조건: 월납입액 범위 + 저축 기간 일치

3. **입력값 포맷팅 전략**
   - 입력값: string으로 관리 (UX: 타이핑 중)
   - 저장: 자동으로 천단위 콤마 추가
   - 계산/필터링: parseCurrency로 number 변환
   - 숫자가 아닌 문자 자동 제거

4. **관심사 분리**
   - **model (훅)**: 상태 관리, 비즈니스 로직
   - **lib (순수 함수)**: 필터링, 계산 로직
   - **ui (컴포넌트)**: Props만 받아 렌더링
   - 단방향 데이터 흐름: 입력 → 상태 → 필터링 → 렌더링

5. **성능 최적화**
   - `useCallback`: 핸들러 함수 메모이제이션
   - `useMemo`: 필터링 결과 캐싱
   - debounce 미사용: 필터링이 가벼워서 불필요

**커밋 전략:**

- Commit 1: 폼 상태 관리 구현
- Commit 2: 필터링 로직 구현
- Commit 3: UI 연동 및 ProductList Props 변경

---

### ✅ 3. 적금 상품 목록에서 선택 기능 만들기

**구현 내용:**

- 단일 선택(Single Selection) 기능 구현
- 토글 방식 선택/해제 지원
- 선택 상태 시각적 피드백 제공

**파일 구조:**

```
src/
├── entities/
│   └── savings/
│       └── ui/
│           └── ProductList.tsx           # Props에 선택 상태/핸들러 추가
└── pages/
    └── SavingsCalculatorPage.tsx        # 선택 상태 관리
```

**주요 설계 결정:**

1. **상태 관리 위치**
   - 선택 상태를 페이지 레벨에서 관리
   - 이유: "계산 결과" 탭에서 선택한 상품 정보 필요
   - `selectedProductId: string | null` - null은 미선택 상태

2. **토글 선택 로직**
   - 같은 상품 클릭 시 선택 해제
   - 구현: `setSelectedProductId(prev => prev === productId ? null : productId)`
   - 다른 상품 선택 시 자동으로 이전 선택 해제 (단일 선택)

3. **Props 기반 컴포넌트 패턴 유지**
   - ProductList는 여전히 Presentational Component
   - 선택 상태와 핸들러를 Props로 주입
   - 관심사 분리: UI는 렌더링만, 상태는 부모가 관리

4. **시각적 피드백**
   - tosslib의 `Assets.Icon` 사용
   - `icon-check-circle-green` 아이콘으로 선택 표시
   - ListRow의 `right` prop 활용

5. **단일 커밋 전략**
   - 기능이 단순하고 응집도가 높음
   - 페이지 상태 + Props 확장 + UI 업데이트를 한 번에 커밋
   - 원자적(Atomic) 변경으로 이력 관리 명확

**커밋 전략:**

- Commit 1: 적금 상품 선택 기능 구현

---

### ✅ 4. 계산 결과 탭 만들기

**구현 내용:**

- 탭 전환 기능 구현
- 적금 계산 로직 구현 (순수 함수)
- 추천 상품 목록 기능
- 계산 결과 UI 컴포넌트

**파일 구조:**

```
src/
├── features/
│   └── savings/
│       └── lib/
│           ├── calculations.ts           # 계산 로직 (순수 함수)
│           └── getTopProducts.ts         # 추천 상품 로직
├── entities/
│   └── savings/
│       └── ui/
│           └── CalculationResult.tsx     # 계산 결과 UI
└── pages/
    └── SavingsCalculatorPage.tsx         # 탭 전환 및 조건부 렌더링
```

**주요 설계 결정:**

1. **탭 전환 상태 관리**
   - `selectedTab: 'products' | 'results'` 상태 추가
   - Tab 컴포넌트 onChange 핸들러로 탭 전환
   - 조건부 렌더링으로 탭에 따라 다른 UI 표시

2. **계산 로직 분리 (순수 함수)**
   - `calculateExpectedAmount`: 예상 수익 금액
     - 공식: `월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)`
     - 연이자율은 백분율(3.2)을 소수(0.032)로 변환
   - `calculateDifference`: 목표 금액과의 차이
     - 공식: `목표 금액 - 예상 수익 금액`
   - `calculateRecommendedMonthly`: 추천 월 납입 금액
     - 공식: `목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))`
     - `Math.round(value / 1000) * 1000`로 1,000원 단위 반올림

3. **추천 상품 로직**
   - `getTopProductsByRate`: 연 이자율 기준 상위 N개 반환
   - 내림차순 정렬 후 slice로 개수 제한
   - 필터링된 상품 중에서 선택 (사용자 조건 반영)

4. **계산 결과 컴포넌트**
   - Props 기반 Presentational Component
   - 선택된 상품이 없어도 추천 상품 목록은 표시
   - 선택된 상품이 없으면: "상품을 선택해주세요" + 추천 상품
   - 선택된 상품이 있으면: 계산 결과 3가지 + 추천 상품
   - ProductList 컴포넌트 재사용

5. **선택된 상품 객체 찾기**
   - `useMemo`로 filteredProducts에서 selectedProductId로 검색
   - null 처리로 안전성 확보

6. **부호 표시 로직**
   - 목표 금액과의 차이를 부호로 표시
   - 차이 >= 0 (목표 부족): `-500,000원`
   - 차이 < 0 (목표 초과): `+100,000원`

**커밋 전략:**

- Commit 1: 계산 결과 탭 기능 구현
