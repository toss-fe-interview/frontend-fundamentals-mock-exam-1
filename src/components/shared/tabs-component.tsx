import { Tab } from 'tosslib';

export const TabsComponent = <T extends Record<string, string | React.ReactNode>>({
  tabs,
  selectedTab,
  handleTabChange,
}: {
  tabs: { label: string; value: keyof T; key?: string }[];
  selectedTab: keyof T;
  handleTabChange: (value: string) => void;
}) => {
  return (
    <Tab onChange={handleTabChange}>
      {tabs.map(tab => (
        <Tab.Item key={tab.key || tab.label} value={tab.value.toString()} selected={selectedTab === tab.value}>
          {tab.label}
        </Tab.Item>
      ))}
    </Tab>
  );
};
