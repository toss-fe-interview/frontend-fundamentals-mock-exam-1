import { Border, colors, ListHeader, NavigationBar, Spacing } from 'tosslib';
import { useSavingsProducts } from 'store/server/savings/savings-query';
import { SavingsCardComponent } from 'components/savings/savings-card-component';
import { formatAmount } from 'utils/utils';
import { SwitchComponent, TabsComponent } from 'components/shared';
import { useTabsHooks } from 'business/hooks/shared/use-tabs-hooks';
import { SavingsForm } from 'components/savings/savings-form';
import { LoadingSpinner } from 'components/shared/loading-spinner';
import { useMemo } from 'react';
import { useSavingsHooks } from 'business/hooks/savings/use-savings-hooks';
import {
  calculateDifference,
  calculateExpectedProfit,
  calculateRecommendedMonthlyAmount,
} from 'business/service/savings/savings-service';

export function SavingsCalculatorPage() {
  const { data: savingsProducts, isLoading } = useSavingsProducts();
  const { selectedTab, handleTabChange } = useTabsHooks<'products' | 'results'>('products');
  const { tabs, isFilterAvailable, filterCondition, clickProduct, isSelectedProduct, form } = useSavingsHooks();

  const filterdSavingsProducts = useMemo(() => {
    return isFilterAvailable ? savingsProducts?.filter(filterCondition) : [];
  }, [savingsProducts, filterCondition, isFilterAvailable]);

  const filterdRecommendedSavingsProducts = useMemo(() => {
    return [...(filterdSavingsProducts || [])].sort((a, b) => b.annualRate - a.annualRate);
  }, [filterdSavingsProducts]);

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
                      isSelected={isSelectedProduct?.id === product.id}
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
                        clickProduct(product);
                      }}
                    />
                  ))}
                </>
              ),
              results: isSelectedProduct ? (
                <>
                  <Spacing size={8} />

                  <SavingsCardComponent
                    listRowTextsProps={{
                      type: '2RowTypeA',
                      top: '예상 수익 금액',
                      topProps: { color: colors.grey600 },
                      bottom: `${formatAmount(calculateExpectedProfit(isSelectedProduct, form))}원`,
                      bottomProps: { fontWeight: 'bold', color: colors.blue600 },
                    }}
                    onClick={() => {}}
                  />
                  <SavingsCardComponent
                    listRowTextsProps={{
                      type: '2RowTypeA',
                      top: '목표 금액과의 차이',
                      topProps: { color: colors.grey600 },
                      bottom: `${formatAmount(calculateDifference(isSelectedProduct, form))}원`,
                      bottomProps: { fontWeight: 'bold', color: colors.blue600 },
                    }}
                    onClick={() => {}}
                  />
                  <SavingsCardComponent
                    listRowTextsProps={{
                      type: '2RowTypeA',
                      top: '추천 월 납입 금액',
                      topProps: { color: colors.grey600 },
                      bottom: `${formatAmount(calculateRecommendedMonthlyAmount(isSelectedProduct, form))}원`,
                      bottomProps: { fontWeight: 'bold', color: colors.blue600 },
                    }}
                    onClick={() => {}}
                  />

                  <Spacing size={8} />
                  <Border height={16} />
                  <Spacing size={8} />

                  <ListHeader
                    title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>}
                  />
                  <Spacing size={12} />
                  {filterdRecommendedSavingsProducts.slice(0, 2).map(product => (
                    <SavingsCardComponent
                      key={product.id}
                      isSelected={isSelectedProduct?.id === product.id}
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
                      onClick={() => {}}
                    />
                  ))}

                  <Spacing size={40} />
                </>
              ) : (
                <SavingsCardComponent
                  listRowTextsProps={{ type: '1RowTypeA', top: '상품을 선택해주세요.' }}
                  onClick={() => {}}
                />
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
