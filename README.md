# Frontend Fundamentals 모의고사
이 프로젝트는 토스 Frontend Fundamentals 모의고사 1회 과제로,
“서비스의 유지보수성과 확장성을 고려한 설계”를 최우선 목표로 구현되었습니다.

UI/비즈니스 로직/상태 로직을 분리하고,
입력 → 필터 → 선택 → 계산 결과로 이어지는
**단방향 데이터 흐름(one-way data flow)**에 집중하여 구조화했습니다.

### 📂 폴더 구조
```
src/features/savings-calculator/
  api/                 # API 호출 (react-query 기반)
  components/          # UI 컴포넌트 (입력/상품 목록/탭/결과 패널 등)
  domain/              # 순수 비즈니스 로직 (계산/필터링/추천)
  hooks/               # 데이터 fetching 훅(useQuery)
  types.ts             # 관련 타입 정의
  SavingsCalculatorPage.tsx  # 컨테이너: 상태/도메인/컴포넌트 조립
```

### 구조 선택 이유
- 페이지는 컨테이너 역할만 수행하도록 단순화
- 도메인 레이어는 순수 함수로 구성하여 테스트 가능하게 설계
- UI는 Stateless Component 형태로 구성
- 확장 시(feature 증가, 탭 증가 등) 영향이 최소화되도록 컴포넌트 기반으로 계층 분리
- tanstack-query 기반 데이터 관리로 서버 상태와 클라이언트 입력 상태를 구분

### 실행 방법
```sh
yarn install
yarn dev
```

### 사용한 라이브러리
| 라이브러리                    | 용도                                         |
| ------------------------ | ------------------------------------------ |
| **tanstack/react-query** | 서버 상태 관리, API 연동                           |
| **react-error-boundary** | 페이지 단위 에러 보호 레이어                           |
| **vitest**               | 도메인 유틸 함수 단위 테스트                           |
| **tosslib**              | TextField / SelectBottomSheet 등 UI 컴포넌트 사용 |


**프레임워크·기반 환경:**
- Vite
- browserslist 기반 modern browser (Chrome 최신 버전 기준)


### 요구사항 정리
1) 적금 상품 목록 API 연동
```sh
GET /api/savings-products
```
- 로딩/에러/빈 상태 대응
- 금액은 1,000 단위 콤마 포맷팅

2) 사용자 입력 기능
- 목표 금액
- 월 납입액
- 저축 기간 (SelectBottomSheet)
- 모든 입력 상태는 컨테이너에서 관리
- 입력 유효성 → 필터링 로직 반영

3) 필터링
- 월 납입액이 min/max 범위 내인지
- 기간이 상품의 availableTerms와 일치하는지
- 모든 조건이 유효할 때만 필터 활성화
- 부분 입력 시 전체 상품 노출

4) 단일 선택 기능
- 상품 하나만 선택 가능
- toggle 방식
- 필터 변경 시 선택한 상품이 조건에서 벗어나면 자동 해제 + 안내

5) 계산 결과 탭
- 예상 수익 금액
- 목표 대비 차액
- 목표 달성 추천 월 납입액
- 추천 상품: 필터된 목록 중 연 이자율 상위 2개
- 탭 이동 간 선택 상태 공유

6) 탭 구성
- SavingsCalculatorTabs 컴포넌트로 분리
- tabItems 배열 기반 → 탭 n개 확장 가능 구조

7) ErrorBoundary
- 페이지 전체 보호
- 사용자에게 재시도 안내 제공

### 추가적으로 구현한 UX/UI 개선 기능
✔ FilterStatusBanner
- 사용자가 현재 어떤 상태인지 직관적으로 이해할 수 있도록 상단에 안내 배너 제공
- 선택 해제 안내
- 부분 입력 안내
- 유효하지 않은 입력 안내
- 전체 노출 안내

✔ 입력 UX 통일
- 저축 기간 기본값 12개월 고정
- placeholder, error message를 통해 입력 흐름 명확히

✔ 선택 기억 정책
- 필터 변경 시 조건에 맞지 않는 선택은 자동 해제
- 왜 해제되었는지 명확히 전달 (UX 목적)