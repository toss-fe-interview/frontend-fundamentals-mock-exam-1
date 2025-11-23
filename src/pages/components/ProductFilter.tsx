import { Filter } from 'pages/types';
import formatPrice from 'pages/utils/formatPrice';
import isNumber from 'pages/utils/isNumber';
import { Button, SelectBottomSheet, Spacing, TextField } from 'tosslib';

type ProductFilterProps = {
  filter: Filter;
  setFilter: (filter: Filter) => void;
};

const INCREMENT_TARGET_AMOUNT_AMOUNTS = [1000000, 100000, 10000];

const incrementTargetAmount = (targetAmount: number, amount: number) => {
  return targetAmount + amount;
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
      <Spacing size={8} />
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: '0px 20px',
          gap: '8px',
        }}
      >
        {INCREMENT_TARGET_AMOUNT_AMOUNTS.map(amount => (
          <Button
            key={amount}
            size="small"
            onClick={() => {
              setFilter({ ...filter, targetAmount: incrementTargetAmount(filter.targetAmount, amount) });
            }}
          >
            + {formatPrice(amount)}원
          </Button>
        ))}
        <Button
          key={'clear-target-amount'}
          size="small"
          onClick={() => {
            setFilter({ ...filter, targetAmount: 0 });
          }}
        >
          초기화
        </Button>
      </div>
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
      <Spacing size={8} />
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          padding: '0px 20px',
          gap: '8px',
        }}
      >
        {INCREMENT_TARGET_AMOUNT_AMOUNTS.map(amount => (
          <Button
            key={amount}
            size="small"
            onClick={() => {
              setFilter({ ...filter, monthlyPayment: incrementTargetAmount(filter.monthlyPayment, amount) });
            }}
          >
            + {formatPrice(amount)}원
          </Button>
        ))}
        <Button
          key={'clear-monthly-payment'}
          size="small"
          onClick={() => {
            setFilter({ ...filter, monthlyPayment: 0 });
          }}
        >
          초기화
        </Button>
      </div>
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
