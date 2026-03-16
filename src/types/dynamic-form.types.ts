import { ReactNode } from 'react';
import { Path, Control, FieldValues } from 'react-hook-form';
import { z } from 'zod';

/**
 * Base form field type
 */
export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'tel'
  | 'url'
  | 'textarea'
  | 'select'
  | 'multi-select'
  | 'checkbox'
  | 'radio'
  | 'switch'
  | 'date'
  | 'datetime'
  | 'time'
  | 'file'
  | 'image'
  | 'color'
  | 'range'
  | 'hidden'
  | 'custom';

/**
 * Option for select, radio, checkbox group
 */
export interface FieldOption {
  label: string;
  value: string | number | boolean;
  disabled?: boolean;
  description?: string;
  icon?: ReactNode;
}

/**
 * Validation rules for form fields
 */
export interface ValidationRules {
  required?: boolean | string;
  min?: number | { value: number; message: string };
  max?: number | { value: number; message: string };
  minLength?: number | { value: number; message: string };
  maxLength?: number | { value: number; message: string };
  pattern?: RegExp | { value: RegExp; message: string };
  validate?: (value: any) => boolean | string | Promise<boolean | string>;
}

/**
 * Conditional display rules
 */
export interface ConditionalRule<T extends FieldValues> {
  field: Path<T>;
  operator: 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'gt' | 'lt' | 'gte' | 'lte' | 'in' | 'not_in';
  value: unknown;
}

/**
 * Form field configuration
 */
export interface FormField<T extends FieldValues> {
  /** Unique field name - must match form data path */
  name: Path<T> | string;
  /** Field type */
  type: FieldType;
  /** Field label */
  label: string;
  /** Placeholder text */
  placeholder?: string;
  /** Helper text shown below field */
  helperText?: string;
  /** Default value */
  defaultValue?: unknown;
  /** Whether field is disabled */
  disabled?: boolean;
  /** Whether field is read-only */
  readOnly?: boolean;
  /** Validation rules */
  validation?: ValidationRules;
  /** Options for select, radio, checkbox group */
  options?: FieldOption[];
  /** Async options loader */
  loadOptions?: () => Promise<FieldOption[]>;
  /** Options loading state */
  optionsLoading?: boolean;
  /** Custom render function */
  render?: (props: {
    field: any;
    fieldState: any;
    formState: any;
  }) => ReactNode;
  /** Conditional display rules */
  showWhen?: ConditionalRule<T>[];
  /** CSS class for the field wrapper */
  className?: string;
  /** CSS class for the input */
  inputClassName?: string;
  /** Icon to show in input */
  icon?: ReactNode;
  /** Icon position */
  iconPosition?: 'left' | 'right';
  /** Auto focus */
  autoFocus?: boolean;
  /** Auto complete */
  autoComplete?: string;
  /** Cypress test ID */
  cy_id?: string;
  /** Additional props to pass to the input */
  inputProps?: Record<string, unknown>;
  /** Transform value before display */
  formatValue?: (value: unknown) => unknown;
  /** Transform value before save */
  parseValue?: (value: unknown) => unknown;
  /** Dependent field - will refresh options when this field changes */
  dependsOn?: Path<T>;
  /** Load options based on dependent field value */
  loadOptionsWithDependency?: (dependentValue: unknown) => Promise<FieldOption[]>;
}

/**
 * Form section configuration
 */
export interface FormSection<T extends FieldValues> {
  id: string;
  title?: string;
  description?: string;
  fields: (Path<T> | string)[];
  layout: {
    columns?: 1 | 2 | 3 | 4;
    classNames?: string;
  };
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  showWhen?: ConditionalRule<T>[];
  animation?: {
    delay?: number;
    duration?: number;
  };
  cy_id?: string;
}

/**
 * Form configuration
 */
export interface FormConfig<T extends FieldValues> {
  fields: FormField<T>[];
  sections: FormSection<T>[];
  schema?: z.ZodSchema<T>;
  submitLabel?: string;
  cancelLabel?: string;
  showCancel?: boolean;
  onCancel?: () => void;
  layout?: 'vertical' | 'horizontal' | 'inline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
}

/**
 * Dynamic form field props
 */
export interface DynamicFormFieldProps<T extends FieldValues> {
  control: Control<T>;
  config: FormField<T>;
}

/**
 * Form state for external control
 */
export interface FormState<T extends FieldValues> {
  values: Partial<T>;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
  dirty: boolean;
  valid: boolean;
  submitting: boolean;
}

/**
 * Form action types
 */
export type FormAction<T extends FieldValues> =
  | { type: 'SET_VALUE'; field: Path<T>; value: unknown }
  | { type: 'SET_VALUES'; values: Partial<T> }
  | { type: 'SET_ERROR'; field: Path<T>; error: string }
  | { type: 'CLEAR_ERROR'; field: Path<T> }
  | { type: 'CLEAR_ERRORS' }
  | { type: 'SET_TOUCHED'; field: Path<T> }
  | { type: 'RESET' }
  | { type: 'SUBMIT_START' }
  | { type: 'SUBMIT_SUCCESS' }
  | { type: 'SUBMIT_ERROR'; error: string };
