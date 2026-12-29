import React, { createContext, useContext } from 'react';

const TextScalePreviewContext = createContext(1);

interface TextScalePreviewProps {
  scale: number;
  children: React.ReactNode;
}

export function TextScalePreview({ scale, children }: TextScalePreviewProps) {
  return (
    <TextScalePreviewContext.Provider value={scale}>{children}</TextScalePreviewContext.Provider>
  );
}

export function useTextScalePreview(): number {
  return useContext(TextScalePreviewContext);
}
