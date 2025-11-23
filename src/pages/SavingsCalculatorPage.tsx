import { useEffect, useRef, useState } from 'react';
import {
  Assets,
  Border,
  colors,
  ListHeader,
  ListRow,
  NavigationBar,
  SelectBottomSheet,
  Spacing,
  Tab,
  TextField,
  http,
  isHttpError,
} from 'tosslib';

type SavingsProduct = {
  annualRate: number;
  availableTerms: number;
  id: string;
  maxMonthlyAmount: number;
  minMonthlyAmount: number;
  name: string;
};

export function SavingsCalculatorPage() {
  useEffect(() => {
    getSavingsProducts();
  }, []);

  //  목표금액, 월 납입액, 저축기간, 선택한 상품, 필터링된 상품
  const [targetAmount, setTargetAmount] = useState<any>(null);
  const [monthlyAmount, setMonthlyAmount] = useState<any>(null);
  const [term, setTerm] = useState<any>(null);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [filteredProducts, setFilteredProducts] = useState<SavingsProduct[]>([]);

  const savingsProductsRef = useRef<SavingsProduct[]>([]);

  const [isActiveSelectIcon, setIsActiveSelectIcon] = useState(false);

  const [isSelectedTab, setIsSelectedTab] = useState<'products' | 'results'>('products');

  // 계산결과탭 상태모음
  const [expectedProfit, setExpectedProfit] = useState<any>(null);
  const [difference, setDifference] = useState<any>(null);
  const [recommendedMonthlyAmount, setRecommendedMonthlyAmount] = useState<any>(null);
  const [recommendedProducts, setRecommendedProducts] = useState<SavingsProduct[]>([]);

  const getSavingsProducts = async () => {
    try {
      const res = await http.get<SavingsProduct[]>('/api/savings-products');
      // console.log(res);
      savingsProductsRef.current = res.map(prod => {
        return {
          annualRate: prod.annualRate,
          availableTerms: prod.availableTerms,
          id: prod.id,
          maxMonthlyAmount: prod.maxMonthlyAmount,
          minMonthlyAmount: prod.minMonthlyAmount,
          name: prod.name,
        };
      });

      // console.log(savingsProductsRef.current);
      filterProducts();
    } catch (e) {
      if (isHttpError(e)) {
        console.log(e.message);
      }
    }
  };

  const formattedPriceUnit = (price: number | null | undefined): string => {
    if (price === null || price === undefined || isNaN(Number(price))) {
      return '0';
    }
    return Number(price).toLocaleString('ko-KR');
  };

  const filterProducts = () => {
    const hasFilter = (monthlyAmount !== null && monthlyAmount !== '') || term !== null;

    if (!hasFilter) {
      setFilteredProducts([]);
      return;
    }

    const filteredProducts = savingsProductsRef.current.filter(prod => {
      const monthlyAmountNum = Number(monthlyAmount);
      const termNum = Number(term);

      const matchesMonthlyAmount =
        monthlyAmount === null ||
        monthlyAmount === '' ||
        (prod.minMonthlyAmount <= monthlyAmountNum && prod.maxMonthlyAmount >= monthlyAmountNum);

      const matchesTerm = term === null || prod.availableTerms === termNum;

      return matchesMonthlyAmount && matchesTerm;
    });

    // 입력값이 범위를 벗어난 경우 안내, 무한루프 방지 (필터된 상품이 하나도 없고 입력이 있을 때만)
    // 알람창 절대 안뜸. 저장하면 그때뜸.... ㅠㅠ
    // if (monthlyAmount !== null && monthlyAmount !== '' && filteredProducts.length === 0) {
    //   alert('입력한 월 납입액이 최소 납입액 또는 최대 납입액을 벗어났습니다.');
    //   console.log('입력한 월 납입액이 최소 납입액 또는 최대 납입액을 벗어났습니다.');
    // }

    setFilteredProducts(filteredProducts);
  };

  // useEffect(() => {
  //   console.log('3개 상태변화', {
  //     목표금액: targetAmount,
  //     월납입액: monthlyAmount,
  //     저축기간: term,
  //   });
  // }, [targetAmount, monthlyAmount, term]);

  useEffect(() => {
    if (savingsProductsRef.current.length > 0) {
      const hasFilter = (monthlyAmount !== null && monthlyAmount !== '') || term !== null;

      if (!hasFilter) {
        setFilteredProducts([]);
        return;
      }

      const filtered = savingsProductsRef.current.filter(prod => {
        const monthlyAmountNum = Number(monthlyAmount);
        const termNum = Number(term);

        const matchesMonthlyAmount =
          monthlyAmount === null ||
          monthlyAmount === '' ||
          (prod.minMonthlyAmount <= monthlyAmountNum && prod.maxMonthlyAmount >= monthlyAmountNum);
        const matchesTerm = term === null || prod.availableTerms === termNum;

        return matchesMonthlyAmount && matchesTerm;
      });
      setFilteredProducts(filtered);
    }
  }, [monthlyAmount, term]);

  const handleSelectedProduct = (prod: SavingsProduct) => {
    setSelectedProduct(prod);
    setIsActiveSelectIcon(true);
    console.log(selectedProduct);
    console.log(prod);
  };

  const handleSelectedTab = () => {
    setIsSelectedTab(prev => (prev === 'products' ? 'results' : 'products'));
  };

  // 계산결과탭 함수모음
  // 주어진 공식: 최종 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
  const calculateExpectedProfit = () => {
    const { annualRate } = selectedProduct;
    const monthlyAmountNum = Number(monthlyAmount);
    const termNum = Number(term);
    // 퍼센트 소수 변환
    const annualRateDecimal = annualRate / 100;
    const expectedProfit = monthlyAmountNum * termNum * (1 + annualRateDecimal * 0.5);
    // console.log('예상 수익 계산:', {
    //   월납입액: monthlyAmountNum,
    //   저축기간: termNum,
    //   연이자율: annualRate,
    //   연이자율_소수: annualRateDecimal,
    //   계산식: `${monthlyAmountNum} * ${termNum} * (1 + ${annualRateDecimal} * 0.5)`,
    //   예상수익금액: expectedProfit,
    // });
    setExpectedProfit(expectedProfit);
    return expectedProfit;
  };
  // 목표 금액과의 차이 = 예상 수익 금액 - 목표 금액
  const calculateDifference = (expectedProfit: number) => {
    const targetAmountNum = Number(targetAmount);
    // console.log('차이 계산:', { targetAmount, targetAmountNum, expectedProfit });
    const difference = expectedProfit - targetAmountNum;
    // console.log('차이 계산 결과:', {
    //   예상수익금액: expectedProfit,
    //   목표금액: targetAmountNum,
    //   차이: difference,
    // });
    setDifference(difference);
  };
  // 주어진 공식: 월 납입액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))
  // 1,000원 단위로 반올림
  const calculateRecommendedMonthlyAmount = (): number | null => {
    const { annualRate } = selectedProduct;
    const targetAmountNum = Number(targetAmount);
    const termNum = Number(term);

    // console.log('추천 월 납입액 계산 시작:', { targetAmount, targetAmountNum, termNum });

    const annualRateDecimal = annualRate / 100;
    const recommendedMonthlyAmount = targetAmountNum / (termNum * (1 + annualRateDecimal * 0.5));
    const roundedRecommendedMonthlyAmount = Math.round(recommendedMonthlyAmount / 1000) * 1000;
    // console.log('추천 월 납입액 계산:', {
    //   목표금액: targetAmountNum,
    //   저축기간: termNum,
    //   연이자율: annualRate,
    //   연이자율_소수: annualRateDecimal,
    //   계산식: `${targetAmountNum} ÷ (${termNum} * (1 + ${annualRateDecimal} * 0.5))`,
    //   계산결과: recommendedMonthlyAmount,
    //   반올림결과: roundedRecommendedMonthlyAmount,
    // });
    setRecommendedMonthlyAmount(roundedRecommendedMonthlyAmount);
    return roundedRecommendedMonthlyAmount;
  };

  const recommendedProductsBasedOnCalculation = (calculatedRecommendedMonthlyAmount: number) => {
    // console.log('추천 상품 계산 시작:', {
    //   추천월납입액: calculatedRecommendedMonthlyAmount,
    //   전체상품수: savingsProductsRef.current.length,
    //   전체상품: savingsProductsRef.current,
    // });

    const filteredProducts = savingsProductsRef.current.filter(prod => {
      const matches = prod.maxMonthlyAmount >= calculatedRecommendedMonthlyAmount;
      // console.log(`상품 ${prod.name}: maxMonthlyAmount=${prod.maxMonthlyAmount}, 조건=${matches}`);
      return matches;
    });

    // console.log('필터링된 상품:', filteredProducts);

    const sortedProducts = filteredProducts.sort((a, b) => b.annualRate - a.annualRate);

    const recommendedProducts = sortedProducts.slice(0, 2);

    setRecommendedProducts(recommendedProducts);
  };

  useEffect(() => {
    if (isSelectedTab === 'results') {
      if (selectedProduct === null) {
        alert('상품을 선택해 주세요.');
        setIsSelectedTab('products');
        return;
      }
      const calculatedExpectedProfit = calculateExpectedProfit();
      calculateDifference(calculatedExpectedProfit);
      const calculatedRecommendedMonthlyAmount = calculateRecommendedMonthlyAmount();
      if (calculatedRecommendedMonthlyAmount !== null) {
        recommendedProductsBasedOnCalculation(calculatedRecommendedMonthlyAmount);
      }
    }
  }, [isSelectedTab, selectedProduct]);

  return (
    <>
      <NavigationBar title="적금 계산기" />
      <Spacing size={16} />
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        onChange={e => {
          const value = e.target.value;
          console.log('목표 금액 onChange:', value, typeof value, e);
          setTargetAmount(value);
        }}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        onChange={e => {
          const value = e.target.value;
          console.log('월 납입액 onChange:', value, typeof value, e);
          setMonthlyAmount(value);
        }}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={term}
        onChange={value => {
          setTerm(value);
        }}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />
      <Tab
        onChange={() => {
          handleSelectedTab();
        }}
      >
        <Tab.Item value="products" selected={isSelectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={isSelectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {isSelectedTab === 'products' && filteredProducts.length === 0
        ? savingsProductsRef.current.map(prod => (
            <ListRow
              key={prod.id}
              contents={
                <ListRow.Texts
                  type="3RowTypeA"
                  top={prod.name}
                  topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                  middle={`연 이자율: ${prod.annualRate}%`}
                  middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                  bottom={`${formattedPriceUnit(prod.minMonthlyAmount)}원 ~ ${formattedPriceUnit(prod.maxMonthlyAmount)}원 | ${prod.availableTerms}개월`}
                  bottomProps={{ fontSize: 13, color: colors.grey600 }}
                />
              }
              right={
                isActiveSelectIcon && selectedProduct?.id === prod.id ? (
                  <Assets.Icon name="icon-check-circle-green" />
                ) : null
              }
              onClick={() => handleSelectedProduct(prod)}
            />
          ))
        : isSelectedTab === 'products' &&
          filteredProducts.length > 0 &&
          filteredProducts.map(prod => (
            <ListRow
              key={prod.id}
              contents={
                <ListRow.Texts
                  type="3RowTypeA"
                  top={prod.name}
                  topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                  middle={`연 이자율: ${prod.annualRate}%`}
                  middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                  bottom={`${formattedPriceUnit(prod.minMonthlyAmount)}원 ~ ${formattedPriceUnit(prod.maxMonthlyAmount)}원 | ${prod.availableTerms}개월`}
                  bottomProps={{ fontSize: 13, color: colors.grey600 }}
                />
              }
              right={
                isActiveSelectIcon && selectedProduct?.id === prod.id ? (
                  <Assets.Icon name="icon-check-circle-green" />
                ) : null
              }
              onClick={() => handleSelectedProduct(prod)}
            />
          ))}

      {/* 아래는 계산 결과 탭 내용이에요. 계산 결과 탭을 구현할 때 주석을 해제해주세요. */}
      {isSelectedTab === 'results' && (
        <>
          <Spacing size={8} />
          <ListRow
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top="예상 수익 금액"
                topProps={{ color: colors.grey600 }}
                bottom={formattedPriceUnit(expectedProfit)}
                bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
              />
            }
          />
          <ListRow
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top="목표 금액과의 차이"
                topProps={{ color: colors.grey600 }}
                bottom={formattedPriceUnit(difference)}
                bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
              />
            }
          />
          <ListRow
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top="추천 월 납입 금액"
                topProps={{ color: colors.grey600 }}
                bottom={formattedPriceUnit(recommendedMonthlyAmount)}
                bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
              />
            }
          />

          <Spacing size={8} />
          <Border height={16} />
          <Spacing size={8} />

          <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
          <Spacing size={12} />

          {recommendedProducts.map((prod: SavingsProduct) => (
            <ListRow
              key={prod.id}
              contents={
                <ListRow.Texts
                  type="3RowTypeA"
                  top={prod.name}
                  topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
                  middle={`연 이자율: ${prod.annualRate}%`}
                  middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
                  bottom={`${formattedPriceUnit(prod.minMonthlyAmount)}원 ~ ${formattedPriceUnit(prod.maxMonthlyAmount)}원 | ${prod.availableTerms}개월`}
                  bottomProps={{ fontSize: 13, color: colors.grey600 }}
                />
              }
              right={
                isActiveSelectIcon && selectedProduct?.id === prod.id ? (
                  <Assets.Icon name="icon-check-circle-green" />
                ) : null
              }
              onClick={() => handleSelectedProduct(prod)}
            />
          ))}

          <Spacing size={40} />
          {/* 아래는 사용자가 적금 상품을 선택하지 않고 계산 결과 탭을 선택했을 때 출력해주세요. */}
          {/* <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} /> */}
        </>
      )}
    </>
  );
}
