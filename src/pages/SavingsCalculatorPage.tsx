import { Border, colors, ListHeader, ListRow, NavigationBar, Spacing } from 'tosslib';
import { useSavingsProducts } from 'store/server/savings/savings-query';
import { SavingsCardComponent } from 'components/savings/savings-card-component';
import { formatAmount } from 'utils/utils';
import { SwitchComponent, TabsComponent } from 'components/shared';
import { useTabsHooks } from 'hooks/shared/use-tabs-hooks';
import { SavingsForm } from 'components/savings/savings-form';
import { savingsFormAtom } from 'store/client/savings/savings-form-atom';
import { LoadingSpinner } from 'components/shared/loading-spinner';
import { useAtomValue } from 'jotai';
import { useMemo } from 'react';
import type { SavingsProductResponse } from 'store/server/savings/savings-type';
const tabs = [
  { label: '적금 상품', value: 'products' },
  { label: '계산 결과', value: 'results' },
];

export function SavingsCalculatorPage() {
  const { data: savingsProducts, isLoading } = useSavingsProducts();
  const { selectedTab, handleTabChange } = useTabsHooks<'products' | 'results'>('products');
  const form = useAtomValue(savingsFormAtom);

  const filterdCondition = (product: SavingsProductResponse) => {
    return (
      form.goalAmount >= form.monthlyAmount &&
      product.minMonthlyAmount < form.monthlyAmount &&
      product.maxMonthlyAmount > form.monthlyAmount &&
      product.availableTerms === form.term
    );
  };
  //   - 납입액
  //     - `product.minMonthlyAmount` (최소 월 납입액)보다 크고
  //     - `product.maxMonthlyAmount` (최대 월 납입액)보다 작아야 함
  // - 저축 기간
  //     - `product.availableTerms` (저축 기간)와 동일해야 함

  const isValidFormValue = form.goalAmount > 0 && form.monthlyAmount > 0 && form.term !== undefined;
  const filterdSavingsProducts = useMemo(() => {
    return isValidFormValue ? savingsProducts?.filter(filterdCondition) : savingsProducts;
  }, [savingsProducts, filterdCondition]);

  return (
    <>
      <NavigationBar title="적금 계산기" />

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <>
          <SavingsForm />

          <Spacing size={24} />
          <Border height={16} />
          <Spacing size={8} />

          <TabsComponent tabs={tabs} selectedTab={selectedTab} handleTabChange={handleTabChange} />
          <SwitchComponent
            switchKey={selectedTab}
            object={{
              products: (
                <>
                  {filterdSavingsProducts?.map(product => (
                    <SavingsCardComponent
                      key={product.id}
                      listRowTextsProps={{
                        type: '3RowTypeA',
                        top: product.name || '',
                        topProps: { fontSize: 16, fontWeight: 'bold', color: colors.grey900 },
                        middle: `연 이자율: ${product.annualRate.toString()}%`,
                        middleProps: { fontSize: 14, color: colors.blue600, fontWeight: 'medium' },
                        bottom: `${formatAmount(product.minMonthlyAmount)}원 ~ ${formatAmount(
                          product.maxMonthlyAmount
                        )}원 | ${product.availableTerms}개월`,
                        bottomProps: { fontSize: 13, color: colors.grey600 },
                      }}
                      onClick={() => {
                        console.log(product);
                      }}
                    />
                  ))}
                </>
              ),
              results: (
                <>
                  <Spacing size={8} />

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

                  <ListHeader
                    title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>}
                  />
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

                  <Spacing size={40} />
                </>
              ),
            }}
          />

          {/* 아래는 사용자가 적금 상품을 선택하지 않고 계산 결과 탭을 선택했을 때 출력해주세요. */}
          {/* <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 선택해주세요." />} /> */}
        </>
      )}
    </>
  );
}
