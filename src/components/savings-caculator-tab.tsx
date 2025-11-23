import { Tab } from 'tosslib';

interface Props {
  selectedTab: string;
  onChange: (value: string) => void;
}

const SavingsCalculatorTab = ({ selectedTab, onChange }: Props) => {
  return (
    <Tab onChange={value => onChange(value)}>
      <Tab.Item value="products" selected={selectedTab === 'products'}>
        적금 상품
      </Tab.Item>
      <Tab.Item value="results" selected={selectedTab === 'results'}>
        계산 결과
      </Tab.Item>
    </Tab>
  );
};

export default SavingsCalculatorTab;
