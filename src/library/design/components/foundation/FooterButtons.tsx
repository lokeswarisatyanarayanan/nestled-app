import React, { createContext, useContext } from 'react';

const FooterButtonsContext = createContext(false);

export function FooterButtons({ children }: { children: React.ReactNode }) {
  return <FooterButtonsContext.Provider value>{children}</FooterButtonsContext.Provider>;
}

export function useIsFooterButton(): boolean {
  return useContext(FooterButtonsContext);
}
