import { useAtom } from 'jotai';
import { useGetSavingsProductList } from '../model/useGetSavingsProductList';
import { Assets, colors, ListRow } from 'tosslib';
import { selectedSavingsProductAtom } from '@/features/savings-product-select/model/selectedSavingsProduct.atom';
import { SavingsProduct } from '@/entities/savings-product/model/savingsProduct.types';

export default function SavingsProductList() {
  const [selectedProduct, setSelectedProduct] = useAtom(selectedSavingsProductAtom);

  const savingsProducts = useGetSavingsProductList();

  const handleSavingsProductSelect = (product: SavingsProduct) => {
    const { id: productId } = product;

    if (selectedProduct && selectedProduct.id === productId) {
      setSelectedProduct(null);
      return;
    }

    setSelectedProduct(product);
  };

  return (
    <>
      {savingsProducts?.map(product => {
        const isSelected = selectedProduct && selectedProduct.id === product.id;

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
                bottom={`${product.minMonthlyAmount.toLocaleString('ko-KR')}원 ~ ${product.maxMonthlyAmount.toLocaleString('ko-KR')}원 | ${product.availableTerms}개월`}
                bottomProps={{ fontSize: 13, color: colors.grey600 }}
              />
            }
            right={isSelected ? <Assets.Icon name="icon-check-circle-green" /> : null}
            onClick={() => handleSavingsProductSelect(product)}
          />
        );
      })}
    </>
  );
}
