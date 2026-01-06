/**
 * Demo Data Generator
 * Generates sample data for form fields based on field type and configuration
 */

import type { FormSchema, FieldSchema } from '../types/formSchema.types';
import { FieldType } from '../types/formSchema.types';
import { getAllFields } from './formSchema';

/**
 * Generates demo data for a single field based on its type and configuration
 */
const generateFieldDemoData = (field: FieldSchema): any => {
  // Skip hidden fields
  if (field.featureFlags?.visible === false) {
    return undefined;
  }

  // Use defaultValue if provided and meaningful
  // For text/email/select fields, empty string means "no default", so generate demo data
  // For checkbox fields, always generate demo data (true) even if defaultValue is false
  // For other fields, use defaultValue if provided
  if (field.defaultValue !== undefined) {
    const isTextOrEmail =
      field.type === FieldType.TEXT || field.type === FieldType.EMAIL;
    const isSelect = field.type === FieldType.SELECT;
    const isCheckbox = field.type === FieldType.CHECKBOX;

    if ((isTextOrEmail || isSelect) && field.defaultValue === '') {
      // Empty string for text/email/select means no default, generate demo data
    } else if (isCheckbox) {
      // For checkboxes, always generate demo data (true) for demo purposes
      // Don't use defaultValue
    } else {
      // Use the provided defaultValue for other field types
      return field.defaultValue;
    }
  }

  // Generate based on field type
  switch (field.type) {
    case FieldType.TEXT:
      // Generate text based on field name
      if (field.name.toLowerCase().includes('name')) {
        if (field.name.toLowerCase().includes('first')) {
          return 'John';
        }
        if (field.name.toLowerCase().includes('last')) {
          return 'Doe';
        }
        return 'John Doe';
      }
      if (field.name.toLowerCase().includes('phone')) {
        return '+1 (555) 123-4567';
      }
      if (field.name.toLowerCase().includes('password')) {
        return 'SecurePass123!';
      }
      if (field.name.toLowerCase().includes('company')) {
        return 'Acme Corporation';
      }
      if (field.name.toLowerCase().includes('position')) {
        return 'Software Engineer';
      }
      if (field.name.toLowerCase().includes('description')) {
        return 'Worked on developing and maintaining web applications using modern technologies.';
      }
      if (field.name.toLowerCase().includes('date')) {
        return '2024-01-01';
      }
      return 'Sample Text';

    case FieldType.EMAIL:
      return 'john.doe@example.com';

    case FieldType.NUMBER:
      // Generate number based on field name
      if (field.name.toLowerCase().includes('age')) {
        return 28;
      }
      if (field.name.toLowerCase().includes('salary')) {
        return 75000;
      }
      if (field.name.toLowerCase().includes('year')) {
        return 3;
      }
      // Use min value if provided, otherwise default
      if (field.validation?.min !== undefined) {
        return field.validation.min;
      }
      return 0;

    case FieldType.SELECT:
      // Use first option if available
      // (defaultValue handling for empty string is done above)
      if (field.options && field.options.length > 0) {
        return field.options[0].value;
      }
      return '';

    case FieldType.CHECKBOX:
      // Default to true for demo data
      return true;

    case FieldType.REPEATER:
      // Generate repeater items
      if (!field.repeatedFields) {
        return [];
      }

      const minItems = field.validation?.repeaterMinItems ?? 1;
      const maxItems = field.validation?.repeaterMaxItems;
      const numItems = maxItems
        ? Math.min(minItems + 1, maxItems)
        : minItems + 1;

      const items: any[] = [];
      for (let i = 0; i < numItems; i++) {
        const item: Record<string, any> = {};
        field.repeatedFields.forEach(nestedField => {
          item[nestedField.name] = generateFieldDemoData(nestedField);
        });
        items.push(item);
      }
      return items;

    default:
      return '';
  }
};

/**
 * Generates demo data for an entire form schema
 * @param schema - The form schema to generate demo data for
 * @returns Object with demo values for all visible fields
 */
export const generateDemoData = (schema: FormSchema): Record<string, any> => {
  const fields = getAllFields(schema);
  const demoData: Record<string, any> = {};

  fields.forEach(field => {
    // Only generate data for visible fields
    if (field.featureFlags?.visible !== false) {
      demoData[field.name] = generateFieldDemoData(field);
    }
  });

  return demoData;
};
