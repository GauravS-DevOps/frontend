import React, { useState, useEffect } from 'react';
import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import { Input } from './input';
import { Label } from './label';
import { Checkbox } from './checkbox';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select';
import { cn } from '../../lib/utils';
import { FormField, FieldOption } from '../../types/dynamic-form.types';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

interface DynamicFormFieldProps<T extends FieldValues> {
  control: Control<T>;
  config: FormField<T>;
}

export function DynamicFormField<T extends FieldValues>({
  control,
  config,
}: DynamicFormFieldProps<T>) {
  const [showPassword, setShowPassword] = useState(false);
  const [asyncOptions, setAsyncOptions] = useState<FieldOption[]>([]);
  const [optionsLoading, setOptionsLoading] = useState(false);

  // Load async options
  useEffect(() => {
    if (config.loadOptions) {
      setOptionsLoading(true);
      config
        .loadOptions()
        .then((options) => {
          setAsyncOptions(options);
          setOptionsLoading(false);
        })
        .catch(() => {
          setOptionsLoading(false);
        });
    }
  }, [config.loadOptions]);

  const options = config.options || asyncOptions;
  const isLoading = config.optionsLoading || optionsLoading;

  const renderField = (field: any, fieldState: any) => {
    const hasError = !!fieldState.error;
    const errorMessage = fieldState.error?.message;

    const baseInputClass = cn(
      'w-full',
      hasError && 'border-red-500 focus:ring-red-500',
      config.inputClassName
    );

    switch (config.type) {
      case 'text':
      case 'email':
      case 'tel':
      case 'url':
      case 'number':
        return (
          <Input
            {...field}
            type={config.type}
            placeholder={config.placeholder}
            disabled={config.disabled}
            readOnly={config.readOnly}
            autoFocus={config.autoFocus}
            autoComplete={config.autoComplete}
            className={baseInputClass}
            data-cy-id={config.cy_id}
            {...config.inputProps}
          />
        );

      case 'password':
        return (
          <div className="relative">
            <Input
              {...field}
              type={showPassword ? 'text' : 'password'}
              placeholder={config.placeholder}
              disabled={config.disabled}
              readOnly={config.readOnly}
              autoFocus={config.autoFocus}
              autoComplete={config.autoComplete}
              className={cn(baseInputClass, 'pr-10')}
              data-cy-id={config.cy_id}
              {...config.inputProps}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              data-cy-id={`${config.cy_id}-toggle-password`}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        );

      case 'textarea':
        return (
          <textarea
            {...field}
            placeholder={config.placeholder}
            disabled={config.disabled}
            readOnly={config.readOnly}
            autoFocus={config.autoFocus}
            className={cn(
              baseInputClass,
              'min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50'
            )}
            data-cy-id={config.cy_id}
            {...config.inputProps}
          />
        );

      case 'select':
        return (
          <Select
            value={field.value?.toString()}
            onValueChange={field.onChange}
            disabled={config.disabled || isLoading}
          >
            <SelectTrigger
              className={cn(baseInputClass, isLoading && 'opacity-50')}
              data-cy-id={config.cy_id}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading...
                </div>
              ) : (
                <SelectValue placeholder={config.placeholder || 'Select...'} />
              )}
            </SelectTrigger>
            <SelectContent>
              {options.map((option) => (
                <SelectItem
                  key={String(option.value)}
                  value={String(option.value)}
                  disabled={option.disabled}
                  data-cy-id={`${config.cy_id}-option-${option.value}`}
                >
                  <div className="flex items-center gap-2">
                    {option.icon}
                    <span>{option.label}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        );

      case 'checkbox':
        return (
          <div className="flex items-center gap-2">
            <Checkbox
              checked={field.value}
              onCheckedChange={field.onChange}
              disabled={config.disabled}
              data-cy-id={config.cy_id}
            />
            {config.label && (
              <Label className="font-normal cursor-pointer">{config.label}</Label>
            )}
          </div>
        );

      case 'switch':
        return (
          <div className="flex items-center gap-2">
            <button
              type="button"
              role="switch"
              aria-checked={field.value}
              onClick={() => field.onChange(!field.value)}
              disabled={config.disabled}
              className={cn(
                'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
                field.value ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700',
                config.disabled && 'opacity-50 cursor-not-allowed'
              )}
              data-cy-id={config.cy_id}
            >
              <span
                className={cn(
                  'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                  field.value ? 'translate-x-6' : 'translate-x-1'
                )}
              />
            </button>
            {config.label && (
              <Label className="font-normal cursor-pointer">{config.label}</Label>
            )}
          </div>
        );

      case 'radio':
        return (
          <div className="space-y-2">
            {options.map((option) => (
              <div key={String(option.value)} className="flex items-center gap-2">
                <input
                  type="radio"
                  id={`${config.name}-${option.value}`}
                  value={String(option.value)}
                  checked={field.value === option.value}
                  onChange={() => field.onChange(option.value)}
                  disabled={config.disabled || option.disabled}
                  className="h-4 w-4 border-gray-300 text-primary focus:ring-primary"
                  data-cy-id={`${config.cy_id}-${option.value}`}
                />
                <Label
                  htmlFor={`${config.name}-${option.value}`}
                  className="font-normal cursor-pointer"
                >
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        );

      case 'date':
        return (
          <Input
            {...field}
            type="date"
            disabled={config.disabled}
            readOnly={config.readOnly}
            className={baseInputClass}
            data-cy-id={config.cy_id}
            {...config.inputProps}
          />
        );

      case 'datetime':
        return (
          <Input
            {...field}
            type="datetime-local"
            disabled={config.disabled}
            readOnly={config.readOnly}
            className={baseInputClass}
            data-cy-id={config.cy_id}
            {...config.inputProps}
          />
        );

      case 'time':
        return (
          <Input
            {...field}
            type="time"
            disabled={config.disabled}
            readOnly={config.readOnly}
            className={baseInputClass}
            data-cy-id={config.cy_id}
            {...config.inputProps}
          />
        );

      case 'file':
        return (
          <Input
            type="file"
            onChange={(e) => field.onChange(e.target.files)}
            disabled={config.disabled}
            className={baseInputClass}
            data-cy-id={config.cy_id}
            {...config.inputProps}
          />
        );

      case 'hidden':
        return <input type="hidden" {...field} />;

      case 'custom':
        if (config.render) {
          return config.render({ field, fieldState, formState: {} });
        }
        return null;

      default:
        return (
          <Input
            {...field}
            type="text"
            placeholder={config.placeholder}
            disabled={config.disabled}
            readOnly={config.readOnly}
            className={baseInputClass}
            data-cy-id={config.cy_id}
            {...config.inputProps}
          />
        );
    }
  };

  // Don't render label for checkbox/switch (they handle their own labels)
  const showLabel = config.type !== 'checkbox' && config.type !== 'switch' && config.type !== 'hidden';

  return (
    <Controller
      name={config.name as Path<T>}
      control={control}
      defaultValue={config.defaultValue as any}
      rules={{
        required: config.validation?.required,
        min: config.validation?.min,
        max: config.validation?.max,
        minLength: config.validation?.minLength,
        maxLength: config.validation?.maxLength,
        pattern: config.validation?.pattern,
        validate: config.validation?.validate,
      }}
      render={({ field, fieldState }) => (
        <div className={cn('space-y-1.5', config.className)}>
          {showLabel && config.label && (
            <Label
              htmlFor={config.name as string}
              className={cn(
                'text-sm font-medium',
                fieldState.error && 'text-red-500'
              )}
            >
              {config.label}
              {config.validation?.required && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </Label>
          )}

          <div className="relative">
            {config.icon && config.iconPosition === 'left' && (
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                {config.icon}
              </div>
            )}

            {renderField(field, fieldState)}

            {config.icon && config.iconPosition === 'right' && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                {config.icon}
              </div>
            )}
          </div>

          {config.helperText && !fieldState.error && (
            <p className="text-xs text-gray-500">{config.helperText}</p>
          )}

          {fieldState.error && (
            <p className="text-xs text-red-500" data-cy-id={`${config.cy_id}-error`}>
              {fieldState.error.message || 'This field is invalid'}
            </p>
          )}
        </div>
      )}
    />
  );
}

export default DynamicFormField;
