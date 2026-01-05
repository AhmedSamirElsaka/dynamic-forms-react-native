# Formik State Management & Repeater Fields - Complete Explanation

## Overview

This document explains how Formik manages form state and how repeater fields work in our FormBuilder component.

---

## 1. Formik State Management

### Core State Properties

Formik manages all form state internally through several key properties:

| Property       | Type                  | Purpose                             | Example                                       |
| -------------- | --------------------- | ----------------------------------- | --------------------------------------------- |
| `values`       | `Record<string, any>` | Current form values                 | `{ name: "John", email: "john@example.com" }` |
| `errors`       | `Record<string, any>` | Validation errors per field         | `{ email: "Invalid email" }`                  |
| `touched`      | `Record<string, any>` | Which fields were interacted with   | `{ name: true, email: true }`                 |
| `isValid`      | `boolean`             | Whether entire form is valid        | `true` or `false`                             |
| `isSubmitting` | `boolean`             | Whether form is being submitted     | `true` during submit                          |
| `submitCount`  | `number`              | How many times submit was attempted | `0`, `1`, `2`, etc.                           |

### How Formik Updates State

```typescript
// 1. User types in a field
onChange("New Value")
    ↓
formik.setFieldValue("fieldName", "New Value")
    ↓
Formik updates: formik.values.fieldName = "New Value"
    ↓
Formik triggers validation automatically
    ↓
Formik updates: formik.errors.fieldName = error (if invalid)
    ↓
Component re-renders with new state
```

### Formik's Render Props Pattern

```typescript
<Formik initialValues={...} validationSchema={...} onSubmit={...}>
  {formik => (
    // formik object contains all state and methods
    // Any change to formik.state triggers re-render
  )}
</Formik>
```

**Key Point**: Formik uses render props, so every state change (values, errors, touched) causes the component to re-render with the latest state.

---

## 2. Repeater Fields (FieldArray) - How They Work

### What is FieldArray?

`FieldArray` is Formik's built-in component for managing **arrays of form values**. It's perfect for:

- Dynamic lists (add/remove items)
- Repeater fields
- Nested arrays

### FieldArray Structure

```typescript
<FieldArray name="repeaterFieldName">
  {arrayHelpers => (
    // arrayHelpers provides methods to manipulate the array
    // formik.values.repeaterFieldName is the array itself
  )}
</FieldArray>
```

### Array Helpers Methods

| Method                 | Purpose                       | Example                                   |
| ---------------------- | ----------------------------- | ----------------------------------------- |
| `push(item)`           | Add new item to end           | `arrayHelpers.push({ name: "", age: 0 })` |
| `remove(index)`        | Remove item at index          | `arrayHelpers.remove(0)`                  |
| `insert(index, item)`  | Insert item at index          | `arrayHelpers.insert(0, {...})`           |
| `swap(index1, index2)` | Swap two items                | `arrayHelpers.swap(0, 1)`                 |
| `move(from, to)`       | Move item from index to index | `arrayHelpers.move(0, 2)`                 |
| `replace(index, item)` | Replace item at index         | `arrayHelpers.replace(0, {...})`          |

---

## 3. How Our FormBuilder Handles Repeater Fields

### Initial State Setup

When the form initializes, `getInitialValues()` creates the repeater array:

```typescript
// In src/utils/formSchema.ts
case FieldType.REPEATER: {
  const minItems = field.validation?.repeaterMinItems ?? 0;
  const initialItems: any[] = [];

  // Create minimum required items
  if (minItems > 0 && field.repeatedFields) {
    for (let i = 0; i < minItems; i++) {
      const item: Record<string, any> = {};
      field.repeatedFields.forEach(nestedField => {
        // Initialize each nested field
        item[nestedField.name] = defaultValue;
      });
      initialItems.push(item);
    }
  }

  initialValues[field.name] = initialItems; // e.g., workHistory: [...]
}
```

**Example Initial State:**

```javascript
formik.values = {
  firstName: '',
  lastName: '',
  workHistory: [
    // ← Repeater field (array)
    { company: '', position: '', years: undefined }, // Item 0
    { company: '', position: '', years: undefined }, // Item 1 (minItems: 2)
  ],
};
```

### Rendering Repeater Fields

```typescript
// In FormBuilder.tsx
if (field.type === FieldType.REPEATER) {
  const items = formik.values[field.name] || [];  // Get array from Formik state

  return (
    <FieldArray name={field.name}>
      {arrayHelpers => (
        // Render each item
        {items.map((item, index) => (
          // Render nested fields for this item
        ))}
        // Add/Remove buttons using arrayHelpers
      )}
    </FieldArray>
  );
}
```

### Adding Items

```typescript
onPress={() => {
  const newItem = field.repeatedFields?.reduce((acc, f) => {
    acc[f.name] = f.defaultValue !== undefined ? f.defaultValue : '';
    return acc;
  }, {} as Record<string, any>) || {};

  arrayHelpers.push(newItem);  // ← Formik updates formik.values[field.name]
}}
```

**What happens:**

