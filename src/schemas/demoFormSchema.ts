/**
 * Demo Form Schema
 * A comprehensive example showcasing all field types with validation and feature flags
 */

import type { FormSchema } from '../types/formSchema.types';
import { FieldType } from '../types/formSchema.types';

export const demoFormSchema: FormSchema = {
  id: 'demo-user-registration-form',
  title: 'User Registration Form',
  sections: [
    {
      id: 'personal-info',
      title: 'Personal Information',
      description: 'Please provide your personal details',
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
        },
        {
          name: 'age',
          type: FieldType.NUMBER,
          label: 'Age',
          placeholder: 'Enter your age',
          defaultValue: 0,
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
      ],
    },
    {
      id: 'preferences',
      title: 'Preferences',
      description: 'Tell us about your preferences',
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
        },
      ],
    },
    {
      id: 'work-experience',
      title: 'Work Experience',
      description: 'Add your work experience (optional)',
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
                max: 500,
              },
            },
          ],
          validation: {
            repeaterMinItems: 2,
            repeaterMaxItems: 10,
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
};

/**
 * Simplified demo schema with fields at root level (no sections)
 */
export const simpleDemoSchema: FormSchema = {
  id: 'simple-contact-form',
  title: 'Contact Form',
  fields: [
    {
      name: 'name',
      type: FieldType.TEXT,
      label: 'Full Name',
      placeholder: 'Enter your full name',
      validation: {
        required: true,
        min: 3,
        message: 'Name must be at least 3 characters',
      },
      featureFlags: {
        visible: true,
        enabled: true,
      },
    },
    {
      name: 'contactEmail',
      type: FieldType.EMAIL,
      label: 'Email',
      placeholder: 'your@email.com',
      validation: {
        required: true,
        message: 'Valid email is required',
      },
      featureFlags: {
        visible: true,
        enabled: true,
      },
    },
    {
      name: 'subject',
      type: FieldType.SELECT,
      label: 'Subject',
      options: [
        { label: 'General Inquiry', value: 'general' },
        { label: 'Support', value: 'support' },
        { label: 'Sales', value: 'sales' },
        { label: 'Feedback', value: 'feedback' },
      ],
      validation: {
        required: true,
      },
      featureFlags: {
        visible: true,
        enabled: true,
      },
    },
    {
      name: 'message',
      type: FieldType.TEXT,
      label: 'Message',
      placeholder: 'Enter your message',
      validation: {
        required: true,
        min: 10,
        max: 1000,
        message: 'Message must be between 10 and 1000 characters',
      },
      featureFlags: {
        visible: true,
        enabled: true,
      },
    },
  ],
  submitButtonText: 'Send Message',
  submittingButtonText: 'Sending...',
};

/**
 * Demo schema with feature flags showcasing conditional visibility/enabling
 */
export const featureFlagDemoSchema: FormSchema = {
  id: 'feature-flag-demo',
  title: 'Feature Flag Demo',
  sections: [
    {
      id: 'basic-fields',
      title: 'Basic Fields',
      fields: [
        {
          name: 'username',
          type: FieldType.TEXT,
          label: 'Username',
          placeholder: 'Choose a username',
          validation: {
            required: true,
            min: 3,
            max: 20,
          },
          featureFlags: {
            visible: true,
            enabled: true,
          },
        },
        {
          name: 'premiumFeature',
          type: FieldType.CHECKBOX,
          label: 'Enable Premium Features',
          defaultValue: false,
          // This field might be conditionally visible based on user subscription
          featureFlags: {
            visible: false, // Hidden by default, can be shown based on user status
            enabled: false,
          },
        },
        {
          name: 'optionalField',
          type: FieldType.TEXT,
          label: 'Optional Information',
          placeholder: 'This field is disabled',
          featureFlags: {
            visible: true,
            enabled: false, // Visible but disabled
          },
        },
      ],
    },
  ],
  submitButtonText: 'Submit',
  submittingButtonText: 'Submitting...',
};
