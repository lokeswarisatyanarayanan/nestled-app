import React, { createContext, useContext } from 'react';

const TabsBelowContext = createContext(false);

interface TabsBelowProps {
  children: React.ReactNode;
  shown?: boolean;
}

export function TabsBelow({ children, shown = true }: TabsBelowProps) {
  return <TabsBelowContext.Provider value={shown}>{children}</TabsBelowContext.Provider>;
}

export function useHasTabsBelow(): boolean {
  return useContext(TabsBelowContext);
}
