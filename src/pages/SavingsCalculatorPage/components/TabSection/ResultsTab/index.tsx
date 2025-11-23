import { ResultsArea } from './ResultsArea';
import { RecommendedProductsArea } from './RecommendedProductsArea';

interface ResultsTabProps {
  selectedProductId: string | null;
  onProductIdChange: (productId: string) => void;
}

export function ResultsTab(props: ResultsTabProps) {
  return (
    <>
      <ResultsArea selectedProductId={props.selectedProductId} />
      <RecommendedProductsArea
        selectedProductId={props.selectedProductId}
        onProductIdChange={props.onProductIdChange}
      />
    </>
  );
}
