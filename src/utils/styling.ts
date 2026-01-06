/**
 * Styling Utilities
 * Converts dynamic style configs from JSON to React Native styles
 */

import type { ViewStyle, TextStyle, DimensionValue } from 'react-native';
import type {
  DynamicViewStyle,
  DynamicTextStyle,
} from '../types/styling.types';

/**
 * Converts DynamicViewStyle to React Native ViewStyle
 */
export const convertViewStyle = (
  dynamicStyle?: DynamicViewStyle,
): ViewStyle | undefined => {
  if (!dynamicStyle) return undefined;

  const style: ViewStyle = {};

  if (dynamicStyle.backgroundColor !== undefined) {
    style.backgroundColor = dynamicStyle.backgroundColor;
  }
  if (dynamicStyle.borderColor !== undefined) {
    style.borderColor = dynamicStyle.borderColor;
  }
  if (dynamicStyle.borderWidth !== undefined) {
    style.borderWidth = dynamicStyle.borderWidth;
  }
  if (dynamicStyle.borderRadius !== undefined) {
    style.borderRadius = dynamicStyle.borderRadius;
  }
  if (dynamicStyle.borderTopLeftRadius !== undefined) {
    style.borderTopLeftRadius = dynamicStyle.borderTopLeftRadius;
  }
  if (dynamicStyle.borderTopRightRadius !== undefined) {
    style.borderTopRightRadius = dynamicStyle.borderTopRightRadius;
  }
  if (dynamicStyle.borderBottomLeftRadius !== undefined) {
    style.borderBottomLeftRadius = dynamicStyle.borderBottomLeftRadius;
  }
  if (dynamicStyle.borderBottomRightRadius !== undefined) {
    style.borderBottomRightRadius = dynamicStyle.borderBottomRightRadius;
  }
  if (dynamicStyle.padding !== undefined) {
    style.padding = dynamicStyle.padding;
  }
  if (dynamicStyle.paddingTop !== undefined) {
    style.paddingTop = dynamicStyle.paddingTop;
  }
  if (dynamicStyle.paddingRight !== undefined) {
    style.paddingRight = dynamicStyle.paddingRight;
  }
  if (dynamicStyle.paddingBottom !== undefined) {
    style.paddingBottom = dynamicStyle.paddingBottom;
  }
  if (dynamicStyle.paddingLeft !== undefined) {
    style.paddingLeft = dynamicStyle.paddingLeft;
  }
  if (dynamicStyle.paddingHorizontal !== undefined) {
    style.paddingHorizontal = dynamicStyle.paddingHorizontal;
  }
  if (dynamicStyle.paddingVertical !== undefined) {
    style.paddingVertical = dynamicStyle.paddingVertical;
  }
  if (dynamicStyle.margin !== undefined) {
    style.margin = dynamicStyle.margin;
  }
  if (dynamicStyle.marginTop !== undefined) {
    style.marginTop = dynamicStyle.marginTop;
  }
  if (dynamicStyle.marginRight !== undefined) {
    style.marginRight = dynamicStyle.marginRight;
  }
  if (dynamicStyle.marginBottom !== undefined) {
    style.marginBottom = dynamicStyle.marginBottom;
  }
  if (dynamicStyle.marginLeft !== undefined) {
    style.marginLeft = dynamicStyle.marginLeft;
  }
  if (dynamicStyle.marginHorizontal !== undefined) {
    style.marginHorizontal = dynamicStyle.marginHorizontal;
  }
  if (dynamicStyle.marginVertical !== undefined) {
    style.marginVertical = dynamicStyle.marginVertical;
  }
  if (dynamicStyle.width !== undefined) {
    style.width = dynamicStyle.width as DimensionValue;
  }
  if (dynamicStyle.height !== undefined) {
    style.height = dynamicStyle.height as DimensionValue;
  }
  if (dynamicStyle.minWidth !== undefined) {
    style.minWidth = dynamicStyle.minWidth as DimensionValue;
  }
  if (dynamicStyle.minHeight !== undefined) {
    style.minHeight = dynamicStyle.minHeight as DimensionValue;
  }
  if (dynamicStyle.maxWidth !== undefined) {
    style.maxWidth = dynamicStyle.maxWidth as DimensionValue;
  }
  if (dynamicStyle.maxHeight !== undefined) {
    style.maxHeight = dynamicStyle.maxHeight as DimensionValue;
  }
  if (dynamicStyle.flex !== undefined) {
    style.flex = dynamicStyle.flex;
  }
  if (dynamicStyle.flexDirection !== undefined) {
    style.flexDirection = dynamicStyle.flexDirection;
  }
  if (dynamicStyle.justifyContent !== undefined) {
    style.justifyContent = dynamicStyle.justifyContent;
  }
  if (dynamicStyle.alignItems !== undefined) {
    style.alignItems = dynamicStyle.alignItems;
  }
  if (dynamicStyle.alignSelf !== undefined) {
    style.alignSelf = dynamicStyle.alignSelf;
  }
  if (dynamicStyle.opacity !== undefined) {
    style.opacity = dynamicStyle.opacity;
  }
  if (dynamicStyle.shadowColor !== undefined) {
    style.shadowColor = dynamicStyle.shadowColor;
  }
  if (dynamicStyle.shadowOffset !== undefined) {
    style.shadowOffset = dynamicStyle.shadowOffset;
  }
  if (dynamicStyle.shadowOpacity !== undefined) {
    style.shadowOpacity = dynamicStyle.shadowOpacity;
  }
  if (dynamicStyle.shadowRadius !== undefined) {
    style.shadowRadius = dynamicStyle.shadowRadius;
  }
  if (dynamicStyle.elevation !== undefined) {
    style.elevation = dynamicStyle.elevation;
  }

  return Object.keys(style).length > 0 ? style : undefined;
};

