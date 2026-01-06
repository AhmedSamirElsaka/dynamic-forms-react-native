/**
 * Dynamic Styling Type Definitions
 * Defines the structure for config-driven styling from JSON
 */

import type { ViewStyle, TextStyle, ImageStyle } from 'react-native';

/**
 * React Native style properties that can be configured via JSON
 * Supports most common style properties
 */
export interface DynamicViewStyle {
  backgroundColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  borderTopLeftRadius?: number;
  borderTopRightRadius?: number;
  borderBottomLeftRadius?: number;
  borderBottomRightRadius?: number;
  padding?: number;
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
  paddingLeft?: number;
  paddingHorizontal?: number;
  paddingVertical?: number;
  margin?: number;
  marginTop?: number;
  marginRight?: number;
  marginBottom?: number;
  marginLeft?: number;
  marginHorizontal?: number;
  marginVertical?: number;
  width?: number | string;
  height?: number | string;
  minWidth?: number | string;
  minHeight?: number | string;
  maxWidth?: number | string;
  maxHeight?: number | string;
  flex?: number;
  flexDirection?: 'row' | 'column' | 'row-reverse' | 'column-reverse';
  justifyContent?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch' | 'baseline';
  alignSelf?:
    | 'auto'
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'stretch'
    | 'baseline';
  opacity?: number;
  shadowColor?: string;
  shadowOffset?: { width: number; height: number };
  shadowOpacity?: number;
  shadowRadius?: number;
  elevation?: number;
}

export interface DynamicTextStyle {
  color?: string;
  fontSize?: number;
  fontWeight?:
    | 'normal'
    | 'bold'
    | '100'
    | '200'
    | '300'
    | '400'
    | '500'
    | '600'
    | '700'
    | '800'
    | '900';
  fontStyle?: 'normal' | 'italic';
  textAlign?: 'auto' | 'left' | 'right' | 'center' | 'justify';
  textDecorationLine?:
    | 'none'
    | 'underline'
    | 'line-through'
    | 'underline line-through';
  textTransform?: 'none' | 'uppercase' | 'lowercase' | 'capitalize';
  letterSpacing?: number;
  lineHeight?: number;
  margin?: number;
  marginTop?: number;
  marginRight?: number;
  marginBottom?: number;
  marginLeft?: number;
  padding?: number;
  paddingTop?: number;
  paddingRight?: number;
  paddingBottom?: number;
  paddingLeft?: number;
}

/**
 * Field-level styling configuration
 */
export interface FieldStyleConfig {
  container?: DynamicViewStyle;
  label?: DynamicTextStyle;
  input?: DynamicViewStyle & DynamicTextStyle; // Input fields can have both
  error?: DynamicTextStyle;
  helper?: DynamicTextStyle;
}

/**
 * Section-level styling configuration
 */
export interface SectionStyleConfig {
  container?: DynamicViewStyle;
  title?: DynamicTextStyle;
  description?: DynamicTextStyle;
}

/**
 * Form-level styling configuration
 */
export interface FormStyleConfig {
  container?: DynamicViewStyle;
  title?: DynamicTextStyle;
  submitButton?: DynamicViewStyle & DynamicTextStyle;
  errorSummary?: DynamicViewStyle & DynamicTextStyle;
}
