/**
 * Feature Flag Type Definitions
 * Defines the structure for feature flags that control form behavior
 */

export interface FeatureFlagConfig {
  visible?: boolean; // Field/section visible if ALL flags are true
  enabled?: boolean; // Field enabled if ALL flags are true
  submitBehavior?: SubmitBehaviorFlags;
}

export interface SubmitBehaviorFlags {
  showConfirmation?: boolean; // Flag key - show confirmation if true
  showSuccessMessage?: boolean; // Flag key - show success message if true
  successMessage?: string; // Custom success message
  preventSubmit?: boolean; // Flag key - prevent submission if true
}
