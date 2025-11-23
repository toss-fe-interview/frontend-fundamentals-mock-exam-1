import { useState } from 'react';
export const useTabsHooks = <T extends string>(initialTab: T) => {
  const [selectedTab, setSelectedTab] = useState<T>(initialTab);
  const handleTabChange = (value: string) => {
    setSelectedTab(value as T);
  };

  return { selectedTab, handleTabChange };
};