1. `arrayHelpers.push(newItem)` is called
2. Formik internally updates: `formik.values.workHistory = [...oldItems, newItem]`
3. Formik triggers re-render
4. Component sees new array length and renders the new item

### Removing Items

```typescript
onPress={() => arrayHelpers.remove(index)}
```

**What happens:**

1. `arrayHelpers.remove(index)` is called
2. Formik updates: `formik.values.workHistory = items.filter((_, i) => i !== index)`
3. Formik validates (checks minItems constraint)
4. Component re-renders with updated array

---

## 4. Nested Fields Within Repeaters

### Field Path Structure

Nested fields use a **dot-notation path** to access values:

```typescript
// Repeater field name: "workHistory"
// Item index: 0
// Nested field name: "company"
// Full path: "workHistory.0.company"
const nestedFieldPath = `${field.name}.${index}.${nestedField.name}`;
```

### Accessing Nested Values

```typescript
// Get value from Formik state
const nestedValue = formik.values[field.name]?.[index]?.[nestedField.name];
// Equivalent to: formik.values.workHistory[0].company
```

### Updating Nested Values

```typescript
onChange: (value: any) => {
  formik.setFieldValue(nestedFieldPath, value);
  // Equivalent to: formik.setFieldValue("workHistory.0.company", "Google")
};
```

**What happens:**

1. `formik.setFieldValue("workHistory.0.company", "Google")` is called
2. Formik updates: `formik.values.workHistory[0].company = "Google"`
3. Formik validates nested field
4. Component re-renders with new value

### Nested Errors

```typescript
// Get errors for nested field
const itemErrors = (formik.errors[field.name] as any)?.[index];
// formik.errors.workHistory[0]

const nestedErrorMessage = itemErrors?.[nestedField.name]
  ? String(itemErrors[nestedField.name])
  : undefined;
// formik.errors.workHistory[0].company
```

**Error Structure:**

```javascript
formik.errors = {
  workHistory: [
    { company: 'Required', position: 'Required' }, // Item 0 errors
    { company: undefined, position: 'Required' }, // Item 1 errors
  ],
};
```

---

## 5. Complete State Flow Example

### Initial State

```javascript
formik.values = {
  workHistory: [
    { company: '', position: '', years: undefined },
    { company: '', position: '', years: undefined },
  ],
};
```

### User Adds Item

```typescript
arrayHelpers.push({ company: '', position: '', years: undefined });
```

**State After:**

```javascript
formik.values = {
  workHistory: [
    { company: '', position: '', years: undefined },
    { company: '', position: '', years: undefined },
    { company: '', position: '', years: undefined }, // ← New item
  ],
};
```

### User Types in Nested Field

```typescript
formik.setFieldValue('workHistory.0.company', 'Google');
```

**State After:**

```javascript
formik.values = {
  workHistory: [
    { company: 'Google', position: '', years: undefined }, // ← Updated
    { company: '', position: '', years: undefined },
    { company: '', position: '', years: undefined },
  ],
};
```

### User Removes Item

```typescript
arrayHelpers.remove(1);
```

**State After:**

```javascript
formik.values = {
  workHistory: [
    { company: 'Google', position: '', years: undefined },
    { company: '', position: '', years: undefined }, // Item 1 removed
  ],
};
```

---

## 6. Key Concepts

### 1. Single Source of Truth

- **Formik's `values` object is the single source of truth**
- All field components read from `formik.values`
- All updates go through Formik methods (`setFieldValue`, `arrayHelpers`)

### 2. Automatic Re-rendering

- When `formik.values` changes → Component re-renders
- When `formik.errors` changes → Component re-renders
- FieldArray automatically re-renders when array length changes

### 3. Validation Flow

- Formik validates **after** each state update
- For arrays: validates min/max items and nested field rules
- Errors stored in `formik.errors` with same structure as `formik.values`

### 4. Path-Based Updates

- Nested fields use dot notation: `"parent.0.child"`
- Formik handles path parsing automatically
- Works for any depth: `"a.0.b.1.c"` is valid

---

## 7. Benefits of Formik's Approach

1. **No Manual State Management**: No `useState`, `useReducer` needed
2. **Automatic Validation**: Validates on change, blur, submit
3. **Type Safety**: TypeScript support for nested paths
4. **Performance**: Only re-renders changed parts
5. **Consistency**: Same API for all field types (regular and array)

---

## 8. Common Patterns

### Checking Array Length

```typescript
const items = formik.values[field.name] || [];
const canAdd = !maxItems || items.length < maxItems;
const canRemove = items.length > minItems;
```

### Iterating Array Items

```typescript
{items.map((item, index) => (
  // Render item with nested fields
  // Use index for paths and keys
))}
```

### Accessing Nested Values Safely

```typescript
const value = formik.values[field.name]?.[index]?.[nestedField.name];
// Optional chaining prevents errors if array/item doesn't exist
```

---

## Summary

- **Formik manages all state** in `values`, `errors`, `touched`
- **FieldArray** handles array fields with helper methods
- **Nested fields** use dot-notation paths: `"repeaterName.index.nestedField"`
- **State updates** trigger automatic re-renders
- **Validation** happens automatically after each change
- **No manual state management** needed - Formik handles everything
