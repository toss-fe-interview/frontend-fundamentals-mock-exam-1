import { Tab } from 'tosslib';

type TabId = 'products' | 'calculation';

interface SavingsCalculatorTabsProps {
  items: { id: TabId; label: string }[];
  activeTabId: TabId;
  onTabChange: (id: TabId) => void;
}

export function SavingsCalculatorTabs({ items, activeTabId, onTabChange }: SavingsCalculatorTabsProps) {
  return (
    <Tab
      onChange={(v: string) => {
        const next = v as TabId;
        if (next === 'products' || next === 'calculation') {
          onTabChange(next);
        }
      }}
    >
      {items.map((item) => (
        <Tab.Item key={item.id} value={item.id} selected={activeTabId === item.id}>
          {item.label}
        </Tab.Item>
      ))}
    </Tab>
  );
}


