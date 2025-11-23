import { useSavingsCalculatorContext } from 'pages/SavingsCalculator/contexts/SavingsCalculatorContext';
import { SavingsProduct } from 'pages/SavingsCalculator/types';
import { formatProductInfo } from 'pages/SavingsCalculator/utils';
import { Assets, colors, ListRow } from 'tosslib';

interface RecommendedProductItemProps {
  product: SavingsProduct;
}

export default function RecommendedProductListItem(props: RecommendedProductItemProps) {
  const { product } = props;

  const { selectedProductId, setSelectedProductId } = useSavingsCalculatorContext();

  const info = formatProductInfo(product);

  return (
    <ListRow
      contents={
        <ListRow.Texts
          type="3RowTypeA"
          top={info.top}
          topProps={{ fontSize: 16, fontWeight: 'bold', color: colors.grey900 }}
          middle={info.middle}
          middleProps={{
            fontSize: 14,
            color: colors.blue600,
            fontWeight: 'medium',
          }}
          bottom={info.bottom}
          bottomProps={{ fontSize: 13, color: colors.grey600 }}
        />
      }
      right={selectedProductId === product.id ? <Assets.Icon name="icon-check-circle-green" /> : undefined}
      onClick={() => {
        return setSelectedProductId(product.id);
      }}
    />
  );
}
