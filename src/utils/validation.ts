/**
 * Validation Utilities
 * Converts ValidationRule to Yup schema for Formik
 */

import * as yup from 'yup';
import type { ValidationRule } from '../types/validation.types';
import type { FieldSchema } from '../types/formSchema.types';
import { FieldType } from '../types/formSchema.types';

/**
 * Converts a ValidationRule to a Yup schema based on field type
 */
export const createYupSchema = (
  field: FieldSchema,
  rule?: ValidationRule,
): yup.AnySchema => {
  if (!rule) {
    return yup.mixed();
  }

  const { type } = field;
  let schema: yup.AnySchema;

  // Base schema based on field type
  switch (type) {
    case FieldType.EMAIL:
      schema = yup.string().email(rule.message || 'Invalid email address');
      break;
    case FieldType.NUMBER:
      schema = yup.number().typeError(rule.message || 'Must be a number');
      break;
    case FieldType.CHECKBOX:
      schema = yup.boolean();
      break;
    case FieldType.REPEATER:
      schema = yup.array();
      break;
    case FieldType.SELECT:
    case FieldType.TEXT:
    default:
      schema = yup.string();
      break;
  }

  // Apply validation rules
  if (rule.required) {
    if (type === FieldType.CHECKBOX) {
      schema = (schema as yup.BooleanSchema).oneOf(
        [true],
        rule.message || 'This field is required',
      );
    } else if (type === FieldType.REPEATER) {
      schema = (schema as yup.ArraySchema<any, any>).min(
        1,
        rule.message || 'At least one item is required',
      );
    } else {
      schema = (schema as yup.StringSchema | yup.NumberSchema).required(
        rule.message || 'This field is required',
      );
    }
  }

  // Apply min/max constraints
  if (rule.min !== undefined) {
    if (type === FieldType.NUMBER) {
      schema = (schema as yup.NumberSchema).min(
        rule.min,
        rule.message || `Must be at least ${rule.min}`,
      );
    } else if (type === FieldType.TEXT || type === FieldType.EMAIL) {
      schema = (schema as yup.StringSchema).min(
        rule.min,
        rule.message || `Must be at least ${rule.min} characters`,
      );
    } else if (type === FieldType.REPEATER) {
      schema = (schema as yup.ArraySchema<any, any>).min(
        rule.repeaterMinItems || rule.min,
        rule.message || `Must have at least ${rule.min} items`,
      );
    }
  }

  if (rule.max !== undefined) {
    if (type === FieldType.NUMBER) {
      schema = (schema as yup.NumberSchema).max(
        rule.max,
        rule.message || `Must be at most ${rule.max}`,
      );
    } else if (type === FieldType.TEXT || type === FieldType.EMAIL) {
      schema = (schema as yup.StringSchema).max(
        rule.max,
        rule.message || `Must be at most ${rule.max} characters`,
      );
    } else if (type === FieldType.REPEATER) {
      schema = (schema as yup.ArraySchema<any, any>).max(
        rule.repeaterMaxItems || rule.max,
        rule.message || `Must have at most ${rule.max} items`,
      );
    }
  }

  // Apply regex pattern
  if (rule.regex && (type === FieldType.TEXT || type === FieldType.EMAIL)) {
    try {
      const regex = new RegExp(rule.regex);
      schema = (schema as yup.StringSchema).matches(
        regex,
        rule.message || 'Invalid format',
      );
    } catch {
      console.warn('Invalid regex pattern:', rule.regex);
    }
  }

  // Apply custom validation
  if (rule.custom) {
    schema = schema.test(
      'custom',
      rule.message || 'Validation failed',
      function (value) {
        const result = rule.custom!(value);
        if (result === undefined || result === null || result === '') {
          return true;
        }
        return this.createError({ message: result });
      },
    );
  }

  // Handle repeater-specific validation
  if (type === FieldType.REPEATER) {
    if (rule.repeaterMinItems !== undefined) {
      schema = (schema as yup.ArraySchema<any, any>).min(
        rule.repeaterMinItems,
        rule.message || `Must have at least ${rule.repeaterMinItems} items`,
      );
    }
    if (rule.repeaterMaxItems !== undefined) {
      schema = (schema as yup.ArraySchema<any, any>).max(
        rule.repeaterMaxItems,
        rule.message || `Must have at most ${rule.repeaterMaxItems} items`,
      );
    }
  }

  return schema;
};

/**
 * Builds a Yup validation schema from a FormSchema
 */
export const buildValidationSchema = (
  fields: FieldSchema[],
): yup.ObjectSchema<any> => {
  const shape: Record<string, yup.AnySchema> = {};

  fields.forEach(field => {
    if (field.validation) {
      shape[field.name] = createYupSchema(field, field.validation);
    } else {
      // Default schema if no validation rules
      switch (field.type) {
        case FieldType.NUMBER:
          shape[field.name] = yup.number().nullable();
          break;
        case FieldType.CHECKBOX:
          shape[field.name] = yup.boolean().nullable();
          break;
        case FieldType.REPEATER:
          shape[field.name] = yup.array().nullable();
          break;
        default:
          shape[field.name] = yup.string().nullable();
          break;
      }
    }
  });

  return yup.object().shape(shape);
};
