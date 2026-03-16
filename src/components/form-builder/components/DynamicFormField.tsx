import React from 'react';
import {
  Controller,
  Control,
  FieldValues,
  Path,
  useWatch,
  useFormContext,
} from 'react-hook-form';
import { Eye, EyeOff, Upload } from 'lucide-react';
import { motion } from 'framer-motion';

import type { FormField, FormMethods } from '../types/field.types';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/utils/cn';

interface DynamicFormFieldProps<T extends FieldValues> {
  control: Control<T>;
  config: FormField<T>;
}

export const DynamicFormField = <T extends FieldValues>({
  control,
  config,
}: DynamicFormFieldProps<T>) => {
  const form = useFormContext<T>();
  const [showPassword, setShowPassword] = React.useState(false);

  // Handle conditional rendering
  const watchedValue = useWatch({
    control,
    name: config.conditionalRender?.watchField as Path<T>,
  });

  if (config.conditionalRender) {
    const { showWhen } = config.conditionalRender;
    const shouldShow = Array.isArray(showWhen)
      ? showWhen.includes(watchedValue)
      : watchedValue === showWhen;

    if (!shouldShow) return null;
  }

  // Form methods for custom components
  const formMethods: FormMethods<T> = {
    setValue: (name, value) => form.setValue(name, value),
    getValues: (name) => (name ? form.getValues(name) : form.getValues()),
    watch: (name) => (name ? form.watch(name) : form.watch()),
    trigger: (name) => form.trigger(name),
    clearErrors: (name) => form.clearErrors(name),
    setError: (name, error) => form.setError(name, error),
  };

  const renderField = () => {
    return (
      <Controller
        name={config.name}
        control={control}
        render={({ field, fieldState }) => {
          const error = fieldState.error?.message;

          switch (config.component) {
            case 'input':
              return (
                <div className="space-y-2">
                  <Label htmlFor={config.name as string}>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <div className="relative">
                    {config.prefix && (
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                        {config.prefix}
                      </span>
                    )}
                    <Input
                      {...field}
                      id={config.name as string}
                      type={config.inputType || 'text'}
                      placeholder={config.placeholder}
                      disabled={config.disabled}
                      min={config.min}
                      max={config.max}
                      step={config.step}
                      className={cn(
                        config.prefix && 'pl-8',
                        config.suffix && 'pr-8',
                        error && 'border-red-500'
                      )}
                      value={field.value ?? ''}
                      onChange={(e) => {
                        const value =
                          config.inputType === 'number'
                            ? e.target.value === '' ? '' : Number(e.target.value)
                            : e.target.value;
                        field.onChange(value);
                      }}
                      data-cy-id={config.cy_id}
                    />
                    {config.suffix && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">
                        {config.suffix}
                      </span>
                    )}
                  </div>
                  {config.description && (
                    <p className="text-xs text-gray-500">{config.description}</p>
                  )}
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'password-input':
              return (
                <div className="space-y-2">
                  <Label htmlFor={config.name as string}>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <div className="relative">
                    <Input
                      {...field}
                      id={config.name as string}
                      type={showPassword ? 'text' : 'password'}
                      placeholder={config.placeholder}
                      disabled={config.disabled}
                      className={cn(error && 'border-red-500', 'pr-10')}
                      value={field.value ?? ''}
                      data-cy-id={config.cy_id}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'textarea':
              return (
                <div className="space-y-2">
                  <Label htmlFor={config.name as string}>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <Textarea
                    {...field}
                    id={config.name as string}
                    placeholder={config.placeholder}
                    disabled={config.disabled}
                    rows={config.rows || 3}
                    maxLength={config.maxLength}
                    className={cn(error && 'border-red-500')}
                    value={field.value ?? ''}
                    data-cy-id={config.cy_id}
                  />
                  {config.maxLength && (
                    <p className="text-xs text-gray-500 text-right">
                      {(field.value?.length || 0)}/{config.maxLength}
                    </p>
                  )}
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'select':
              return (
                <div className="space-y-2">
                  <Label htmlFor={config.name as string}>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <Select
                    value={field.value?.toString() || ''}
                    onValueChange={field.onChange}
                    disabled={config.disabled}
                  >
                    <SelectTrigger
                      className={cn(error && 'border-red-500')}
                      data-cy-id={config.cy_id}
                    >
                      <SelectValue placeholder={config.placeholder || 'Select...'} />
                    </SelectTrigger>
                    <SelectContent>
                      {config.options.map((option) => (
                        <SelectItem
                          key={option.value.toString()}
                          value={option.value.toString()}
                          disabled={option.disabled}
                        >
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {config.description && (
                    <p className="text-xs text-gray-500">{config.description}</p>
                  )}
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'checkbox':
              return (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id={config.name as string}
                      checked={field.value ?? false}
                      onCheckedChange={field.onChange}
                      disabled={config.disabled}
                      data-cy-id={config.cy_id}
                    />
                    <Label htmlFor={config.name as string} className="cursor-pointer">
                      {config.checkboxLabel || config.label}
                      {config.required && <span className="text-red-500 ml-1">*</span>}
                    </Label>
                  </div>
                  {config.description && (
                    <p className="text-xs text-gray-500 ml-6">{config.description}</p>
                  )}
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'checkbox-list':
              return (
                <div className="space-y-2">
                  <Label>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <div
                    className={cn(
                      'grid gap-2',
                      config.columns ? `grid-cols-${config.columns}` : 'grid-cols-1'
                    )}
                  >
                    {config.options.map((option) => {
                      const currentValue = (field.value || []) as string[];
                      const isChecked = currentValue.includes(option.value);
                      return (
                        <div key={option.value} className="flex items-start space-x-2">
                          <Checkbox
                            id={`${config.name}-${option.value}`}
                            checked={isChecked}
                            onCheckedChange={(checked) => {
                              const current = (field.value || []) as string[];
                              if (checked) {
                                field.onChange([...current, option.value]);
                              } else {
                                field.onChange(current.filter((v) => v !== option.value));
                              }
                            }}
                            disabled={config.disabled}
                          />
                          <div>
                            <Label
                              htmlFor={`${config.name}-${option.value}`}
                              className="cursor-pointer"
                            >
                              {option.label}
                            </Label>
                            {option.description && (
                              <p className="text-xs text-gray-500">{option.description}</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'switch':
              return (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor={config.name as string}>
                      {config.label}
                      {config.required && <span className="text-red-500 ml-1">*</span>}
                    </Label>
                    <Switch
                      id={config.name as string}
                      checked={field.value ?? false}
                      onCheckedChange={field.onChange}
                      disabled={config.disabled}
                      data-cy-id={config.cy_id}
                    />
                  </div>
                  {config.switchLabel && (
                    <p className="text-xs text-gray-500">{config.switchLabel}</p>
                  )}
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'tabs':
              return (
                <div className="space-y-2">
                  <Label>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {config.options.map((option) => (
                      <button
                        key={option.value.toString()}
                        type="button"
                        onClick={() => field.onChange(option.value)}
                        disabled={config.disabled || option.disabled}
                        className={cn(
                          'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                          field.value === option.value
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200',
                          (config.disabled || option.disabled) && 'opacity-50 cursor-not-allowed'
                        )}
                        data-cy-id={config.cy_id}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'date-picker':
              return (
                <div className="space-y-2">
                  <Label htmlFor={config.name as string}>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <Input
                    {...field}
                    id={config.name as string}
                    type="date"
                    disabled={config.disabled}
                    className={cn(error && 'border-red-500')}
                    value={field.value ?? ''}
                    data-cy-id={config.cy_id}
                  />
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'time-picker':
              return (
                <div className="space-y-2">
                  <Label htmlFor={config.name as string}>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <Input
                    {...field}
                    id={config.name as string}
                    type="time"
                    disabled={config.disabled}
                    className={cn(error && 'border-red-500')}
                    value={field.value ?? ''}
                    data-cy-id={config.cy_id}
                  />
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'file-upload':
              return (
                <div className="space-y-2">
                  <Label>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <div
                    className={cn(
                      'border-2 border-dashed rounded-lg p-6 text-center hover:border-orange-400 transition-colors cursor-pointer',
                      error ? 'border-red-500' : 'border-gray-300'
                    )}
                  >
                    <input
                      type="file"
                      accept={config.accept}
                      multiple={config.multiple}
                      disabled={config.disabled}
                      onChange={(e) => {
                        const files = e.target.files;
                        if (files) {
                          field.onChange(config.multiple ? Array.from(files) : files[0]);
                        }
                      }}
                      className="hidden"
                      id={`file-${config.name}`}
                      data-cy-id={config.cy_id}
                    />
                    <label
                      htmlFor={`file-${config.name}`}
                      className="cursor-pointer flex flex-col items-center"
                    >
                      <Upload className="w-8 h-8 text-gray-400 mb-2" />
                      <span className="text-sm text-gray-600">
                        {field.value
                          ? Array.isArray(field.value)
                            ? `${field.value.length} files selected`
                            : (field.value as File).name
                          : 'Click to upload'}
                      </span>
                      {config.accept && (
                        <span className="text-xs text-gray-400 mt-1">{config.accept}</span>
                      )}
                    </label>
                  </div>
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'option-button-group':
              return (
                <div className="space-y-2">
                  <Label>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <div
                    className={cn(
                      'grid gap-3',
                      config.columns ? `grid-cols-${config.columns}` : 'grid-cols-2'
                    )}
                  >
                    {config.options.map((option) => (
                      <motion.button
                        key={option.value.toString()}
                        type="button"
                        onClick={() => field.onChange(option.value)}
                        disabled={config.disabled || option.disabled}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className={cn(
                          'p-4 rounded-lg border-2 text-left transition-colors',
                          field.value === option.value
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-gray-200 hover:border-gray-300',
                          (config.disabled || option.disabled) && 'opacity-50 cursor-not-allowed'
                        )}
                      >
                        <div className="flex items-center gap-2">
                          {option.icon}
                          <span className="font-medium">{option.label}</span>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'option-switcher':
              return (
                <div className="space-y-2">
                  <Label>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <div className="inline-flex rounded-lg bg-gray-100 p-1">
                    {config.options.map((option) => (
                      <button
                        key={option.value.toString()}
                        type="button"
                        onClick={() => field.onChange(option.value)}
                        disabled={config.disabled || option.disabled}
                        className={cn(
                          'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                          field.value === option.value
                            ? 'bg-white text-gray-900 shadow'
                            : 'text-gray-600 hover:text-gray-900',
                          (config.disabled || option.disabled) && 'opacity-50 cursor-not-allowed'
                        )}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'input-with-units':
              return (
                <div className="space-y-2">
                  <Label htmlFor={config.name as string}>
                    {config.label}
                    {config.required && <span className="text-red-500 ml-1">*</span>}
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      {...field}
                      id={config.name as string}
                      type={config.inputType || 'number'}
                      placeholder={config.placeholder}
                      disabled={config.disabled}
                      className={cn('flex-1', error && 'border-red-500')}
                      value={field.value ?? ''}
                      onChange={(e) => {
                        const value =
                          config.inputType === 'number'
                            ? e.target.value === '' ? '' : Number(e.target.value)
                            : e.target.value;
                        field.onChange(value);
                      }}
                      data-cy-id={config.cy_id}
                    />
                    <Controller
                      name={config.unitFieldName}
                      control={control}
                      render={({ field: unitField }) => (
                        <Select
                          value={unitField.value?.toString() || ''}
                          onValueChange={unitField.onChange}
                          disabled={config.disabled}
                        >
                          <SelectTrigger className="w-24">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {config.units.map((unit) => (
                              <SelectItem key={unit.value.toString()} value={unit.value.toString()}>
                                {unit.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                  </div>
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              );

            case 'custom':
              const CustomComponent = config.renderComponent;
              return (
                <CustomComponent
                  value={field.value}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  error={error}
                  disabled={config.disabled}
                  formMethods={formMethods}
                  config={config}
                />
              );

            default:
              return <div>Unknown field type</div>;
          }
        }}
      />
    );
  };

  return <div className={config.className}>{renderField()}</div>;
};
