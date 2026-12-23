export type IllustrationType = 'welcome' | 'list' | 'inventory';

export interface OnboardingSlide {
  id: string;
  title: string;
  subtitle: string;
  illustrationType: IllustrationType;
}
