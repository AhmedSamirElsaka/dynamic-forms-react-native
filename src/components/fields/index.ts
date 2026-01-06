/**
 * Field Components Index
 * Exports all field components and utilities
 */

export { TextInputField } from './TextInputField';
export { SelectField } from './SelectField';
export { CheckboxField } from './CheckboxField';
export { RepeaterField } from './RepeaterField';
export type { BaseFieldComponentProps } from './FieldComponentProps';

import type { ReactNode } from 'react';
import { FieldType } from '../../types/formSchema.types';
import type { BaseFieldComponentProps } from './FieldComponentProps';
import { TextInputField } from './TextInputField';
import { SelectField } from './SelectField';
import { CheckboxField } from './CheckboxField';
import { RepeaterField } from './RepeaterField';

export type FieldComponent = (props: BaseFieldComponentProps) => ReactNode;

export const getFieldComponent = (fieldType: FieldType): FieldComponent => {
  switch (fieldType) {
    case FieldType.TEXT:
    case FieldType.NUMBER:
    case FieldType.EMAIL:
      return TextInputField as FieldComponent;
    case FieldType.SELECT:
      return SelectField as FieldComponent;
    case FieldType.CHECKBOX:
      return CheckboxField as FieldComponent;
    case FieldType.REPEATER:
      return RepeaterField as FieldComponent;
    default:
      return TextInputField as FieldComponent;
  }
};
