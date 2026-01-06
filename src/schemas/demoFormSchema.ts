/**
 * Demo Form Schema
 * A comprehensive example showcasing all field types with validation, feature flags, and dynamic styling
 *
 * This file demonstrates ALL possible options from src/types/:
 * - FormSchema, FieldType, FieldSchema, FormSection, SelectOption from formSchema.types.ts
 * - FeatureFlagConfig, SubmitBehaviorFlags from featureFlags.types.ts
 * - ValidationRule from validation.types.ts
 * - FieldStyleConfig, SectionStyleConfig, FormStyleConfig from styling.types.ts
 *
 * All options demonstrated:
 * - Validation: required, min, max, regex, message, repeaterMinItems, repeaterMaxItems
 * - FeatureFlags: visible, enabled
 * - SubmitBehavior: showConfirmation, showSuccessMessage, successMessage, preventSubmit
 * - Dynamic Styling: Form-level, Section-level, and Field-level styles from JSON
 */

import type { FormSchema } from '../types/formSchema.types';
import { FieldType } from '../types/formSchema.types';

export const demoFormSchema: FormSchema = {
  id: 'demo-user-registration-form',
  title: 'User Registration Form',
  // Form-level dynamic styling
  styles: {
    container: {
      backgroundColor: '#f8f9fa',
    },
    title: {
      color: '#2c3e50',
      fontSize: 28,
      fontWeight: 'bold',
      marginBottom: 30,
    },
    submitButton: {
      backgroundColor: '#007AFF',
      borderRadius: 10,
      padding: 8,
      color: '#ffffff',
      fontSize: 18,
      fontWeight: '600',
    },
    errorSummary: {
      backgroundColor: '#fee',
      borderColor: '#dc3545',
      borderWidth: 1,
      borderRadius: 8,
      padding: 16,
      color: '#dc3545',
      fontSize: 14,
    },
  },
  sections: [
    {
      id: 'personal-info',
      title: 'Personal Information',
      description: 'Please provide your personal details',
      // Section-level dynamic styling
      styles: {
        container: {
          backgroundColor: '#ffffff',
          borderRadius: 12,
          padding: 20,
          marginBottom: 24,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 3,
        },
        title: {
          color: '#34495e',
          fontSize: 22,
          fontWeight: '600',
          marginBottom: 12,
        },
        description: {
          color: '#7f8c8d',
          fontSize: 14,
          marginBottom: 20,
        },
      },
      fields: [
        {
          name: 'firstName',
          type: FieldType.TEXT,
          label: 'First Name',
          placeholder: 'Enter your first name',
          defaultValue: '',
          validation: {
            required: true,
            min: 2,
            max: 50,
            message: 'First name must be between 2 and 50 characters',
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
          // Field-level dynamic styling
          styles: {
            container: {
              marginBottom: 20,
            },
            label: {
              color: '#2c3e50',
              fontSize: 15,
              fontWeight: '600',
              marginBottom: 8,
            },
            input: {
              borderWidth: 2,
              borderColor: '#bdc3c7',
              borderRadius: 8,
              padding: 14,
              fontSize: 16,
              backgroundColor: '#ffffff',
            },
            error: {
              color: '#e74c3c',
              fontSize: 12,
              marginTop: 6,
            },
          },
        },
        {
          name: 'lastName',
          type: FieldType.TEXT,
          label: 'Last Name',
          placeholder: 'Enter your last name',
          defaultValue: '',
          validation: {
            required: true,
            min: 2,
            max: 50,
            message: 'Last name must be between 2 and 50 characters',
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
        },
        {
          name: 'email',
          type: FieldType.EMAIL,
          label: 'Email Address',
          placeholder: 'your.email@example.com',
          defaultValue: '',
          validation: {
            required: true,
            regex: '^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$',
            message: 'Please enter a valid email address',
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
          // Field-level dynamic styling with different colors
          styles: {
            label: {
              color: '#3498db',
              fontWeight: '600',
            },
            input: {
              borderColor: '#3498db',
              borderWidth: 2,
              borderRadius: 8,
            },
          },
        },
        {
          name: 'phone',
          type: FieldType.TEXT,
          label: 'Phone Number',
          placeholder: '+1 (555) 123-4567',
          defaultValue: '',
          validation: {
            required: false,
            regex:
              '^[\\+]?[(]?[0-9]{3}[)]?[-\\s\\.]?[0-9]{3}[-\\s\\.]?[0-9]{4,6}$',
            message: 'Please enter a valid phone number',
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
        },
        {
          name: 'password',
          type: FieldType.TEXT,
          label: 'Password',
          placeholder: 'Enter your password',
          defaultValue: '',
          validation: {
            required: true,
            min: 8,
            max: 50,
            regex: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d@$!%*?&]{8,}$',
            message:
              'Password must be 8-50 characters with uppercase, lowercase, and number',
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
        },
        {
          name: 'hiddenField',
          type: FieldType.TEXT,
          label: 'Hidden Field (not visible)',
          placeholder: 'This field is hidden',
          defaultValue: 'hidden value',
          validation: {
            required: false,
          },
          featureFlags: {
            visible: false, // Field is hidden
            enabled: false,
          },
        },
        {
          name: 'disabledField',
          type: FieldType.TEXT,
          label: 'Disabled Field (visible but disabled)',
          placeholder: 'This field is disabled',
          defaultValue: 'Cannot edit this',
          validation: {
            required: false,
          },
          featureFlags: {
            visible: true, // Field is visible
            enabled: false, // But disabled
          },
        },
        {
          name: 'age',
          type: FieldType.NUMBER,
          label: 'Age',
          placeholder: 'Enter your age',
          defaultValue: undefined,
          validation: {
            required: true,
            min: 18,
            max: 120,
            message: 'Age must be between 18 and 120',
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
        },
        {
          name: 'salary',
          type: FieldType.NUMBER,
          label: 'Expected Salary (Optional)',
          placeholder: 'Enter expected salary',
          defaultValue: undefined,
          validation: {
            required: false,
            min: 0,
            max: 1000000,
            message: 'Salary must be between 0 and 1,000,000',
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
        },
      ],
    },
    {
      id: 'preferences',
      title: 'Preferences',
      description: 'Tell us about your preferences',
      // Section-level styling with different theme
      styles: {
        container: {
          backgroundColor: '#ecf0f1',
          borderRadius: 10,
          padding: 18,
          marginBottom: 24,
        },
        title: {
          color: '#27ae60',
          fontSize: 20,
          fontWeight: '600',
        },
        description: {
          color: '#95a5a6',
          fontSize: 13,
        },
      },
      fields: [
        {
          name: 'country',
          type: FieldType.SELECT,
          label: 'Country',
          placeholder: 'Select your country',
          options: [
            { label: 'United States', value: 'US' },
            { label: 'Canada', value: 'CA' },
            { label: 'United Kingdom', value: 'UK' },
            { label: 'Australia', value: 'AU' },
            { label: 'Germany', value: 'DE' },
            { label: 'France', value: 'FR' },
            { label: 'Japan', value: 'JP' },
          ],
          defaultValue: '',
          validation: {
            required: true,
            message: 'Please select a country',
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
          // Styled select field
          styles: {
            label: {
              color: '#27ae60',
              fontWeight: '600',
            },
            input: {
              borderColor: '#27ae60',
              borderWidth: 2,
            },
          },
        },
        {
          name: 'language',
          type: FieldType.SELECT,
          label: 'Preferred Language',
          placeholder: 'Select your language',
          options: [
            { label: 'English', value: 'en' },
            { label: 'Spanish', value: 'es' },
            { label: 'French', value: 'fr' },
            { label: 'German', value: 'de' },
            { label: 'Japanese', value: 'ja' },
          ],
          defaultValue: 'en',
          validation: {
            required: true,
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
        },
        {
          name: 'newsletter',
          type: FieldType.CHECKBOX,
          label: 'Subscribe to Newsletter',
          defaultValue: false,
          validation: {
            required: false,
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
        },
        {
          name: 'termsAccepted',
          type: FieldType.CHECKBOX,
          label: 'I accept the Terms and Conditions',
          defaultValue: false,
          validation: {
            required: true,
            message: 'You must accept the terms and conditions',
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
          // Styled checkbox field
          styles: {
            label: {
              color: '#e67e22',
              fontWeight: '500',
            },
          },
        },
      ],
      featureFlags: {
        visible: true,
      },
    },
    {
      id: 'work-experience',
      title: 'Work Experience',
      description: 'Add your work experience (optional)',
      // Section-level styling
      styles: {
        container: {
          backgroundColor: '#fff5f5',
          borderRadius: 12,
          padding: 20,
          borderWidth: 1,
          borderColor: '#ffcccc',
        },
        title: {
          color: '#c0392b',
          fontSize: 20,
          fontWeight: '600',
        },
      },
      fields: [
        {
          name: 'workHistory',
          type: FieldType.REPEATER,
          label: 'Work Experience',
          repeatedFields: [
            {
              name: 'company',
              type: FieldType.TEXT,
              label: 'Company Name',
              placeholder: 'Company name',
              validation: {
                required: true,
                min: 2,
              },
            },
            {
              name: 'position',
              type: FieldType.TEXT,
              label: 'Position',
              placeholder: 'Job title',
              validation: {
                required: true,
              },
            },
            {
              name: 'years',
              type: FieldType.NUMBER,
              label: 'Years of Experience',
              placeholder: 'Years',
              validation: {
                required: true,
                min: 0,
                max: 50,
              },
            },
            {
              name: 'description',
              type: FieldType.TEXT,
              label: 'Description',
              placeholder: 'Job description',
              validation: {
                required: false,
                min: 10,
                max: 500,
                message: 'Description must be between 10 and 500 characters',
              },
            },
            {
              name: 'startDate',
              type: FieldType.TEXT,
              label: 'Start Date (YYYY-MM-DD)',
              placeholder: '2024-01-01',
              validation: {
                required: true,
                regex: '^\\d{4}-\\d{2}-\\d{2}$',
                message: 'Please enter a valid date in YYYY-MM-DD format',
              },
            },
          ],
          validation: {
            repeaterMinItems: 2,
            repeaterMaxItems: 4,
            message: 'You can add up to 10 work experiences',
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
        },
      ],
    },
  ],
  submitButtonText: 'Submit',
  submittingButtonText: 'Submitting...',
  submitBehavior: {
    showConfirmation: true,
    showSuccessMessage: true,
    successMessage:
      'Thank you for registering! Your account has been created successfully.',
    preventSubmit: false,
  },
};
