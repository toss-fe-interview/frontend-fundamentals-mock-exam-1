import { Tab } from 'tosslib';
import { TAB_TYPE, type TabType } from '../../constants';
import { useSavingsCalculatorContext } from '../../contexts/SavingsCalculatorContext';

export default function TabController() {
  const { selectedTab, setSelectedTab } = useSavingsCalculatorContext();

  return (
    <Tab
      onChange={value => {
        return setSelectedTab(value as TabType);
      }}
    >
      <Tab.Item value={TAB_TYPE.PRODUCTS} selected={selectedTab === TAB_TYPE.PRODUCTS}>
        적금 상품
      </Tab.Item>
      <Tab.Item value={TAB_TYPE.RESULTS} selected={selectedTab === TAB_TYPE.RESULTS}>
        계산 결과
      </Tab.Item>
    </Tab>
  );
}
