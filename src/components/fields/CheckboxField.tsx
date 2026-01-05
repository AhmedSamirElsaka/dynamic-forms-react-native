/**
 * Checkbox Field Component
 * Customizable checkbox field based on FieldType.CHECKBOX
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { BaseFieldComponentProps } from './FieldComponentProps';

export const CheckboxField: React.FC<BaseFieldComponentProps> = ({
  field,
  value = false,
  onChange,
  error,
  validation,
  featureFlags,
}) => {
  // Apply feature flags
  const isVisible = featureFlags?.visible !== false;
  const isEnabled = featureFlags?.enabled !== false;

  if (!isVisible) {
    return null;
  }

  const handleToggle = () => {
    if (isEnabled && onChange) {
      onChange(!value);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.checkboxContainer}
        onPress={handleToggle}
        disabled={!isEnabled}
        activeOpacity={0.7}
      >
        <View
          style={[
            styles.checkbox,
            value && styles.checkboxChecked,
            !isEnabled && styles.checkboxDisabled,
          ]}
        >
          {value && <Text style={styles.checkmark}>✓</Text>}
        </View>
        {field.label && (
          <Text style={[styles.label, !isEnabled && styles.labelDisabled]}>
            {field.label}
          </Text>
        )}
      </TouchableOpacity>
      {error && <Text style={styles.errorText}>{error}</Text>}
      {validation?.message && !error && (
        <Text style={styles.helperText}>{validation.message}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#ddd',
    borderRadius: 4,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  checkboxDisabled: {
    backgroundColor: '#f5f5f5',
    borderColor: '#ddd',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
  labelDisabled: {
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
