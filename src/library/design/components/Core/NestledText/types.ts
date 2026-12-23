import { TextProps, TextStyle } from 'react-native';

import type { TextVariantName } from '../../../theme';

export type TextVariant = TextVariantName;

export interface NestledTextProps extends TextProps {
  variant?: TextVariant;
  color?: string;
  align?: TextStyle['textAlign'];
  alignVertical?: TextStyle['textAlignVertical'];
  fontWeight?: TextStyle['fontWeight'];
  textTransform?: TextStyle['textTransform'];
  numberOfLines?: number;
  lineHeight?: number;
  letterSpacing?: number;
  fontSize?: number;
  italic?: boolean;
}
