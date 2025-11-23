import isNumber from 'pages/utils/isNumber';
import { SelectBottomSheet, Spacing, TextField } from 'tosslib';

type ProductFilterProps = {
  filter: {
    targetAmount: number;
    monthlyPayment: number;
    term: number;
  };
  setFilter: (filter: { targetAmount: number; monthlyPayment: number; term: number }) => void;
};
const ProductFilter = ({ filter, setFilter }: ProductFilterProps) => {
  return (
    <>
      <TextField
        label="목표 금액"
        placeholder="목표 금액을 입력하세요"
        suffix="원"
        value={filter.targetAmount.toString()}
        onChange={e => {
          const isValid = isNumber(e.target.value);
          if (isValid) {
            setFilter({ ...filter, targetAmount: Number(e.target.value) });
          }
        }}
      />
      <Spacing size={16} />
      <TextField
        label="월 납입액"
        placeholder="희망 월 납입액을 입력하세요"
        suffix="원"
        value={filter.monthlyPayment.toString()}
        onChange={e => {
          const isValid = isNumber(e.target.value);
          if (isValid) {
            setFilter({ ...filter, monthlyPayment: Number(e.target.value) });
          }
        }}
      />
      <Spacing size={16} />
      <SelectBottomSheet
        label="저축 기간"
        title="저축 기간을 선택해주세요"
        value={filter.term}
        onChange={value => setFilter({ ...filter, term: value })}
      >
        <SelectBottomSheet.Option value={6}>6개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={12}>12개월</SelectBottomSheet.Option>
        <SelectBottomSheet.Option value={24}>24개월</SelectBottomSheet.Option>
      </SelectBottomSheet>
    </>
  );
};

export default ProductFilter;
