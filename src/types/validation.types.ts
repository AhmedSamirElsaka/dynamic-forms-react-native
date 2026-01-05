/**
 * Validation Schema Type Definitions
 * Defines the structure for config-driven validation rules
 */

export interface ValidationRule {
  required?: boolean;
  min?: number; // For numbers and string length
  max?: number; // For numbers and string length
  regex?: string; // Regex pattern as string
  custom?: (value: any) => string | undefined; // Custom validation function
  message?: string; // Custom error message for this rule

  // For repeater fields
  repeaterMinItems?: number; // Minimum number of items in repeater
  repeaterMaxItems?: number; // Maximum number of items in repeater
}
