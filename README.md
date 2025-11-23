# Frontend Fundamentals 모의고사

### 구현 요구사항
> - [x] 1. 적금 상품 목록 연동하기
- tosslib을 활용한 api 연동 구현
- QueryClientProvider 설정 추가
- React Query를 활용한 캐싱 구현
- 서버에서 savings-products get api 불러와서 UI 출력
- 원단위 표시에 콤마 추가

<br>

> - [x] 2. 저축 목표 입력 기능 만들기
- 목표 금액, 월 납입액, 저축 기간 입력 기능 추가
- 입력한 조건에 맞춘 적금 상품 목록 필터링 로직 추가
  - `product.minMonthlyAmount` < 월 납입액 < `product.maxMonthlyAmount`
  - 저축 기간 = `product.availableTerms`

💭 그런데 월 납입액 * 저축 기간 = 목표 금액인 거 같은데, 
목표 금액도 유저가 입력할 수 있도록 뚫어놓는 이유는 무엇일까?

<br>

> - [x] 3. 적금 상품 목록에서 선택 기능 만들기
- 적픔 상품 선택 시 오른쪽에 선택 아이콘 표시
- 표시된 상품 선택 시 오른쪽에 선택 아이콘 미표시
- 한 번에 한 상품만 선택되도록 함
- 선택한 적금 상품 정보 상태 담기

<br>

> - [x] 4. 계산 결과 탭 만들기
- CalculationResult 컴포넌트 분리
- 예상 수익 금액 로직 추가: 최종 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
- 목표 금액과의 차이: 목표 금액과의 차이 = 목표 금액 - 예상 수익 금액
- 추천 월 납입 금액: 월 납입액 = 목표 금액 % (저축기간 * (1 + 연이자율 * 0.5)) 
  - 1,000원 단위로 반올림
- 💭 만약 목표 금액과의 차이가 마이너스인데, 저축 기간으로 나누어 떨어지지 않는 경우에는 추천 월 납입 금액을 어떻게 표기하는 게 좋을지?
- 사용자가 적금 상품을 선택하지 않은 경우 "상품을 선택해주세요" 출력
- 추천 상품 목록 구현
  - 사용자가 입력한 조건에 맞는 적금 상품 중 연 이자율이 가장 높은 2개의 상품을 출력
  - 사용자가 선택한 상품이 있다면 마찬가지로 목록 내 선택 아이콘 표기 노출

<br>
<br>

## 추가 개선사항
1. 필터링 된 적금 상품 내 선택된 상품 미노출 시 계산 결과 초기화 로직 추가
- 선택된 상품이 필터링 이후 목록에서 사라지면 추천 결과의 기준이 사라지므로, 선택된 상품이 유효하지 않을 때 계산 결과를 초기화하는 처리를 추가했습니다.

```tsx
 useEffect(() => {
    if (selectedProduct) {
      const isStillAvailable = filteredProducts.some(
        (product) => product.id === selectedProduct.id
      )
      
      if (!isStillAvailable) {
        setSelectedProduct(null)
      }
    }
  }, [filteredProducts, selectedProduct])
  ```