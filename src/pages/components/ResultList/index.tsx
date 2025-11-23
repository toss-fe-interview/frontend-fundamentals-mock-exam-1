import { Filter, SavingsProduct } from 'pages/types';
import { Border, ListHeader, Spacing } from 'tosslib';
import RecommendProducts from './components/RecommendProducts';
import CalculateResult from './components/CalculateResult';

type ResultListProps = {
  filter: Filter;
  selectedProduct?: SavingsProduct;
  recommendedProducts: SavingsProduct[];
};

const ResultList = ({ filter, selectedProduct, recommendedProducts }: ResultListProps) => {
  return (
    <>
      {/* 계산 결과 */}
      <CalculateResult filter={filter} selectedProduct={selectedProduct} />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      {/* 추천 상품 목록 */}
      <RecommendProducts selectedProduct={selectedProduct} recommendedProducts={recommendedProducts} />

      <Spacing size={40} />
    </>
  );
};

export default ResultList;
