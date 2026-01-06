/**
 * Repeater Field Component
 * Handles dynamic arrays of nested fields using Formik's FieldArray
 */

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FieldArray, useFormikContext } from 'formik';
import type { BaseFieldComponentProps } from './FieldComponentProps';
import { getFieldComponent } from './index';

export const RepeaterField: React.FC<BaseFieldComponentProps> = ({
  field,
  error,
  validation,
  featureFlags,
}) => {
  const formik = useFormikContext<Record<string, any>>();

  // Apply feature flags
  const isVisible = featureFlags?.visible !== false;
  const isEnabled = featureFlags?.enabled !== false;

  if (!isVisible) {
    return null;
  }

  const items = formik.values[field.name] || [];
  const minItems = validation?.repeaterMinItems ?? 0;
  const maxItems = validation?.repeaterMaxItems;
  const canAdd = !maxItems || items.length < maxItems;
  const canRemove = items.length > minItems;

  return (
    <FieldArray name={field.name}>
      {arrayHelpers => (
        <View style={styles.container}>
          {field.label && <Text style={styles.label}>{field.label}</Text>}

          {items.map((item: any, index: number) => (
            <View key={index} style={styles.item}>
              <View style={styles.itemHeader}>
                <Text style={styles.itemTitle}>
                  {field.label || 'Item'} {index + 1}
                </Text>
                {canRemove && (
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => {
                      if (isEnabled) {
                        arrayHelpers.remove(index);
                      }
                    }}
                    disabled={!isEnabled}
                  >
                    <Text style={styles.removeButtonText}>Remove</Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* Render nested fields for this repeater item */}
              {field.repeatedFields?.map(nestedField => {
                const NestedFieldComponent = getFieldComponent(
                  nestedField.type,
                );
                const nestedFieldPath = `${field.name}.${index}.${nestedField.name}`;
                const nestedValue =
                  formik.values[field.name]?.[index]?.[nestedField.name];

                // Get error for nested field
                const itemErrors = (formik.errors[field.name] as any)?.[index];
                const nestedErrorMessage = itemErrors?.[nestedField.name]
                  ? String(itemErrors[nestedField.name])
                  : undefined;

                const nestedProps: BaseFieldComponentProps = {
                  field: nestedField,
                  value: nestedValue,
                  onChange: (value: any) => {
                    formik.setFieldValue(nestedFieldPath, value);
                  },
                  error: nestedErrorMessage,
                  validation: nestedField.validation,
                  featureFlags: nestedField.featureFlags,
                };

                return (
                  <View key={nestedField.name} style={styles.nestedField}>
                    <NestedFieldComponent {...nestedProps} />
                  </View>
                );
              })}
            </View>
          ))}

          {canAdd && (
            <TouchableOpacity
              style={[styles.addButton, !isEnabled && styles.addButtonDisabled]}
              onPress={() => {
                if (isEnabled) {
                  const newItem =
                    field.repeatedFields?.reduce((acc, f) => {
                      acc[f.name] =
                        f.defaultValue !== undefined ? f.defaultValue : '';
                      return acc;
                    }, {} as Record<string, any>) || {};

                  console.log('🟢 RepeaterField: New item', newItem);
                  arrayHelpers.push(newItem);
                }
              }}
              disabled={!isEnabled}
            >
              <Text style={styles.addButtonText}>+ Add Item</Text>
            </TouchableOpacity>
          )}

          {error && <Text style={styles.errorText}>{error}</Text>}
          {validation?.message && !error && (
            <Text style={styles.helperText}>{validation.message}</Text>
          )}
        </View>
      )}
    </FieldArray>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 12,
    color: '#333',
  },
  item: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#fafafa',
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  removeButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 4,
    backgroundColor: '#dc3545',
  },
  removeButtonText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '500',
  },
  nestedField: {
    marginBottom: 8,
  },
  addButton: {
    borderWidth: 1,
    borderColor: '#007AFF',
    borderStyle: 'dashed',
    borderRadius: 4,
    padding: 12,
    alignItems: 'center',
    backgroundColor: '#f0f7ff',
  },
  addButtonDisabled: {
    borderColor: '#ccc',
    backgroundColor: '#f5f5f5',
  },
  addButtonText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '500',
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
