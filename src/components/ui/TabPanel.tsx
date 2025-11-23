import { ReactElement, ReactNode, useState } from 'react';
import { Tab as TosslibTab } from 'tosslib';

interface TabPanelItemProps {
  value: string;
  label: string;
  children: ReactNode;
}

type TabPanelItemElement = ReactElement<TabPanelItemProps>;

interface TabPanelProps {
  /** Controlled: 현재 선택된 탭 값 */
  value?: string;
  /** Controlled: 탭 변경 시 호출되는 콜백 */
  onChange?: (value: string) => void;
  /** Uncontrolled: 초기 선택 탭 값 */
  defaultValue?: string;
  children: TabPanelItemElement | TabPanelItemElement[];
}

/**
 * Controlled/Uncontrolled 패턴을 모두 지원하는 탭 패널 컴포넌트
 *
 * **Uncontrolled 사용 (내부 상태 관리):**
 * ```tsx
 * <TabPanel defaultValue="tab1">
 *   <TabPanel.Item value="tab1" label="탭1">내용1</TabPanel.Item>
 *   <TabPanel.Item value="tab2" label="탭2">내용2</TabPanel.Item>
 * </TabPanel>
 * ```
 *
 * **Controlled 사용 (외부 상태 관리):**
 * ```tsx
 * const [currentTab, setCurrentTab] = useState('tab1');
 * <TabPanel value={currentTab} onChange={setCurrentTab}>
 *   <TabPanel.Item value="tab1" label="탭1">내용1</TabPanel.Item>
 *   <TabPanel.Item value="tab2" label="탭2">내용2</TabPanel.Item>
 * </TabPanel>
 * ```
 *
 * @param value - Controlled 모드: 현재 선택된 탭 값
 * @param onChange - 탭 변경 시 호출되는 콜백 (Controlled/Uncontrolled 모두 사용 가능)
 * @param defaultValue - Uncontrolled 모드: 초기 선택 탭 값
 * @param children - TabPanel.Item 컴포넌트들
 */
export function TabPanel({ value, onChange, defaultValue, children }: TabPanelProps) {
  const items = Array.isArray(children) ? children : [children];
  const initialValue = defaultValue || items[0]?.props?.value || '';
  const [internalValue, setInternalValue] = useState(initialValue);

  // Controlled vs Uncontrolled 판단
  const isControlled = value !== undefined;
  const selectedValue = isControlled ? value : internalValue;

  const handleChange = (newValue: string) => {
    if (!isControlled) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  return (
    <>
      <TosslibTab onChange={handleChange}>
        {items.map(item => (
          <TosslibTab.Item
            key={item.props.value}
            value={item.props.value}
            selected={selectedValue === item.props.value}
          >
            {item.props.label}
          </TosslibTab.Item>
        ))}
      </TosslibTab>

      {items.map(item =>
        selectedValue === item.props.value ? <div key={item.props.value}>{item.props.children}</div> : null
      )}
    </>
  );
}

TabPanel.Item = function TabPanelItem({ children }: TabPanelItemProps) {
  return <>{children}</>;
};
