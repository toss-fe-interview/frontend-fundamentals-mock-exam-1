import { Dispatch, SetStateAction, useEffect, useState } from 'react';
import {
  Assets,
  Border,
  colors,
  http,
  ListHeader,
  ListRow,
  NavigationBar,
  SelectBottomSheet,
  Spacing,
  Tab,
  TextField,
} from 'tosslib';

export function SavingsCalculatorPage() {
  const [savingsFilters, setSavingsFilters] = useState<SavingsFilters>({
    targetAmount: undefined,
    monthlyAmount: undefined,
    term: undefined,
  });

  const [selectedSavingsProduct, setSelectedSavingsProduct] = useState<SavingsProduct | undefined>(undefined);

  const [selectedTab, setSelectedTab] = useState<string>('products');

  function onSelectSavingsProduct(product: SavingsProduct) {
    setSelectedSavingsProduct(product);
  }

  return (
    <>
      <SavingsCalculator savingsFilters={savingsFilters} setSavingsFilters={setSavingsFilters} />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={value => setSelectedTab(value)}>
        <Tab.Item value="products" selected={selectedTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={selectedTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      {selectedTab === 'products' && (
        <SavingsProductsList
          savingsFilters={savingsFilters}
          selectedId={selectedSavingsProduct?.id}
          onSelect={onSelectSavingsProduct}
        />
      )}

      {selectedTab === 'results' && (
        <>
          <Spacing size={8} />
          <SavingsCalculateResult savingsFilters={savingsFilters} savingsProduct={selectedSavingsProduct} />
          <Spacing size={8} />
          <Border height={16} />
          <Spacing size={8} />

          <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
          <Spacing size={12} />
          <SavingsProductsRecommendList
            savingsFilters={savingsFilters}
            selectedId={selectedSavingsProduct?.id}
            onSelect={onSelectSavingsProduct}
          />
          <Spacing size={40} />
        </>
      )}
    </>
  );
}

interface SavingsProduct {
  id: string;
  name: string;
  annualRate: number;
  minMonthlyAmount: number;
  maxMonthlyAmount: number;
  availableTerms: number;
}

function useSavingsProducts() {
  const [response, setResponse] = useState<SavingsProduct[]>([]);

  useEffect(() => {
    async function fetchSavingsProducts() {
      const response = await http.get<SavingsProduct[]>('/api/savings-products');
      setResponse(response);
    }

    fetchSavingsProducts();
  }, []);

  return response;
}

function SavingsProductsList({
  savingsFilters,
  selectedId,
  onSelect,
}: {
  savingsFilters: SavingsFilters;
  selectedId: string | undefined;
  onSelect?: (product: SavingsProduct) => void;
}) {
  const savingsProducts = useSavingsProducts();

  const filteredSavingsProducts = savingsProducts.filter(product => {
    return (
      (!savingsFilters.monthlyAmount ||
        (product.maxMonthlyAmount >= savingsFilters.monthlyAmount &&
          product.minMonthlyAmount <= savingsFilters.monthlyAmount)) &&
      (!savingsFilters.term || product.availableTerms === savingsFilters.term)
    );
  });

  return filteredSavingsProducts.map(product => (
    <SavingsProductsListItem
      key={product.id}
      product={product}
      selected={product.id === selectedId}
      onSelect={onSelect}
    />
  ));
}

function SavingsProductsListItem({
  product,
  selected,
  onSelect,
}: {
  product: SavingsProduct;
  selected: boolean;
  onSelect?: (product: SavingsProduct) => void;
}) {
  return (
    <ListRow
      key={product.id}
      contents={
        <ListRow.Texts
          type="3RowTypeA"
          top={product.name}
          topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
          middle={`연 이자율: ${product.annualRate}%`}
          middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
          bottom={`${product.minMonthlyAmount.toLocaleString('en-US')}원 ~ ${product.maxMonthlyAmount.toLocaleString('en-US')}원 | ${product.availableTerms}개월`}
          bottomProps={{ fontSize: 13, color: colors.grey600 }}
        />
      }
      right={selected && <Assets.Icon name="icon-check-circle-green" />}
      onClick={() => {
        onSelect?.(product);
      }}
    />
  );
}

interface SavingsFilters {
  targetAmount?: number;
  monthlyAmount?: number;
  term?: number;
}

function SavingsCalculator({
  savingsFilters,
  setSavingsFilters,
}: {
  savingsFilters: SavingsFilters;
  setSavingsFilters: Dispatch<SetStateAction<SavingsFilters>>;
}) {
  return (
    <>
      <NavigationBar title="적금 계산기" />
      <Spacing size={16} />

      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={savingsFilters.targetAmount ? savingsFilters.targetAmount.toLocaleString('en-US') : ''}
        onChange={e => {
          setSavingsFilters({ ...savingsFilters, targetAmount: Number(e.target.value.replace(/[^0-9]/g, '')) });
        }}
      />
      <Spacing size={16} />

      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={savingsFilters.monthlyAmount ? savingsFilters.monthlyAmount.toLocaleString('en-US') : ''}
        onChange={e => {
          setSavingsFilters({ ...savingsFilters, monthlyAmount: Number(e.target.value.replace(/[^0-9]/g, '')) });
        }}
      />
      <Spacing size={16} />

      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={savingsFilters.term}
        onChange={value => {
          setSavingsFilters({ ...savingsFilters, term: value });
        }}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </>
  );
}

function SavingsCalculateResult({
  savingsFilters,
  savingsProduct,
}: {
  savingsFilters: SavingsFilters;
  savingsProduct?: SavingsProduct;
}) {
  if (!savingsFilters.monthlyAmount || !savingsFilters.term || !savingsFilters.targetAmount || !savingsProduct) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} />;
  }

  // 최종 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)
  const expectedAmount =
    savingsFilters.monthlyAmount * savingsProduct.availableTerms * (1 + savingsProduct.annualRate * 0.5);

  // 목표 금액과의 차이 = 목표 금액 - 예상 수익 금액
  const amountDifference = savingsFilters.targetAmount - expectedAmount;

  // 추천 월 납입액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))
  const recommendedMonthlyAmount =
    savingsFilters.targetAmount / (savingsProduct.availableTerms * (1 + savingsProduct.annualRate * 0.5));

  return (
    <>
      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`${(Math.round(expectedAmount / 1000) * 1000).toLocaleString('en-US')}원`}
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
            bottom={`${(Math.round(amountDifference / 1000) * 1000).toLocaleString('en-US')}원`}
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
            bottom={`${(Math.round(recommendedMonthlyAmount / 1000) * 1000).toLocaleString('en-US')}원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />
    </>
  );
}

function SavingsProductsRecommendList({
  savingsFilters,
  selectedId,
  onSelect,
}: {
  savingsFilters: SavingsFilters;
  selectedId: string | undefined;
  onSelect?: (product: SavingsProduct) => void;
}) {
  const savingsProducts = useSavingsProducts();

  const filteredSavingsProducts = savingsProducts.filter(product => {
    return (
      (!savingsFilters.monthlyAmount ||
        (product.maxMonthlyAmount >= savingsFilters.monthlyAmount &&
          product.minMonthlyAmount <= savingsFilters.monthlyAmount)) &&
      (!savingsFilters.term || product.availableTerms === savingsFilters.term)
    );
  });

  const recommendedSavingsProducts = filteredSavingsProducts
    .sort((a, b) => {
      return b.annualRate - a.annualRate;
    })
    .slice(0, 2);

  return recommendedSavingsProducts.map(product => (
    <SavingsProductsListItem
      key={product.id}
      product={product}
      selected={product.id === selectedId}
      onSelect={onSelect}
    />
  ));
}
