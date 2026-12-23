import type { ViewStyle } from 'react-native';

export interface Family {
  id: string;
  name: string;
  tag?: string;
}

export interface AppHeaderProps {
  currentFamily?: Family;
  families?: Family[];
  onFamilyChange?: (family: Family) => void;
  onProfilePress?: () => void;
  profileInitials?: string;
  profileColor?: string;
  style?: ViewStyle;
}
