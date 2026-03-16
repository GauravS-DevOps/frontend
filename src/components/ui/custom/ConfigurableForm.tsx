import React, { useEffect, useState } from 'react';
import {
  FieldValues,
  SubmitHandler,
  UseFormReturn,
  useFieldArray,
  Path,
  FormProvider,
} from 'react-hook-form';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import { FormField } from '../../../types/dynamic-form.types';
import {
  SectionConfig,
  FieldArraySectionConfig,
  CustomSectionConfig,
} from '../../../types/section-form-type';
import { DynamicFormField } from '../DynamicFormField';
import { Button } from '../button';
import { cn } from '../../../lib/utils';

interface ConfigurableFormProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  fieldConfig: FormField<T>[];
  layoutConfig: SectionConfig<T>[];
  onSubmit: SubmitHandler<T>;
  submitButtonText?: string;
  cancelButtonText?: string;
  onCancel?: () => void;
  showCancel?: boolean;
  buttonLayout?: React.ReactNode;
  cy_id?: string;
  isChildForm?: boolean;
  loading?: boolean;
  disabled?: boolean;
}

// Field Array Section Component
function FieldArraySection<T extends FieldValues>({
  section,
  form,
  fieldConfigMap,
  cy_id,
}: {
  section: FieldArraySectionConfig<T>;
  form: UseFormReturn<T>;
  fieldConfigMap: Map<string, FormField<T>>;
  cy_id?: string;
}) {
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: section.name as any,
  });

  const [isAppending, setIsAppending] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(section.defaultCollapsed || false);

  // Get field configs for this array
  const itemFieldConfigs = section.fields
    .map((fieldName) => fieldConfigMap.get(fieldName))
    .filter((field): field is FormField<T> => !!field);

  // Add first item on mount if empty
  useEffect(() => {
    if (fields.length === 0 && section.minItems !== 0) {
      append(section.defaultItem as any, { shouldFocus: false });
    }
  }, []);

  const handleAppend = async () => {
    // Check max items
    if (section.maxItems && fields.length >= section.maxItems) {
      return;
    }

    setIsAppending(true);

    // Validate last item if schema provided
    if (fields.length > 0 && section.itemValidationSchema) {
      const lastIndex = fields.length - 1;
      const allFormValues = form.getValues();
      const lastItemData = (allFormValues[section.name as keyof T] as any[])?.[lastIndex];

      if (lastItemData) {
        const validationResult = section.itemValidationSchema.safeParse(lastItemData);

        if (!validationResult.success) {
          // Set errors for invalid fields
          validationResult.error.issues.forEach((issue) => {
            const fieldName = issue.path.join('.');
            const fullPath = `${section.name}.${lastIndex}.${fieldName}` as Path<T>;
            form.setError(fullPath, {
              type: 'manual',
              message: issue.message,
            });
          });
          setIsAppending(false);
          return;
        }

        // Clear errors on success
        itemFieldConfigs.forEach((config) => {
          const fieldName = config.name.toString().split('.').pop();
          const fullPath = `${section.name}.${lastIndex}.${fieldName}` as Path<T>;
          form.clearErrors(fullPath);
        });
      }
    }

    append(section.defaultItem as any);
    setIsAppending(false);
  };

  const handleRemove = (index: number) => {
    // Check min items
    if (section.minItems && fields.length <= section.minItems) {
      return;
    }

    if (section.confirmRemove) {
      if (window.confirm(section.confirmRemoveMessage || 'Are you sure you want to remove this item?')) {
        remove(index);
      }
    } else {
      remove(index);
    }
  };

  const canAdd = !section.maxItems || fields.length < section.maxItems;
  const canRemove = !section.minItems || fields.length > section.minItems;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: section.animation?.delay ?? 0 }}
      className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700 space-y-4"
      data-cy-id={`${cy_id}-${section.id}`}
    >
      {/* Section Header */}
      <div className="flex items-center justify-between">
        <div
          className={cn(
            'flex items-center gap-2',
            section.collapsible && 'cursor-pointer'
          )}
          onClick={() => section.collapsible && setIsCollapsed(!isCollapsed)}
        >
          {section.collapsible && (
            isCollapsed ? (
              <ChevronRight className="h-4 w-4 text-gray-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gray-500" />
            )
          )}
          <h6 className="text-sm font-bold text-gray-800 dark:text-gray-200 uppercase">
            {section.title}
          </h6>
          {section.description && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              ({section.description})
            </span>
          )}
        </div>

        {canAdd && !isCollapsed && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleAppend}
            disabled={isAppending}
            className="gap-1 text-primary"
            data-cy-id={`${cy_id}-${section.id}-add`}
          >
            <Plus className="h-4 w-4" />
            {isAppending ? 'Validating...' : section.addButtonText || 'Add'}
          </Button>
        )}
      </div>

      {/* Section Content */}
      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-4"
          >
            {fields.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50/50 dark:bg-gray-800/50 space-y-4"
                data-cy-id={`${cy_id}-${section.id}-item-${index}`}
              >
                {/* Item Header */}
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-gray-700 dark:text-gray-300">
                    {`${section.itemTitlePrefix || 'Item'} #${index + 1}`}
                  </h4>
                  {canRemove && fields.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleRemove(index)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                      data-cy-id={`${cy_id}-${section.id}-remove-${index}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                {/* Item Fields */}
                <div className={cn(section.layout.classNames || 'grid grid-cols-1', 'gap-4')}>
                  {itemFieldConfigs.map((config) => {
                    const fieldName = config.name.toString().split('.').pop();
                    return (
                      <DynamicFormField
                        key={`${item.id}-${config.name}`}
                        control={form.control}
                        config={{
                          ...config,
                          name: `${section.name}.${index}.${fieldName}` as Path<T>,
                          cy_id: `${cy_id}-${section.id}-${index}-${fieldName}`,
                        }}
                      />
                    );
                  })}
                </div>
              </motion.div>
            ))}

            {fields.length === 0 && (
              <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                No items yet. Click "Add" to create one.
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Standard Section Component
function StandardSection<T extends FieldValues>({
  section,
  form,
  fieldConfigMap,
  cy_id,
}: {
  section: SectionConfig<T>;
  form: UseFormReturn<T>;
  fieldConfigMap: Map<string, FormField<T>>;
  cy_id?: string;
}) {
  const [isCollapsed, setIsCollapsed] = useState(
    'defaultCollapsed' in section ? section.defaultCollapsed : false
  );

  if (section.type === 'field-array') return null;
  if (section.type === 'custom') return null;

  const sectionFields = section.fields
    .map((fieldName) => fieldConfigMap.get(fieldName as string))
    .filter((field): field is FormField<T> => !!field);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: section.animation?.delay ?? 0 }}
      className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700"
      data-cy-id={`${cy_id}-${section.id}`}
    >
      {section.title && (
        <div
          className={cn(
            'flex items-center gap-2 mb-4',
            section.collapsible && 'cursor-pointer'
          )}
          onClick={() => section.collapsible && setIsCollapsed(!isCollapsed)}
        >
          {section.collapsible && (
            isCollapsed ? (
              <ChevronRight className="h-4 w-4 text-gray-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-gray-500" />
            )
          )}
          <h6 className="text-sm font-bold text-gray-800 dark:text-gray-200 uppercase">
            {section.title}
          </h6>
          {section.description && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              - {section.description}
            </span>
          )}
        </div>
      )}

      <AnimatePresence>
        {!isCollapsed && (
          <motion.div
            initial={section.collapsible ? { opacity: 0, height: 0 } : false}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={cn(section.layout.classNames || 'grid grid-cols-1', 'gap-4')}
          >
            {sectionFields.map((config) => (
              <DynamicFormField
                key={config.name as string}
                control={form.control}
                config={{
                  ...config,
                  cy_id: `${cy_id}-${section.id}-${config.name}`,
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// Main Configurable Form Component
export function ConfigurableForm<T extends FieldValues>({
  form,
  fieldConfig,
  layoutConfig,
  onSubmit,
  submitButtonText = 'Submit',
  cancelButtonText = 'Cancel',
  onCancel,
  showCancel = false,
  buttonLayout,
  cy_id = 'form',
  isChildForm = false,
  loading = false,
  disabled = false,
}: ConfigurableFormProps<T>) {
  const fieldConfigMap = new Map(
    fieldConfig.map((field) => [field.name as string, field])
  );

  const renderSection = (section: SectionConfig<T>) => {
    if (section.type === 'field-array') {
      return (
        <FieldArraySection<T>
          key={section.id}
          section={section}
          form={form}
          fieldConfigMap={fieldConfigMap}
          cy_id={cy_id}
        />
      );
    }

    if (section.type === 'custom') {
      const customSection = section as CustomSectionConfig<T>;
      return (
        <motion.div
          key={section.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: section.animation?.delay ?? 0 }}
          className="bg-white dark:bg-gray-900 p-4 rounded-lg border border-gray-200 dark:border-gray-700"
          data-cy-id={`${cy_id}-${section.id}`}
        >
          {customSection.render({ form })}
        </motion.div>
      );
    }

    return (
      <StandardSection<T>
        key={section.id}
        section={section}
        form={form}
        fieldConfigMap={fieldConfigMap}
        cy_id={cy_id}
      />
    );
  };

  const renderFormContents = () => (
    <div className="space-y-4">
      {layoutConfig.map(renderSection)}

      {/* Buttons */}
      {buttonLayout ? (
        buttonLayout
      ) : (
        <div className="flex justify-end gap-3 pt-4">
          {showCancel && onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={loading || disabled}
              data-cy-id={`${cy_id}-cancel`}
            >
              {cancelButtonText}
            </Button>
          )}
          <Button
            type={isChildForm ? 'button' : 'submit'}
            onClick={isChildForm ? form.handleSubmit(onSubmit) : undefined}
            disabled={loading || disabled || form.formState.isSubmitting}
            data-cy-id={`${cy_id}-submit`}
          >
            {form.formState.isSubmitting || loading ? 'Submitting...' : submitButtonText}
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <FormProvider {...form}>
      {isChildForm ? (
        renderFormContents()
      ) : (
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          data-cy-id={cy_id}
          className={cn(disabled && 'opacity-50 pointer-events-none')}
        >
          {renderFormContents()}
        </form>
      )}
    </FormProvider>
  );
}

export default ConfigurableForm;
