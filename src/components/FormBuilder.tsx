/**
 * Dynamic Form Component
 * Renders a form based on FormSchema using Formik for state management
 */

import React from 'react';
import { Formik, FormikProps, FieldArray } from 'formik';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import type { FormSchema } from '../types/formSchema.types';
import { FieldType } from '../types/formSchema.types';
import { getFieldComponent } from './fields';
import type { BaseFieldComponentProps } from './fields/FieldComponentProps';
import { buildValidationSchema } from '../utils/validation';
import { getAllFields, getInitialValues } from '../utils/formSchema';

export interface FormBuilderProps {
  schema: FormSchema;
  onSubmit: (values: Record<string, any>) => void | Promise<void>;
}

export const FormBuilder: React.FC<FormBuilderProps> = ({
  schema,
  onSubmit,
}) => {
  const fields = getAllFields(schema);
  const validationSchema = buildValidationSchema(fields);
  const defaultInitialValues = getInitialValues(schema);
  const formInitialValues = defaultInitialValues;

  const handleSubmit = async (
    values: Record<string, any>,
    { setSubmitting }: { setSubmitting: (isSubmitting: boolean) => void },
  ) => {
    try {
      // Call the onSubmit handler
      // Formik already validates before calling this handler
      await onSubmit(values);
    } catch (error) {
      // If onSubmit throws an error, re-throw it so it can be handled by parent
      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  const renderField = (
    field: (typeof fields)[0],
    formik: FormikProps<Record<string, any>>,
  ) => {
    // Handle REPEATER fields directly using Formik FieldArray
    if (field.type === FieldType.REPEATER) {
      const items = formik.values[field.name] || [];
      const minItems = field.validation?.repeaterMinItems ?? 0;
      const maxItems = field.validation?.repeaterMaxItems;
      const canAdd = !maxItems || items.length < maxItems;
      const canRemove = items.length > minItems;

      return (
        <FieldArray key={field.name} name={field.name}>
          {arrayHelpers => (
            <View style={styles.repeaterContainer}>
              {field.label && (
                <Text style={styles.repeaterLabel}>{field.label}</Text>
              )}

              {items.map((item: any, index: number) => (
                <View key={index} style={styles.repeaterItem}>
                  <View style={styles.repeaterItemHeader}>
                    <Text style={styles.repeaterItemTitle}>
                      {field.label || 'Item'} {index + 1}
                    </Text>
                    {canRemove && (
                      <TouchableOpacity
                        style={styles.removeButton}
                        onPress={() => arrayHelpers.remove(index)}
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
                    const itemErrors = (formik.errors[field.name] as any)?.[
                      index
                    ];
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
                  style={styles.addButton}
                  onPress={() => {
                    const newItem =
                      field.repeatedFields?.reduce((acc, f) => {
                        acc[f.name] =
                          f.defaultValue !== undefined ? f.defaultValue : '';
                        return acc;
                      }, {} as Record<string, any>) || {};
                    arrayHelpers.push(newItem);
                  }}
                >
                  <Text style={styles.addButtonText}>+ Add Item</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </FieldArray>
      );
    }

    // Handle regular fields (TEXT, NUMBER, EMAIL, SELECT, CHECKBOX)
    const FieldComponent = getFieldComponent(field.type);
    const fieldValue = formik.values[field.name];
    const fieldError = formik.touched[field.name] && formik.errors[field.name];
    const errorMessage = fieldError ? String(fieldError) : undefined;

    const fieldProps: BaseFieldComponentProps = {
      field,
      value: fieldValue,
      onChange: (value: any) => {
        formik.setFieldValue(field.name, value);
        if (formik.errors[field.name]) {
          formik.setFieldTouched(field.name, true);
        }
      },
      error: errorMessage,
      validation: field.validation,
      featureFlags: field.featureFlags,
    };

    return <FieldComponent key={field.name} {...fieldProps} />;
  };

  return (
    <Formik
      initialValues={formInitialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
      enableReinitialize
    >
      {formik => (
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
        >
          {schema.title && <Text style={styles.title}>{schema.title}</Text>}

          {schema.sections
            ? // Render sections
              schema.sections.map(section => (
                <View key={section.id} style={styles.section}>
                  {section.title && (
                    <Text style={styles.sectionTitle}>{section.title}</Text>
                  )}
                  {section.description && (
                    <Text style={styles.sectionDescription}>
                      {section.description}
                    </Text>
                  )}
                  {section.fields.map(field => renderField(field, formik))}
                </View>
              ))
            : // Render fields at root level
              fields.map(field => renderField(field, formik))}

          <TouchableOpacity
            style={[
              styles.submitButton,
              (formik.isSubmitting ||
                (!formik.isValid && formik.submitCount > 0)) &&
                styles.submitButtonDisabled,
            ]}
            onPress={() => {
              // Touch all fields to ensure validation errors are shown
              const allTouched: Record<string, any> = {};
              fields.forEach(field => {
                allTouched[field.name] = true;
              });

              console.log('🟢 FormBuilder: All Touched', allTouched);
              formik.setTouched(allTouched, true);

              formik.handleSubmit();
            }}
            disabled={formik.isSubmitting}
          >
            <Text style={styles.submitButtonText}>
              {formik.isSubmitting
                ? schema.submittingButtonText || 'Submitting...'
                : schema.submitButtonText || 'Submit'}
            </Text>
          </TouchableOpacity>

          {Object.keys(formik.errors).length > 0 && formik.submitCount > 0 && (
            <View style={styles.errorSummary}>
              <Text style={styles.errorSummaryText}>
                Please fix the {Object.keys(formik.errors).length} error
                {Object.keys(formik.errors).length > 1 ? 's' : ''} above before
                submitting
              </Text>
            </View>
          )}
        </ScrollView>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    color: '#333',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  sectionDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  submitButtonDisabled: {
    backgroundColor: '#ccc',
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  errorSummary: {
    backgroundColor: '#fee',
    borderRadius: 4,
    padding: 12,
    marginTop: 16,
  },
  errorSummaryText: {
    color: '#dc3545',
    fontSize: 14,
  },
  repeaterContainer: {
    marginBottom: 16,
  },
  repeaterLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 12,
    color: '#333',
  },
  repeaterItem: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 12,
    marginBottom: 12,
    backgroundColor: '#fafafa',
  },
  repeaterItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  repeaterItemTitle: {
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
  addButtonText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '500',
  },
});
