import { SavingsProduct } from 'pages/types';
import { Border, ListHeader, Spacing } from 'tosslib';
import RecommendProducts from './components/RecommendProducts';
import CalculateResult from './components/CalculateResult';

type ResultListProps = {
  selectedProduct?: SavingsProduct;
};

const ResultList = ({ selectedProduct }: ResultListProps) => {
  return (
    <>
      {/* 계산 결과 */}
      <CalculateResult selectedProduct={selectedProduct} />

      <Spacing size={8} />
      <Border height={16} />
      <Spacing size={8} />

      <ListHeader title={<ListHeader.TitleParagraph fontWeight="bold">추천 상품 목록</ListHeader.TitleParagraph>} />
      <Spacing size={12} />

      {/* 추천 상품 목록 */}
      <RecommendProducts />

      <Spacing size={40} />
    </>
  );
};

export default ResultList;
