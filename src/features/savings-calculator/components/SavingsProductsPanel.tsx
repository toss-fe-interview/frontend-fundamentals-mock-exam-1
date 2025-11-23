import { Spacing } from 'tosslib';
import type { FilterStatus, SavingsProduct } from '../../savings-calculator/types';
import { ProductList } from './ProductList';
import { FilterStatusBanner } from './FilterStatusBanner';

interface SavingsProductsPanelProps {
  products: SavingsProduct[];
  filterStatus: FilterStatus;
  selectedProductId: string | null;
  onChangeSelection: (id: string | null) => void;
  isLoading: boolean;
  error: unknown;
  onRetry: () => void;
  showSelectionClearedNotice?: boolean;
}

export function SavingsProductsPanel(props: SavingsProductsPanelProps) {
  const {
    products,
    filterStatus,
    selectedProductId,
    onChangeSelection,
    isLoading,
    error,
    onRetry,
    showSelectionClearedNotice,
  } = props;

  if (isLoading) {
    return <div>상품 목록을 불러오고 있어요.</div>;
  }

  if (error) {
    return (
      <div>
        <div>상품 목록을 불러오지 못했어요. 다시 시도해 주세요.</div>
        <Spacing size={8} />
        <button type="button" onClick={onRetry}>
          다시 시도
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return <div>조건에 맞는 적금 상품이 없어요. 금액이나 기간을 조정해 보세요.</div>;
  }

  return (
    <div>
      {(() => {
        let visible = false;
        let mode: 'info' | 'warning' = 'info';
        let message = '';

        if (showSelectionClearedNotice) {
          visible = true;
          mode = 'warning';
          message = '선택한 상품이 현재 조건에 맞지 않아 선택이 해제됐어요.';
        } else if (filterStatus.isInvalid) {
          visible = true;
          mode = 'warning';
          message = '입력한 값이 유효하지 않아요. 금액과 기간을 다시 확인해 주세요.';
        } else if (filterStatus.isPartialFilter) {
          visible = true;
          mode = 'info';
          message =
            '조건이 모두 입력되지 않아서 지금은 전체 적금 상품을 보여주고 있어요. 월 납입액과 저축 기간을 모두 입력하면 조건에 맞는 상품만 볼 수 있어요.';
        } else if (!filterStatus.isFilterActive) {
          visible = true;
          mode = 'info';
          message =
            '지금은 모든 적금 상품을 보여주고 있어요. 월 납입액과 저축 기간을 모두 입력하면 조건에 맞는 상품만 골라서 보여드릴게요.';
        }

        return (
          <>
            <FilterStatusBanner visible={visible} mode={mode} message={message} />
            {visible ? <Spacing size={8} /> : null}
          </>
        );
      })()}

      <ProductList products={products} selectedProductId={selectedProductId} onChangeSelection={onChangeSelection} />
    </div>
  );
}
