/**
 * Field Components Index
 * Exports all field components and utilities
 */

export { TextInputField } from './TextInputField';
export { SelectField } from './SelectField';
export { CheckboxField } from './CheckboxField';
export type { BaseFieldComponentProps } from './FieldComponentProps';

// Field component factory/mapper
import type { ReactNode } from 'react';
import { FieldType } from '../../types/formSchema.types';
import type { BaseFieldComponentProps } from './FieldComponentProps';
import { TextInputField } from './TextInputField';
import { SelectField } from './SelectField';
import { CheckboxField } from './CheckboxField';

/**
 * Field component type definition
 */
export type FieldComponent = (props: BaseFieldComponentProps) => ReactNode;

/**
 * Maps FieldType to corresponding field component
 * Note: REPEATER fields are handled directly in FormBuilder using Formik's FieldArray
 */
const fieldComponentMap: Record<
  Exclude<FieldType, FieldType.REPEATER>,
  FieldComponent
> = {
  [FieldType.TEXT]: TextInputField as FieldComponent,
  [FieldType.NUMBER]: TextInputField as FieldComponent,
  [FieldType.EMAIL]: TextInputField as FieldComponent,
  [FieldType.SELECT]: SelectField as FieldComponent,
  [FieldType.CHECKBOX]: CheckboxField as FieldComponent,
};

/**
 * Gets the appropriate field component based on FieldType
 * Note: REPEATER fields are handled directly in FormBuilder, not through this function
 * @param fieldType - The FieldType enum value
 * @returns The corresponding field component
 */
export const getFieldComponent = (fieldType: FieldType): FieldComponent => {
  // REPEATER fields are handled directly in FormBuilder using FieldArray
  if (fieldType === FieldType.REPEATER) {
    return TextInputField as FieldComponent; // Fallback, should not be used
  }
  return (
    fieldComponentMap[fieldType as Exclude<FieldType, FieldType.REPEATER>] ||
    (TextInputField as FieldComponent)
  );
};

/**
 * Renders a field component based on the field schema
 * @param props - BaseFieldComponentProps containing field schema and handlers
 * @returns The rendered field component
 */
export const renderFieldComponent = (
  props: BaseFieldComponentProps,
): ReactNode => {
  const FieldComponent = getFieldComponent(props.field.type);
  return FieldComponent(props);
};
