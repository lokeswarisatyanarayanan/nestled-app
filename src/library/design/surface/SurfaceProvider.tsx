import React, { createContext } from 'react';

import { surfaceColors, type SurfaceColors, type SurfaceName } from '../theme/colors';

export const SurfaceContext = createContext<SurfaceColors>(surfaceColors.paper);

interface SurfaceProviderProps {
  surface: SurfaceName;
  children: React.ReactNode;
}

export function SurfaceProvider({ surface, children }: SurfaceProviderProps) {
  return (
    <SurfaceContext.Provider value={surfaceColors[surface]}>{children}</SurfaceContext.Provider>
  );
}
