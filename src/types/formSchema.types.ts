/**
 * Form Schema Type Definitions
 * Defines the structure for dynamic form schemas
 */

import type {
  FeatureFlagConfig,
  SubmitBehaviorFlags,
} from './featureFlags.types';
import type { ValidationRule } from './validation.types';
import type { FieldStyleConfig } from './styling.types';
import type { SectionStyleConfig } from './styling.types';
import type { FormStyleConfig } from './styling.types';

export enum FieldType {
  TEXT = 'text',
  NUMBER = 'number',
  EMAIL = 'email',
  SELECT = 'select',
  CHECKBOX = 'checkbox',
  REPEATER = 'repeater',
}

export interface SelectOption {
  label: string;
  value: string | number;
}

export interface FieldSchema {
  name: string;
  type: FieldType;
  label?: string;
  placeholder?: string;
  options?: SelectOption[]; // For select fields
  defaultValue?: string | number | boolean;
  repeatedFields?: FieldSchema[]; // For repeater fields - nested fields to repeat
  validation?: ValidationRule;
  featureFlags?: FeatureFlagConfig;
  styles?: FieldStyleConfig; // Dynamic styling from JSON
}

export interface FormSection {
  id: string;
  title?: string;
  description?: string;
  fields: FieldSchema[];
  featureFlags?: FeatureFlagConfig; // Feature flags for entire section visibility
  styles?: SectionStyleConfig; // Dynamic styling from JSON
}

export interface FormSchema {
  id?: string;
  title?: string;
  sections?: FormSection[];
  fields?: FieldSchema[]; // Fields at root level (if no sections)
  submitButtonText?: string;
  submittingButtonText?: string;
  submitBehavior?: SubmitBehaviorFlags;
  styles?: FormStyleConfig; // Dynamic styling from JSON
}
