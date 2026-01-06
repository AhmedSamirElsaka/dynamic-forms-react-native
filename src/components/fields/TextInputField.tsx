/**
 * Text Input Field Component
 * Unified component for TEXT, NUMBER, and EMAIL field types
 */

import React from 'react';
import { TextInput, Text, View, StyleSheet } from 'react-native';
import type { BaseFieldComponentProps } from './FieldComponentProps';
import { FieldType } from '../../types/formSchema.types';
import { convertViewStyle, convertTextStyle } from '../../utils/styling';

export const TextInputField: React.FC<BaseFieldComponentProps> = ({
  field,
  value,
  onChange,
  error,
  validation,
  featureFlags,
  styles: dynamicStyles,
}) => {
  // Apply feature flags
  const isVisible = featureFlags?.visible !== false;
  const isEnabled = featureFlags?.enabled !== false;

  if (!isVisible) {
    return null;
  }

  // Determine input props based on field type
  const isNumberType = field.type === FieldType.NUMBER;
  const isEmailType = field.type === FieldType.EMAIL;

  // Get keyboard type
  const keyboardType = isNumberType
    ? 'numeric'
    : isEmailType
    ? 'email-address'
    : 'default';

  // Handle value conversion and display
  const displayValue =
    value !== undefined && value !== null ? String(value) : '';

  // Handle text change with type-specific logic
  const handleChangeText = (text: string) => {
    if (!onChange) return;

    if (isNumberType) {
      // For number type, convert to number or undefined
      const numValue = text === '' ? undefined : Number(text);
      if (!isNaN(numValue as number) || text === '') {
        onChange(numValue);
      }
    } else {
      // For text and email types, pass string as-is
      onChange(text);
    }
  };

  // Apply dynamic styles from JSON
  const containerStyle = [
    styles.container,
    convertViewStyle(dynamicStyles?.container),
  ].filter(Boolean);
  const labelStyle = [
    styles.label,
    convertTextStyle(dynamicStyles?.label),
  ].filter(Boolean);
  const inputStyle = [
    styles.input,
    convertViewStyle(dynamicStyles?.input),
    convertTextStyle(dynamicStyles?.input),
    error && styles.inputError,
    !isEnabled && styles.inputDisabled,
  ].filter(Boolean);
  const errorStyle = [
    styles.errorText,
    convertTextStyle(dynamicStyles?.error),
  ].filter(Boolean);
  const helperStyle = [
    styles.helperText,
    convertTextStyle(dynamicStyles?.helper),
  ].filter(Boolean);

  return (
    <View style={containerStyle}>
      {field.label && <Text style={labelStyle}>{field.label}</Text>}
      <TextInput
        style={inputStyle}
        value={displayValue}
        onChangeText={handleChangeText}
        placeholder={field.placeholder}
        editable={isEnabled}
        keyboardType={keyboardType}
        autoCapitalize={
          isEmailType || field.type === FieldType.TEXT ? 'none' : undefined
        }
        autoCorrect={false}
        autoComplete={isEmailType ? 'email' : undefined}
      />
      {error && <Text style={errorStyle}>{error}</Text>}
      {validation?.message && !error && (
        <Text style={helperStyle}>{validation.message}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#dc3545',
  },
  inputDisabled: {
    backgroundColor: '#f5f5f5',
    color: '#999',
  },
  errorText: {
    color: '#dc3545',
    fontSize: 12,
    marginTop: 4,
  },
  helperText: {
    color: '#666',
    fontSize: 12,
    marginTop: 4,
  },
});
