import type { SurfaceName } from '@/library/design/theme/colors';

export type GallerySectionName =
  'text' | 'buttons' | 'keys' | 'inputs' | 'rows' | 'boxes' | 'feedback' | 'navigation';

export type GalleryTextSize = 'normal' | 'largest';

export type GalleryComponentState = 'normal' | 'loading' | 'error' | 'disabled';

export interface GallerySettings {
  section: GallerySectionName;
  surface: SurfaceName;
  textSize: GalleryTextSize;
  componentState: GalleryComponentState;
}

export interface GallerySectionProps {
  componentState: GalleryComponentState;
}

export const GALLERY_SECTIONS: GallerySectionName[] = [
  'text',
  'buttons',
  'keys',
  'inputs',
  'rows',
  'boxes',
  'feedback',
  'navigation',
];

export const GALLERY_SURFACES: SurfaceName[] = ['paper', 'ink'];

export const GALLERY_TEXT_SIZES: GalleryTextSize[] = ['normal', 'largest'];

export const GALLERY_COMPONENT_STATES: GalleryComponentState[] = [
  'normal',
  'loading',
  'error',
  'disabled',
];

export const TEXT_SCALE: Record<GalleryTextSize, number> = {
  normal: 1,
  largest: 2,
};
