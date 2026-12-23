import { useContext } from 'react';

import { SurfaceContext } from './SurfaceProvider';
import type { SurfaceColors } from '../theme/colors';

export function useSurface(): SurfaceColors {
  return useContext(SurfaceContext);
}
