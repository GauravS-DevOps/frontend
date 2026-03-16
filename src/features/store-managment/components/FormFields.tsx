// features/stores/components/forms/FormFields.tsx

import { Control, Controller, FieldError, UseFormRegister } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle } from 'lucide-react';
import { SelectOption } from '@/types/common.types';


// ============================================
// Text Input Field
// ============================================
interface TextFieldProps {
  id: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  error?: FieldError;
  register: UseFormRegister<any>;
  type?: 'text' | 'number' | 'email' | 'tel';
  disabled?: boolean;
  className?: string;
}

export function TextField({
  id,
  label,
  placeholder,
  required = false,
  error,
  register,
  type = 'text',
  disabled = false,
  className = '',
}: TextFieldProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        {...register(id)}
        className={error ? 'border-red-500 focus-visible:ring-red-500' : ''}
      />
      {error && (
        <p className="text-sm text-red-500 flex items-center gap-1">
          <AlertCircle className="h-3 w-3" />
          {error.message}
        </p>
      )}
    </div>
  );
}

// ============================================
// Select Field
// ============================================
interface SelectFieldProps {
  id: string;
  label: string;
  placeholder?: string;
  options: SelectOption[];
  control: Control<any>;
  error?: FieldError;
  loading?: boolean;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  onValueChange?: (value: string) => void;
}

export function SelectField({
  id,
  label,
  placeholder = 'Select an option',
  options,
  control,
  error,
  loading = false,
  disabled = false,
  required = false,
  className = '',
  onValueChange,
}: SelectFieldProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      
      {loading ? (
        <Skeleton className="h-10 w-full" />
      ) : (
        <Controller
          name={id}
          control={control}
          render={({ field }) => (
            <Select
              onValueChange={(value) => {
                field.onChange(value);
                onValueChange?.(value);
              }}
              value={field.value || ''}
              disabled={disabled}
            >
              <SelectTrigger
                className={error ? 'border-red-500 focus:ring-red-500' : ''}
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent>
                {options.length === 0 ? (
                  <div className="py-2 px-3 text-sm text-muted-foreground">
                    No options available
                  </div>
                ) : (
                  options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))
                )}
              </SelectContent>
            </Select>
          )}
        />
      )}
      
      {error && (
        <p className="text-sm text-red-500 flex items-center gap-1">
          <AlertCircle className="h-3 w-3" />
          {error.message}
        </p>
      )}
    </div>
  );
}

// ============================================
// Switch Field
// ============================================
interface SwitchFieldProps {
  id: string;
  label: string;
  control: Control<any>;
  disabled?: boolean;
  className?: string;
}

export function SwitchField({
  id,
  label,
  control,
  disabled = false,
  className = '',
}: SwitchFieldProps) {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <Controller
        name={id}
        control={control}
        render={({ field }) => (
          <Switch
            id={id}
            checked={field.value}
            onCheckedChange={field.onChange}
            disabled={disabled}
          />
        )}
      />
      <Label htmlFor={id} className="cursor-pointer">
        {label}
      </Label>
    </div>
  );
}

// ============================================
// Number Field (with special handling)
// ============================================
interface NumberFieldProps {
  id: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  error?: FieldError;
  register: UseFormRegister<any>;
  min?: number;
  max?: number;
  step?: number | 'any';
  disabled?: boolean;
  className?: string;
}

export function NumberField({
  id,
  label,
  placeholder,
  required = false,
  error,
  register,
  min,
  max,
  step = 'any',
  disabled = false,
  className = '',
}: NumberFieldProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <Input
        id={id}
        type="number"
        placeholder={placeholder}
        disabled={disabled}
        min={min}
        max={max}
        step={step}
        {...register(id, { valueAsNumber: true })}
        className={error ? 'border-red-500 focus-visible:ring-red-500' : ''}
      />
      {error && (
        <p className="text-sm text-red-500 flex items-center gap-1">
          <AlertCircle className="h-3 w-3" />
          {error.message}
        </p>
      )}
    </div>
  );
}