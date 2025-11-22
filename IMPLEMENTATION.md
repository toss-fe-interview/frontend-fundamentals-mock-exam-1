# 적금 계산기 구현 체크리스트

## 작업 목록

- [x] **적금 상품 목록 연동하기**
  - [x] HTTP client 구현 확인
  - [x] 적금 상품 목록 API 상품 목록 가져오기 `GET /api/savings-products`
  - [x] 원단위 표시할 때 콤마(,) 출력

- [ ] **저축 목표 입력 기능 만들기**
  - [ ] 목표 금액, 월 납입액, 저축 기간을 사용자가 입력할 수 있는 기능 구현
    - 월납입액 조건: `product.minMonthlyAmount` 보다 크고 `product.maxMonthlyAmount` 보다 작아야 함
    - 저축 기간 조건: `product.availableTerms` (저축 기간)과 동일
  - [ ] 입력 조건에 맞게 하단 적금 상품 목록에 보이는 상품 목록(`ProductList`) 필터링

- [ ] **적금 상품 목록에서 선택 기능 만들기**
  - [ ] 적금 상품 목록에서 적금 상품을 선택하면 오른쪽에 선택 아이콘 표시
  - [ ] 적금은 하나만 선택
  - [ ] 선택한 적금 상품의 정보는 이후 구현 중 "계산 결과" 탭에서 사용

- [ ] **계산 결과 탭 만들기**
  - [ ] 계산 결과 구현
    - [ ] 계산 결과 탭 클릭시 `CalculationResult` 가 보이게 `SavingsCalculatorPage` 를 수정
    - [ ] 적금 상품 목록에서 사용자가 선택한 적금 상품에 대해 아래 공식에 맞게 금액을 계산
      - 예상 수익 금액 공식: `최종 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)`
      - 목표 금액과의 차이 공식: `목표 금액과의 차이 = 목표 금액 - 예상 수익 금액`
      - 추천 월 납입 금액 공식: `월 납입액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))` , 1,000원 단위로 반올림
    - [ ] 사용자가 적금 상품을 선택하지 않았다면 "상품을 선택해주세요"를 출력
  - [ ] 추천 상품 목록
    - [ ] 사용자 입력 조건에 맞는 적금 상품 중 연 이자율이 가장 높은 2개의 상품을 출력
    - [ ] 사용자가 선택한 상품이 있다면 적금 상품 목록과 마찬가지로 선택 아이콘을 표기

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