/**
 * Converts DynamicTextStyle to React Native TextStyle
 */
export const convertTextStyle = (
  dynamicStyle?: DynamicTextStyle,
): TextStyle | undefined => {
  if (!dynamicStyle) return undefined;

  const style: TextStyle = {};

  if (dynamicStyle.color !== undefined) {
    style.color = dynamicStyle.color;
  }
  if (dynamicStyle.fontSize !== undefined) {
    style.fontSize = dynamicStyle.fontSize;
  }
  if (dynamicStyle.fontWeight !== undefined) {
    style.fontWeight = dynamicStyle.fontWeight;
  }
  if (dynamicStyle.fontStyle !== undefined) {
    style.fontStyle = dynamicStyle.fontStyle;
  }
  if (dynamicStyle.textAlign !== undefined) {
    style.textAlign = dynamicStyle.textAlign;
  }
  if (dynamicStyle.textDecorationLine !== undefined) {
    style.textDecorationLine = dynamicStyle.textDecorationLine;
  }
  if (dynamicStyle.textTransform !== undefined) {
    style.textTransform = dynamicStyle.textTransform;
  }
  if (dynamicStyle.letterSpacing !== undefined) {
    style.letterSpacing = dynamicStyle.letterSpacing;
  }
  if (dynamicStyle.lineHeight !== undefined) {
    style.lineHeight = dynamicStyle.lineHeight;
  }
  if (dynamicStyle.margin !== undefined) {
    style.margin = dynamicStyle.margin;
  }
  if (dynamicStyle.marginTop !== undefined) {
    style.marginTop = dynamicStyle.marginTop;
  }
  if (dynamicStyle.marginRight !== undefined) {
    style.marginRight = dynamicStyle.marginRight;
  }
  if (dynamicStyle.marginBottom !== undefined) {
    style.marginBottom = dynamicStyle.marginBottom;
  }
  if (dynamicStyle.marginLeft !== undefined) {
    style.marginLeft = dynamicStyle.marginLeft;
  }
  if (dynamicStyle.padding !== undefined) {
    style.padding = dynamicStyle.padding;
  }
  if (dynamicStyle.paddingTop !== undefined) {
    style.paddingTop = dynamicStyle.paddingTop;
  }
  if (dynamicStyle.paddingRight !== undefined) {
    style.paddingRight = dynamicStyle.paddingRight;
  }
  if (dynamicStyle.paddingBottom !== undefined) {
    style.paddingBottom = dynamicStyle.paddingBottom;
  }
  if (dynamicStyle.paddingLeft !== undefined) {
    style.paddingLeft = dynamicStyle.paddingLeft;
  }

  return Object.keys(style).length > 0 ? style : undefined;
};

/**
 * Merges base styles with dynamic styles
 */
export const mergeStyles = <T extends ViewStyle | TextStyle>(
  baseStyle: T,
  dynamicStyle?: ViewStyle | TextStyle,
): T => {
  if (!dynamicStyle) return baseStyle;
  return { ...baseStyle, ...dynamicStyle } as T;
};
