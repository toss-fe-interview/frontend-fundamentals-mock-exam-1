import useGetData from 'pages/hooks/useGetData';
import useFilterProducts from 'pages/hooks/useFilterProducts';
import { API_ENDPOINTS } from 'pages/constants';
import { Filter, SavingsProduct } from 'pages/types';
import formatPrice from 'pages/utils/formatPrice';
import { useEffect } from 'react';
import { Assets, colors, ListRow } from 'tosslib';

type ProductListProps = {
  filter: Filter;
  selectedProduct: SavingsProduct | undefined;
  setSelectedProduct: (product: SavingsProduct | undefined) => void;
  setRecommendedProducts: (products: SavingsProduct[]) => void;
};

const ProductList = ({ filter, selectedProduct, setSelectedProduct, setRecommendedProducts }: ProductListProps) => {
  const { data, isLoading, error } = useGetData<SavingsProduct[]>(API_ENDPOINTS.SAVINGS_PRODUCTS);
  const { filteredProducts, hasNoResults } = useFilterProducts(data, filter);

  // 추천 상품 목록 업데이트
  useEffect(() => {
    setRecommendedProducts(filteredProducts);
  }, [filteredProducts, setRecommendedProducts]);

  // 선택된 상품 유효성 검증
  useEffect(() => {
    if (!selectedProduct) {
      return;
    }

    const isValidSelectedProduct = filteredProducts.some(product => product.id === selectedProduct.id);

    if (!isValidSelectedProduct) {
      setSelectedProduct(undefined);
    }
  }, [filteredProducts, selectedProduct, setSelectedProduct]);

  // 로딩 상태
  if (isLoading) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="상품을 불러오는 중..." />} />;
  }

  // 에러 상태
  if (error) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top={`오류가 발생했습니다: ${error.message}`} />} />;
  }

  // 결과 없음
  if (hasNoResults) {
    return <ListRow contents={<ListRow.Texts type="1RowTypeA" top="해당 조건에 맞는 상품이 없습니다." />} />;
  }

  return (
    <>
      {filteredProducts.map(product => (
        <ListRow
          key={product.id}
          contents={
            <ListRow.Texts
              type="3RowTypeA"
              top={product.name}
              topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
              middle={`연 이자율: ${product.annualRate}%`}
              middleProps={{ fontSize: 14, color: colors.blue600, fontWeight: 'medium' }}
              bottom={`${formatPrice(product.minMonthlyAmount)}원 ~ ${formatPrice(product.maxMonthlyAmount)}원 | ${product.availableTerms}개월`}
              bottomProps={{ fontSize: 13, color: colors.grey600 }}
            />
          }
          right={selectedProduct?.id === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
          onClick={() => setSelectedProduct(product)}
        />
      ))}
    </>
  );
};

export default ProductList;
