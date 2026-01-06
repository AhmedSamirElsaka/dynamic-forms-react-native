# DynamicForm - Comprehensive Documentation

## Table of Contents

1. [Overview](#overview)
2. [Project Structure](#project-structure)
3. [Architecture](#architecture)
4. [Getting Started](#getting-started)
5. [Form Schema](#form-schema)
6. [Field Types](#field-types)
7. [Validation](#validation)
8. [Feature Flags](#feature-flags)
9. [Dynamic Styling](#dynamic-styling)
10. [Components](#components)
11. [Utilities](#utilities)
12. [Usage Examples](#usage-examples)
13. [API Reference](#api-reference)

---

## Overview

**DynamicForm** is a React Native form builder library that allows you to create dynamic, configurable forms using JSON schemas. It provides:

- **Schema-driven forms**: Define forms using TypeScript/JSON schemas
- **Multiple field types**: Text, Number, Email, Select, Checkbox, and Repeater fields
- **Built-in validation**: Configurable validation rules with custom messages
- **Feature flags**: Control field/section visibility and enablement
- **Dynamic styling**: Style forms, sections, and fields from JSON
- **Formik integration**: Powered by Formik for state management and validation
- **TypeScript support**: Full type safety throughout

---

## Project Structure

```
DynamicForm/
├── src/
│   ├── components/
│   │   ├── FormBuilder.tsx          # Main form builder component
│   │   └── fields/
│   │       ├── TextInputField.tsx    # Text, Number, Email fields
│   │       ├── SelectField.tsx       # Select dropdown field
│   │       ├── CheckboxField.tsx     # Checkbox field
│   │       ├── RepeaterField.tsx     # Repeater (array) field
│   │       ├── FieldComponentProps.ts
│   │       └── index.ts              # Field component exports
│   ├── types/
│   │   ├── formSchema.types.ts       # Form schema type definitions
│   │   ├── validation.types.ts      # Validation rule types
│   │   ├── featureFlags.types.ts    # Feature flag types
│   │   └── styling.types.ts         # Styling configuration types
│   ├── utils/
│   │   ├── formSchema.ts            # Schema utility functions
│   │   ├── validation.ts            # Validation schema builder
│   │   └── styling.ts               # Style conversion utilities
│   └── schemas/
│       ├── demoFormSchema.ts        # Example form schema
│       └── index.ts
├── App.tsx                          # Main app entry point
├── package.json
├── tsconfig.json
└── README.md
```

---

## Architecture

### Core Concepts

1. **FormSchema**: The root configuration object that defines the entire form structure
2. **FormSection**: Optional grouping of fields with title and description
3. **FieldSchema**: Individual field configuration with type, validation, and styling
4. **FormBuilder**: React component that renders the form based on the schema
5. **Field Components**: Individual React components for each field type

### Data Flow

```
FormSchema → FormBuilder → Field Components → Formik → Validation → Submit
```

1. **Schema Definition**: Define your form structure using `FormSchema`
2. **Schema Processing**: `FormBuilder` processes the schema to extract fields and build validation
3. **Rendering**: Field components render based on schema configuration
4. **State Management**: Formik manages form state and validation
5. **Submission**: Form values are validated and passed to `onSubmit` handler

---

## Getting Started

### Installation

```bash
npm install
# or
yarn install
```

### Running the App

```bash
# Start Metro bundler
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

### Basic Usage

```typescript
import { FormBuilder } from './src/components/FormBuilder';
import { FormSchema, FieldType } from './src/types/formSchema.types';

const mySchema: FormSchema = {
  title: 'My Form',
  fields: [
    {
      name: 'email',
      type: FieldType.EMAIL,
      label: 'Email',
      placeholder: 'Enter your email',
      validation: {
        required: true,
        regex: '^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$',
      },
    },
  ],
};

function App() {
  const handleSubmit = async (values: Record<string, any>) => {
    console.log('Form submitted:', values);
  };

  return <FormBuilder schema={mySchema} onSubmit={handleSubmit} />;
}
```

---

## Form Schema

The `FormSchema` is the root configuration object that defines your entire form.

### FormSchema Interface

```typescript
interface FormSchema {
  id?: string; // Optional form identifier
  title?: string; // Form title displayed at top
  sections?: FormSection[]; // Optional sections for grouping fields
  fields?: FieldSchema[]; // Fields at root level (if no sections)
  submitButtonText?: string; // Custom submit button text
  submittingButtonText?: string; // Text shown while submitting
  submitBehavior?: SubmitBehaviorFlags; // Submission behavior flags
  styles?: FormStyleConfig; // Form-level dynamic styles
}
```

### Form Sections

Sections allow you to group related fields together:

```typescript
interface FormSection {
  id: string; // Unique section identifier
  title?: string; // Section title
  description?: string; // Section description
  fields: FieldSchema[]; // Fields in this section
  featureFlags?: FeatureFlagConfig; // Section-level feature flags
  styles?: SectionStyleConfig; // Section-level dynamic styles
}
```

---

## Field Types

### Supported Field Types

1. **TEXT** - Single-line text input
2. **NUMBER** - Numeric input with numeric keyboard
3. **EMAIL** - Email input with email keyboard and validation
4. **SELECT** - Dropdown selection field
5. **CHECKBOX** - Boolean checkbox field
6. **REPEATER** - Array of nested fields (dynamic list)

### FieldSchema Interface

```typescript
interface FieldSchema {
  name: string; // Field name (used as key in form values)
  type: FieldType; // Field type enum
  label?: string; // Field label
  placeholder?: string; // Placeholder text
  options?: SelectOption[]; // Options for SELECT fields
  defaultValue?: string | number | boolean; // Default field value
  repeatedFields?: FieldSchema[]; // Nested fields for REPEATER type
  validation?: ValidationRule; // Validation rules
  featureFlags?: FeatureFlagConfig; // Feature flags
  styles?: FieldStyleConfig; // Field-level dynamic styles
}
```

### Field Type Examples

#### Text Field

```typescript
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
  },
}
```

#### Number Field

```typescript
{
  name: 'age',
  type: FieldType.NUMBER,
  label: 'Age',
  placeholder: 'Enter your age',
  validation: {
    required: true,
    min: 18,
    max: 120,
  },
}
```

#### Email Field

```typescript
{
  name: 'email',
  type: FieldType.EMAIL,
  label: 'Email Address',
  placeholder: 'your.email@example.com',
  validation: {
    required: true,
    regex: '^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$',
  },
}
```

#### Select Field

```typescript
{
  name: 'country',
  type: FieldType.SELECT,
  label: 'Country',
  placeholder: 'Select your country',
  options: [
    { label: 'United States', value: 'US' },
    { label: 'Canada', value: 'CA' },
    { label: 'United Kingdom', value: 'UK' },
  ],
  defaultValue: 'US',
  validation: {
    required: true,
  },
}
```

#### Checkbox Field

```typescript
{
  name: 'termsAccepted',
  type: FieldType.CHECKBOX,
  label: 'I accept the Terms and Conditions',
  defaultValue: false,
  validation: {
    required: true,
    message: 'You must accept the terms and conditions',
  },
}
```

#### Repeater Field

```typescript
{
  name: 'workHistory',
  type: FieldType.REPEATER,
  label: 'Work Experience',
  repeatedFields: [
    {
      name: 'company',
      type: FieldType.TEXT,
      label: 'Company Name',
      validation: { required: true },
    },
    {
      name: 'position',
      type: FieldType.TEXT,
      label: 'Position',
      validation: { required: true },
    },
    {
      name: 'years',
      type: FieldType.NUMBER,
      label: 'Years of Experience',
      validation: { required: true, min: 0 },
    },
  ],
  validation: {
    repeaterMinItems: 1,
    repeaterMaxItems: 5,
  },
}
```

---

## Validation

Validation is configured using the `ValidationRule` interface and is automatically converted to Yup validation schemas.

### ValidationRule Interface

```typescript
interface ValidationRule {
  required?: boolean; // Field is required
  min?: number; // Minimum value/length
  max?: number; // Maximum value/length
  regex?: string; // Regex pattern as string
  message?: string; // Custom error message
  repeaterMinItems?: number; // Min items for REPEATER fields
  repeaterMaxItems?: number; // Max items for REPEATER fields
}
```

### Validation Examples

```typescript
// Required field with length constraints
{
  validation: {
    required: true,
    min: 2,
    max: 50,
    message: 'Name must be between 2 and 50 characters',
  },
}

// Email validation with regex
{
  validation: {
    required: true,
    regex: '^[\\w-\\.]+@([\\w-]+\\.)+[\\w-]{2,4}$',
    message: 'Please enter a valid email address',
  },
}

// Number range validation
{
  validation: {
    required: true,
    min: 18,
    max: 120,
    message: 'Age must be between 18 and 120',
  },
}

// Repeater validation
{
  validation: {
    repeaterMinItems: 2,
    repeaterMaxItems: 5,
    message: 'You must add between 2 and 5 items',
  },
}
```

### Validation Behavior

- Validation runs automatically on form submission
- Fields are validated when touched (after user interaction)
- Error messages are displayed below each field
- Custom error messages override default Yup messages
- Validation errors prevent form submission

---

## Feature Flags

Feature flags allow you to control field and section visibility and enablement dynamically.

### FeatureFlagConfig Interface

```typescript
interface FeatureFlagConfig {
  visible?: boolean; // Field/section visible if true (default: true)
  enabled?: boolean; // Field enabled if true (default: true)
}
```

### Feature Flag Examples

```typescript
// Hidden field (not rendered)
{
  name: 'hiddenField',
  type: FieldType.TEXT,
  featureFlags: {
    visible: false,  // Field won't be rendered
  },
}

// Disabled field (visible but not editable)
{
  name: 'disabledField',
  type: FieldType.TEXT,
  featureFlags: {
    visible: true,   // Field is visible
    enabled: false,  // But disabled
  },
}

// Hidden section
{
  id: 'hidden-section',
  title: 'Hidden Section',
  featureFlags: {
    visible: false,  // Entire section won't be rendered
  },
  fields: [...],
}
```

### Use Cases

- **Conditional fields**: Show/hide fields based on user selections
- **Read-only mode**: Disable fields without hiding them
- **A/B testing**: Control feature visibility for testing
- **Progressive disclosure**: Show advanced fields only when needed

---

## Dynamic Styling

Forms, sections, and fields can be styled dynamically from JSON configuration.

### Styling Configuration

#### Form-Level Styling

```typescript
styles: {
  container: {
    backgroundColor: '#f8f9fa',
  },
  title: {
    color: '#2c3e50',
    fontSize: 28,
    fontWeight: 'bold',
  },
  submitButton: {
    backgroundColor: '#007AFF',
    borderRadius: 10,
    padding: 8,
  },
  errorSummary: {
    backgroundColor: '#fee',
    borderColor: '#dc3545',
    borderWidth: 1,
  },
}
```

#### Section-Level Styling

```typescript
styles: {
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  title: {
    color: '#34495e',
    fontSize: 22,
    fontWeight: '600',
  },
  description: {
    color: '#7f8c8d',
    fontSize: 14,
  },
}
```

#### Field-Level Styling

```typescript
styles: {
  container: {
    marginBottom: 20,
  },
  label: {
    color: '#2c3e50',
    fontSize: 15,
    fontWeight: '600',
  },
  input: {
    borderWidth: 2,
    borderColor: '#bdc3c7',
    borderRadius: 8,
    padding: 14,
    fontSize: 16,
  },
  error: {
    color: '#e74c3c',
    fontSize: 12,
  },
}
```

### Supported Style Properties

- **View styles**: `backgroundColor`, `borderRadius`, `padding`, `margin`, `borderWidth`, `borderColor`, `shadowColor`, `shadowOffset`, `shadowOpacity`, `shadowRadius`, `elevation`
- **Text styles**: `color`, `fontSize`, `fontWeight`, `textAlign`, `marginBottom`, `marginTop`

---

## Components

### FormBuilder

The main component that renders forms based on schemas.

#### Props

```typescript
interface FormBuilderProps {
  schema: FormSchema; // Form schema configuration
  onSubmit: (values: Record<string, any>) => void | Promise<void>; // Submit handler
}
```

#### Features

- Automatic validation schema generation
- Form state management with Formik
- Success message modal
- Error summary display
- Confirmation dialog (optional)
- Dynamic styling support
- Feature flag support
- **Fill Demo Data button**: Automatically fills form with sample data for testing

### Field Components

#### TextInputField

Handles `TEXT`, `NUMBER`, and `EMAIL` field types.

- Automatic keyboard type selection
- Number conversion for NUMBER type
- Email-specific keyboard and autocomplete
- Error display
- Helper text support

#### SelectField

Handles `SELECT` field type.

- Dropdown selection
- Custom options
- Placeholder support
- Error display

#### CheckboxField

Handles `CHECKBOX` field type.

- Boolean toggle
- Label display
- Error display

#### RepeaterField

Handles `REPEATER` field type.

- Dynamic add/remove items
- Nested field rendering
- Min/max item validation
- Item-level validation

---

## Utilities

### formSchema.ts

Utility functions for working with form schemas.

#### `getAllFields(schema: FormSchema): FieldSchema[]`

Extracts all fields from a schema (from sections or root level).

```typescript
const fields = getAllFields(mySchema);
```

#### `getInitialValues(schema: FormSchema): Record<string, any>`

Generates initial form values based on field default values.

```typescript
const initialValues = getInitialValues(mySchema);
```

### validation.ts

Validation schema builder.

#### `buildValidationSchema(fields: FieldSchema[]): Yup.ObjectSchema`

Builds a Yup validation schema from field configurations.

```typescript
const validationSchema = buildValidationSchema(fields);
```

### styling.ts

Style conversion utilities.

#### `convertViewStyle(styleConfig: ViewStyleConfig): ViewStyle`

Converts JSON style config to React Native ViewStyle.

#### `convertTextStyle(styleConfig: TextStyleConfig): TextStyle`

Converts JSON style config to React Native TextStyle.

### demoData.ts

Demo data generation utilities.

#### `generateDemoData(schema: FormSchema): Record<string, any>`

Generates sample data for all visible fields in a form schema. Useful for testing and demos.

```typescript
import { generateDemoData } from './utils/demoData';

const demoData = generateDemoData(mySchema);
// Returns object with demo values for all fields
```

**Demo Data Generation Rules:**

- **TEXT fields**: Generates context-aware text based on field name (e.g., "John" for firstName, "john.doe@example.com" for email)
- **NUMBER fields**: Generates appropriate numbers based on field name (e.g., 28 for age, 75000 for salary)
- **EMAIL fields**: Generates "john.doe@example.com"
- **SELECT fields**: Uses first available option
- **CHECKBOX fields**: Defaults to `true`
- **REPEATER fields**: Generates minimum required items + 1 (up to max if specified)
- **Hidden fields**: Skipped (not included in demo data)

---

## Usage Examples

### Complete Form Example

See `src/schemas/demoFormSchema.ts` for a comprehensive example showcasing:

- All field types
- Validation rules
- Feature flags
- Dynamic styling
- Form sections
- Submit behavior configuration

### Custom Submit Handler

```typescript
const handleSubmit = async (values: Record<string, any>) => {
  try {
    // Validate or transform data
    const transformedData = transformValues(values);

    // Submit to API
    const response = await fetch('/api/submit', {
      method: 'POST',
      body: JSON.stringify(transformedData),
    });

    if (!response.ok) {
      throw new Error('Submission failed');
    }

    console.log('Form submitted successfully');
  } catch (error) {
    console.error('Submission error:', error);
    throw error; // Re-throw to show error in form
  }
};
```

### Conditional Field Visibility

```typescript
const schema: FormSchema = {
  fields: [
    {
      name: 'hasAccount',
      type: FieldType.CHECKBOX,
      label: 'Do you have an account?',
    },
    {
      name: 'accountNumber',
      type: FieldType.TEXT,
      label: 'Account Number',
      featureFlags: {
        visible: formValues?.hasAccount === true, // Show only if checkbox is checked
      },
    },
  ],
};
```

---

## API Reference

### FormBuilder Component

```typescript
<FormBuilder
  schema={FormSchema}
  onSubmit={(values: Record<string, any>) => void | Promise<void>}
/>
```

### FormSchema

```typescript
interface FormSchema {
  id?: string;
  title?: string;
  sections?: FormSection[];
  fields?: FieldSchema[];
  submitButtonText?: string;
  submittingButtonText?: string;
  submitBehavior?: SubmitBehaviorFlags;
  styles?: FormStyleConfig;
}
```

### FieldSchema

```typescript
interface FieldSchema {
  name: string;
  type: FieldType;
  label?: string;
  placeholder?: string;
  options?: SelectOption[];
  defaultValue?: string | number | boolean;
  repeatedFields?: FieldSchema[];
  validation?: ValidationRule;
  featureFlags?: FeatureFlagConfig;
  styles?: FieldStyleConfig;
}
```

### SubmitBehaviorFlags

```typescript
interface SubmitBehaviorFlags {
  showConfirmation?: boolean; // Show confirmation dialog before submit
  showSuccessMessage?: boolean; // Show success message after submit
  successMessage?: string; // Custom success message
  preventSubmit?: boolean; // Prevent form submission
}
```

---

## Best Practices

1. **Schema Organization**: Use sections to group related fields
2. **Validation**: Always provide custom error messages for better UX
3. **Default Values**: Set appropriate defaults for better user experience
4. **Feature Flags**: Use feature flags for conditional logic rather than hardcoding
5. **Styling**: Use dynamic styles for theme consistency
6. **Type Safety**: Leverage TypeScript types for schema validation
7. **Error Handling**: Always handle errors in submit handlers
8. **Accessibility**: Ensure labels and placeholders are descriptive

---

## Troubleshooting

### Form not submitting

- Check that `preventSubmit` is not set to `true` in `submitBehavior`
- Verify validation is passing (check console for errors)
- Ensure `onSubmit` handler is not throwing errors

### Fields not visible

- Check `featureFlags.visible` is not set to `false`
- Verify field is included in schema sections/fields array
- Check for any conditional logic affecting visibility

### Validation not working

- Ensure validation rules are properly configured
- Check that field names match between schema and validation
- Verify regex patterns are properly escaped

### Styling not applying

- Check style property names match supported properties
- Verify style values are in correct format (numbers for sizes, strings for colors)
- Ensure styles object is properly structured

---

## Contributing

When adding new features:

1. Update type definitions in `src/types/`
2. Add field component in `src/components/fields/`
3. Update `getFieldComponent` in `src/components/fields/index.ts`
4. Add validation support in `src/utils/validation.ts`
5. Update documentation
6. Add example to `demoFormSchema.ts`

---

## License

This project is part of a React Native application.

---

## Support

For issues, questions, or contributions, please refer to the project repository.
