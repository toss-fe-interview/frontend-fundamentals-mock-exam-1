import { Tab } from 'tosslib';
import type { TabValue } from '../types/savings';

interface SavingsTabProps {
  activeTab: TabValue;
  onTabChange: (value: TabValue) => void;
}

/**
 * 적금 계산기 탭 컴포넌트
 * 적금 상품과 계산 결과 탭을 전환합니다.
 */
export function SavingsTab({ activeTab, onTabChange }: SavingsTabProps) {
  return (
    <Tab onChange={value => onTabChange(value as TabValue)} role="tablist" aria-label="적금 계산기 탭">
      <Tab.Item
        value="products"
        selected={activeTab === 'products'}
        role="tab"
        aria-selected={activeTab === 'products'}
        aria-controls="products-panel"
        id="products-tab"
      >
        적금 상품
      </Tab.Item>
      <Tab.Item
        value="results"
        selected={activeTab === 'results'}
        role="tab"
        aria-selected={activeTab === 'results'}
        aria-controls="results-panel"
        id="results-tab"
      >
        계산 결과
      </Tab.Item>
    </Tab>
  );
}
