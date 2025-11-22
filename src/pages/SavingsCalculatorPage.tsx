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

  const [selectedSavingsProductId, setSelectedSavingsProductId] = useState<string | undefined>(undefined);

  function onSelectSavingsProduct(product: SavingsProduct) {
    setSelectedSavingsProductId(product.id);
  }

  return (
    <>
      <SavingsCalculator savingsFilters={savingsFilters} setSavingsFilters={setSavingsFilters} />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={() => {}}>
        <Tab.Item value="products" selected={true}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={false}>
          계산 결과
        </Tab.Item>
      </Tab>

      <SavingsProductsList
        savingsFilters={savingsFilters}
        selectedId={selectedSavingsProductId}
        onSelect={onSelectSavingsProduct}
      />

      {/* 아래는 계산 결과 탭 내용이에요. 계산 결과 탭을 구현할 때 주석을 해제해주세요. */}
      {/* <Spacing size={8} />

      <ListRow
        contents={
          <ListRow.Texts
            type="2RowTypeA"
            top="예상 수익 금액"
            topProps={{ color: colors.grey600 }}
            bottom={`1,000,000원`}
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
            bottom={`-500,000원`}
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
            bottom={`100,000원`}
            bottomProps={{ fontWeight: 'bold', color: colors.blue600 }}
          />
        }
      />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      <ListRow
        contents={
          <ListRow.Texts
            type="3RowTypeA"
            top={'기본 정기적금'}
            topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
            middle={`연 이자율: 3.2%`}
            middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
            bottom={`100,000원 ~ 500,000원 | 12개월`}
            bottomProps={{ fontSize: 13, color: colors.grey600 }}
          />
        }
        onClick={() => {}}
      />
      <ListRow
        contents={
          <ListRow.Texts
            type="3RowTypeA"
            top={'고급 정기적금'}
            topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
            middle={`연 이자율: 2.8%`}
            middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
            bottom={`50,000원 ~ 1,000,000원 | 24개월`}
            bottomProps={{ fontSize: 13, color: colors.grey600 }}
          />
        }
        onClick={() => {}}
      />

      <Spacing size={40} /> */}

      {/* 아래는 사용자가 적금 상품을 선택하지 않고 계산 결과 탭을 선택했을 때 출력해주세요. */}
      {/* <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} /> */}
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

  return filteredSavingsProducts.map(product => {
    return (
      <SavingsProductsListItem
        key={product.id}
        product={product}
        selected={product.id === selectedId}
        onSelect={onSelect}
      />
    );
  });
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
