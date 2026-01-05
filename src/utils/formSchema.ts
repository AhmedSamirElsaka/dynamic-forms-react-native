/**
 * Form Schema Utilities
 * Helper functions for working with FormSchema
 */

import type { FormSchema, FieldSchema } from '../types/formSchema.types';
import { FieldType } from '../types/formSchema.types';

/**
 * Gets all fields from a FormSchema (from sections or root level)
 */
export const getAllFields = (schema: FormSchema): FieldSchema[] => {
  if (schema.fields && schema.fields.length > 0) {
    return schema.fields;
  }

  if (schema.sections) {
    return schema.sections.flatMap(section => section.fields);
  }

  return [];
};

/**
 * Gets initial values from a FormSchema based on default values
 */
export const getInitialValues = (schema: FormSchema): Record<string, any> => {
  const fields = getAllFields(schema);
  const initialValues: Record<string, any> = {};

  fields.forEach(field => {
    if (field.defaultValue !== undefined) {
      initialValues[field.name] = field.defaultValue;
    } else {
      // Set default based on field type
      switch (field.type) {
        case FieldType.NUMBER:
          initialValues[field.name] = undefined;
          break;
        case FieldType.CHECKBOX:
          initialValues[field.name] = false;
          break;
        case FieldType.REPEATER: {
          // Initialize repeater with minimum number of items if specified
          const minItems = field.validation?.repeaterMinItems ?? 0;
          const initialItems: any[] = [];

          // Create minimum required items
          if (minItems > 0 && field.repeatedFields) {
            for (let i = 0; i < minItems; i++) {
              const item: Record<string, any> = {};
              field.repeatedFields.forEach(nestedField => {
                // Set default value for nested field if provided
                if (nestedField.defaultValue !== undefined) {
                  item[nestedField.name] = nestedField.defaultValue;
                } else {
                  // Set default based on nested field type
                  switch (nestedField.type) {
                    case FieldType.NUMBER:
                      item[nestedField.name] = undefined;
                      break;
                    case FieldType.CHECKBOX:
                      item[nestedField.name] = false;
                      break;
                    default:
                      item[nestedField.name] = '';
                      break;
                  }
                }
              });
              initialItems.push(item);
            }
          }

          initialValues[field.name] = initialItems;
          break;
        }
        default:
          initialValues[field.name] = '';
          break;
      }
    }
  });

  return initialValues;
};
