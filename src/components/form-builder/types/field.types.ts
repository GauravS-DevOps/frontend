import type { FieldValues, Path } from 'react-hook-form';
import type { ReactNode } from 'react';

// ─────────────────────────────────────────────
// FIELD COMPONENT TYPES
// ─────────────────────────────────────────────

export type FieldComponent =
  | 'input'
  | 'password-input'
  | 'textarea'
  | 'select'
  | 'checkbox'
  | 'checkbox-list'
  | 'switch'
  | 'tabs'
  | 'date-picker'
  | 'time-picker'
  | 'file-upload'
  | 'option-button-group'
  | 'option-switcher'
  | 'input-with-units'
  | 'custom';

export type InputType = 'text' | 'email' | 'number' | 'tel' | 'url' | 'password';

// ─────────────────────────────────────────────
// OPTION TYPES
// ─────────────────────────────────────────────

export interface SelectOption {
  label: string;
  value: string | number | boolean;
  disabled?: boolean;
  icon?: ReactNode;
}

export interface CheckboxOption {
  label: string;
  value: string;
  description?: string;
}

// ─────────────────────────────────────────────
// CONDITIONAL RENDER
// ─────────────────────────────────────────────

export interface ConditionalRender<T extends FieldValues> {
  /** The field to watch for conditional rendering */
  watchField: Path<T>;
  /** The value(s) that will cause this field to render */
  showWhen: string | number | boolean | (string | number | boolean)[];
}

// ─────────────────────────────────────────────
// FORM METHODS (for custom components)
// ─────────────────────────────────────────────

export interface FormMethods<T extends FieldValues> {
  setValue: (name: Path<T>, value: any) => void;
  getValues: (name?: Path<T>) => any;
  watch: (name?: Path<T>) => any;
  trigger: (name?: Path<T>) => Promise<boolean>;
  clearErrors: (name?: Path<T>) => void;
  setError: (name: Path<T>, error: { type: string; message: string }) => void;
}

// ─────────────────────────────────────────────
// CUSTOM COMPONENT PROPS
// ─────────────────────────────────────────────

export interface CustomComponentProps<T extends FieldValues> {
  value: any;
  onChange: (value: any) => void;
  onBlur: () => void;
  error?: string;
  disabled?: boolean;
  formMethods: FormMethods<T>;
  config: FormField<T>;
}

// ─────────────────────────────────────────────
// BASE FIELD CONFIG
// ─────────────────────────────────────────────

interface BaseFieldConfig<T extends FieldValues> {
  name: Path<T>;
  label: string;
  placeholder?: string;
  description?: string;
  disabled?: boolean;
  required?: boolean;
  cy_id?: string;
  className?: string;
  conditionalRender?: ConditionalRender<T>;
}

// ─────────────────────────────────────────────
// SPECIFIC FIELD CONFIGS
// ─────────────────────────────────────────────

interface InputFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'input';
  inputType?: InputType;
  prefix?: string;
  suffix?: string;
  min?: number;
  max?: number;
  step?: number;
}

interface PasswordInputFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'password-input';
  showStrengthIndicator?: boolean;
}

interface TextareaFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'textarea';
  rows?: number;
  maxLength?: number;
}

interface SelectFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'select';
  options: SelectOption[];
  searchable?: boolean;
  clearable?: boolean;
}

interface CheckboxFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'checkbox';
  checkboxLabel?: string;
}

interface CheckboxListFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'checkbox-list';
  options: CheckboxOption[];
  columns?: number;
}

interface SwitchFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'switch';
  switchLabel?: string;
}

interface TabsFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'tabs';
  options: SelectOption[];
}

interface DatePickerFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'date-picker';
  minDate?: Date;
  maxDate?: Date;
  format?: string;
}

interface TimePickerFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'time-picker';
  use24Hour?: boolean;
}

interface FileUploadFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'file-upload';
  accept?: string;
  maxSize?: number;
  multiple?: boolean;
}

interface OptionButtonGroupFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'option-button-group';
  options: SelectOption[];
  columns?: number;
}

interface OptionSwitcherFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'option-switcher';
  options: SelectOption[];
}

interface InputWithUnitsFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'input-with-units';
  inputType?: 'number' | 'text';
  units: SelectOption[];
  unitFieldName: Path<T>;
}

interface CustomFieldConfig<T extends FieldValues> extends BaseFieldConfig<T> {
  component: 'custom';
  renderComponent: React.ComponentType<CustomComponentProps<T>>;
}

// ─────────────────────────────────────────────
// UNION TYPE
// ─────────────────────────────────────────────

export type FormField<T extends FieldValues> =
  | InputFieldConfig<T>
  | PasswordInputFieldConfig<T>
  | TextareaFieldConfig<T>
  | SelectFieldConfig<T>
  | CheckboxFieldConfig<T>
  | CheckboxListFieldConfig<T>
  | SwitchFieldConfig<T>
  | TabsFieldConfig<T>
  | DatePickerFieldConfig<T>
  | TimePickerFieldConfig<T>
  | FileUploadFieldConfig<T>
  | OptionButtonGroupFieldConfig<T>
  | OptionSwitcherFieldConfig<T>
  | InputWithUnitsFieldConfig<T>
  | CustomFieldConfig<T>;
