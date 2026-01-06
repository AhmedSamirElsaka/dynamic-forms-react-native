/**
 * Dynamic Form Component
 * Renders a form based on FormSchema using Formik for state management
 */

import React, { useState } from 'react';
import { Formik, FormikProps } from 'formik';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
} from 'react-native';
import type { FormSchema } from '../types/formSchema.types';
import { getFieldComponent } from './fields';
import type { BaseFieldComponentProps } from './fields/FieldComponentProps';
import { buildValidationSchema } from '../utils/validation';
import { getAllFields, getInitialValues } from '../utils/formSchema';
import { convertViewStyle, convertTextStyle } from '../utils/styling';
import { generateDemoData } from '../utils/demoData';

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

  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string>('');

  const handleSubmit = async (
    values: Record<string, any>,
    { setSubmitting }: { setSubmitting: (isSubmitting: boolean) => void },
  ) => {
    try {
      console.log('🟢 FormBuilder: Submitting form with values', values);

      // Check if submission should be prevented
      if (schema.submitBehavior?.preventSubmit) {
        console.log('🟢 FormBuilder: Submission prevented by submitBehavior');
        setSubmitting(false);
        return;
      }

      // Call the onSubmit handler
      // Formik already validates before calling this handler
      await onSubmit(values);

      // Handle success message
      if (schema.submitBehavior?.showSuccessMessage) {
        const message =
          schema.submitBehavior.successMessage ||
          'Form submitted successfully!';
        setSuccessMessage(message);
        setShowSuccessMessage(true);

        // Auto-hide success message after 3 seconds
        setTimeout(() => {
          setShowSuccessMessage(false);
        }, 3000);
      }
    } catch (error) {
      // If onSubmit throws an error, re-throw it so it can be handled by parent
      console.error('🟢 FormBuilder: Submit error', error);
      throw error;
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitPress = (formik: FormikProps<Record<string, any>>) => {
    // Check if confirmation is required
    if (schema.submitBehavior?.showConfirmation) {
      Alert.alert(
        'Confirm Submission',
        'Are you sure you want to submit this form?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Submit',
            onPress: () => {
              // Touch all fields to ensure validation errors are shown
              const allTouched: Record<string, any> = {};
              fields.forEach(field => {
                allTouched[field.name] = true;
              });
              formik.setTouched(allTouched, false);
              formik.handleSubmit();
            },
          },
        ],
      );
    } else {
      // Touch all fields to ensure validation errors are shown
      const allTouched: Record<string, any> = {};
      fields.forEach(field => {
        allTouched[field.name] = true;
      });
      formik.setTouched(allTouched, false);
      formik.handleSubmit();
    }
  };

  const renderField = (
    field: (typeof fields)[0],
    formik: FormikProps<Record<string, any>>,
  ) => {
    // Check field-level feature flags for visibility
    // If visible is explicitly false, don't render the field
    const isFieldVisible = field.featureFlags?.visible !== false;

    if (!isFieldVisible) {
      return null;
    }

    // Handle all fields (including REPEATER) using getFieldComponent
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
      styles: field.styles, // Pass dynamic styles from JSON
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
      {formik => {
        // Apply form-level dynamic styles
        const formContainerStyle = [
          styles.container,
          convertViewStyle(schema.styles?.container),
        ].filter(Boolean);
        const formTitleStyle = [
          styles.title,
          convertTextStyle(schema.styles?.title),
        ].filter(Boolean);

        return (
          <ScrollView
            style={formContainerStyle}
            contentContainerStyle={styles.content}
          >
            {schema.title && <Text style={formTitleStyle}>{schema.title}</Text>}

            {/* Fill Demo Data Button */}
            <TouchableOpacity
              style={styles.fillDemoButton}
              onPress={() => {
                const demoData = generateDemoData(schema);
                // Set all demo values
                Object.keys(demoData).forEach(key => {
                  formik.setFieldValue(key, demoData[key]);
                });
                // Clear any validation errors
                formik.setErrors({});
                formik.setTouched({});
              }}
            >
              <Text style={styles.fillDemoButtonText}>Fill Demo Data</Text>
            </TouchableOpacity>

            {schema.sections
              ? // Render sections
                schema.sections.map(section => {
                  // Check section-level feature flags for visibility
                  const isSectionVisible =
                    section.featureFlags?.visible !== false;

                  // Don't render section if hidden by feature flag
                  if (!isSectionVisible) {
                    return null;
                  }

                  // Filter fields based on visibility before rendering
                  const visibleFields = section.fields.filter(
                    field => field.featureFlags?.visible !== false,
                  );

                  // Don't render section if no visible fields
                  if (visibleFields.length === 0) {
                    return null;
                  }

                  // Apply section-level dynamic styles
                  const sectionContainerStyle = [
                    styles.section,
                    convertViewStyle(section.styles?.container),
                  ].filter(Boolean);
                  const sectionTitleStyle = [
                    styles.sectionTitle,
                    convertTextStyle(section.styles?.title),
                  ].filter(Boolean);
                  const sectionDescriptionStyle = [
                    styles.sectionDescription,
                    convertTextStyle(section.styles?.description),
                  ].filter(Boolean);

                  return (
                    <View key={section.id} style={sectionContainerStyle}>
                      {section.title && (
                        <Text style={sectionTitleStyle}>{section.title}</Text>
                      )}
                      {section.description && (
                        <Text style={sectionDescriptionStyle}>
                          {section.description}
                        </Text>
                      )}
                      {visibleFields.map(field => renderField(field, formik))}
                    </View>
                  );
                })
              : // Render fields at root level - filter by visibility
                fields
                  .filter(field => field.featureFlags?.visible !== false)
                  .map(field => renderField(field, formik))}

            {/* Submit Button - Check if submission is prevented */}
            {!schema.submitBehavior?.preventSubmit &&
              (() => {
                const submitButtonStyle = [
                  styles.submitButton,
                  convertViewStyle(schema.styles?.submitButton),
                  (formik.isSubmitting ||
                    (!formik.isValid && formik.submitCount > 0)) &&
                    styles.submitButtonDisabled,
                ].filter(Boolean);
                const submitButtonTextStyle = [
                  styles.submitButtonText,
                  convertTextStyle(schema.styles?.submitButton),
                ].filter(Boolean);

                return (
                  <TouchableOpacity
                    style={submitButtonStyle}
                    onPress={() => handleSubmitPress(formik)}
                    disabled={
                      formik.isSubmitting ||
                      (!formik.isValid && formik.submitCount > 0)
                    }
                  >
                    <Text style={submitButtonTextStyle}>
                      {formik.isSubmitting
                        ? schema.submittingButtonText || 'Submitting...'
                        : schema.submitButtonText || 'Submit'}
                    </Text>
                  </TouchableOpacity>
                );
              })()}

            {/* Success Message Modal */}
            <Modal
              visible={showSuccessMessage}
              transparent={true}
              animationType="fade"
              onRequestClose={() => setShowSuccessMessage(false)}
            >
              <View style={styles.modalOverlay}>
                <View style={styles.successModal}>
                  <Text style={styles.successIcon}>✓</Text>
                  <Text style={styles.successMessage}>{successMessage}</Text>
                  <TouchableOpacity
                    style={styles.successButton}
                    onPress={() => setShowSuccessMessage(false)}
                  >
                    <Text style={styles.successButtonText}>OK</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </Modal>

            {Object.keys(formik.errors).length > 0 &&
              formik.submitCount > 0 &&
              (() => {
                const errorSummaryStyle = [
                  styles.errorSummary,
                  convertViewStyle(schema.styles?.errorSummary),
                ].filter(Boolean);
                const errorSummaryTextStyle = [
                  styles.errorSummaryText,
                  convertTextStyle(schema.styles?.errorSummary),
                ].filter(Boolean);

                return (
                  <View style={errorSummaryStyle}>
                    <Text style={errorSummaryTextStyle}>
                      Please fix the {Object.keys(formik.errors).length} error
                      {Object.keys(formik.errors).length > 1 ? 's' : ''} above
                      before submitting
                    </Text>
                  </View>
                );
              })()}
          </ScrollView>
        );
      }}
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
  fillDemoButton: {
    backgroundColor: '#28a745',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  fillDemoButtonText: {
    color: '#fff',
    fontSize: 14,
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
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  successModal: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    minWidth: 280,
    maxWidth: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  successIcon: {
    fontSize: 48,
    color: '#28a745',
    marginBottom: 16,
  },
  successMessage: {
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  successButton: {
    backgroundColor: '#28a745',
    borderRadius: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
    minWidth: 100,
  },
  successButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});
