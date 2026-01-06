import type { FieldSchema } from '../../types/formSchema.types';
import type { FeatureFlagConfig } from '../../types/featureFlags.types';
import type { ValidationRule } from '../../types/validation.types';
import type { FieldStyleConfig } from '../../types/styling.types';

export interface BaseFieldComponentProps {
  field: FieldSchema;
  value?: any;
  onChange?: (value: any) => void;
  error?: string;
  validation?: ValidationRule;
  featureFlags?: FeatureFlagConfig;
  styles?: FieldStyleConfig; // Dynamic styles from JSON
}
