import { Spacing } from 'tosslib';
import type { FilterStatus, SavingsProduct } from '../../savings-calculator/types';
import { ProductList } from './ProductList';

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
      {showSelectionClearedNotice ? (
        <>
          <div style={{ color: '#0b74de' }}>선택한 상품이 현재 조건에 맞지 않아 선택이 해제됐어요.</div>
          <Spacing size={8} />
        </>
      ) : null}
      {/* 간단 안내 문구 (나중에 FilterStatusBanner로 교체 가능) */}
      {!filterStatus.isFilterActive ? (
        <>
          <div style={{ color: '#6b7280', padding: '20px' }}>지금은 전체 적금 상품을 보여드리고 있어요.</div>
          <Spacing size={8} />
        </>
      ) : null}

      <ProductList products={products} selectedProductId={selectedProductId} onChangeSelection={onChangeSelection} />
    </div>
  );
}
