import { useMemo } from 'react';
import {
  FieldValues,
  SubmitHandler,
  UseFormReturn,
  FormProvider,
} from 'react-hook-form';
import { motion } from 'framer-motion';

import type { FormField } from '../types/field.types';
import type { SectionConfig, StandardSectionConfig } from '../types/layout.types';
import { DynamicFormField } from './DynamicFormField';
import { FieldArraySection } from './FieldArraySection';
import { Button } from '@/components/ui/button';

// ─── Props ───

export interface FormBuilderProps<T extends FieldValues> {
  /** react-hook-form instance */
  form: UseFormReturn<T>;

  /** Your field config JSON (unchanged) */
  fields: FormField<T>[];

  /** Submit handler - can be either SubmitHandler or event handler from useModalForm */
  onSubmit: SubmitHandler<T> | ((e?: React.BaseSyntheticEvent) => Promise<void>);

  /**
   * OPTIONAL: Your section layout JSON.
   * If omitted → all fields render flat in a grid.
   */
  sections?: SectionConfig<T>[];

  /** Grid class when rendering flat (no sections). Default: 'grid grid-cols-1' */
  gridClassName?: string;

  /** Replace the default submit button with custom UI */
  submitButton?: React.ReactNode;
  submitButtonText?: string;

  /** Hide the submit button entirely (useful inside modals/dialogs) */
  hideSubmitButton?: boolean;

  /** If true, no <form> wrapper is rendered (for nested forms, modals) */
  isChildForm?: boolean;

  /** Cypress test ID */
  cy_id?: string;
}

// ─── Component ───

export const FormBuilder = <T extends FieldValues>({
  form,
  fields,
  onSubmit,
  sections,
  gridClassName = 'grid grid-cols-1',
  submitButton,
  submitButtonText = 'Submit',
  hideSubmitButton = false,
  isChildForm = false,
  cy_id,
}: FormBuilderProps<T>) => {
  // Build field lookup map once
  const fieldConfigMap = useMemo(
    () => new Map(fields.map((f) => [f.name as string, f])),
    [fields]
  );

  // ─── Render a standard section ───
  const renderStandardSection = (section: StandardSectionConfig) => {
    const sectionFields = section.fields
      .map((name) => fieldConfigMap.get(name))
      .filter((f): f is FormField<T> => !!f);

    if (sectionFields.length === 0) return null;

    return (
      <motion.div
        key={section.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: section.animation?.delay ?? 0 }}
        className="bg-white p-4 rounded-lg border border-gray-200"
        data-cy-id={section.cy_id}
      >
        {section.title && (
          <h6 className="text-sm font-bold text-orange-500 mb-4 uppercase">
            {section.title}
          </h6>
        )}
        <div className={`${section.layout?.classNames || 'grid grid-cols-1'} gap-4`}>
          {sectionFields.map((config) => (
            <DynamicFormField
              key={config.name as string}
              control={form.control}
              config={{
                ...config,
                cy_id: section.cy_id
                  ? `${section.cy_id}-${config.cy_id}`
                  : config.cy_id,
              }}
            />
          ))}
        </div>
      </motion.div>
    );
  };

  // ─── Render fields based on mode ───
  const renderContent = () => {
    // ── FLAT MODE: No sections provided ──
    if (!sections || sections.length === 0) {
      return (
        <div className={`${gridClassName} gap-4`}>
          {fields.map((config) => (
            <DynamicFormField
              key={config.name as string}
              control={form.control}
              config={config}
            />
          ))}
        </div>
      );
    }

    // ── SECTION MODE: Render grouped sections ──
    return (
      <div className="space-y-4">
        {sections.map((section) => {
          if (section.type === 'field-array') {
            return (
              <FieldArraySection<T>
                key={section.id}
                section={section}
                form={form}
                fieldConfigMap={fieldConfigMap}
              />
            );
          }
          return renderStandardSection(section);
        })}
      </div>
    );
  };

  // ─── Render submit button ───
  const renderSubmit = () => {
    if (hideSubmitButton) return null;
    if (submitButton) return <>{submitButton}</>;
    return (
      <div className="flex justify-end pt-4">
        <Button
          variant="theam_orange"
          className="w-[150px]"
          type={isChildForm ? 'button' : 'submit'}
          onClick={isChildForm ? form.handleSubmit(onSubmit as SubmitHandler<T>) : undefined}
          disabled={form.formState.isSubmitting}
        >
          {form.formState.isSubmitting ? 'Submitting...' : submitButtonText}
        </Button>
      </div>
    );
  };

  // ─── Final layout ───
  const formContent = (
    <div className="space-y-4">
      {renderContent()}
      {renderSubmit()}
    </div>
  );

  return (
    <FormProvider {...form}>
      {isChildForm ? (
        formContent
      ) : (
        <form data-cy-id={cy_id} onSubmit={form.handleSubmit(onSubmit as SubmitHandler<T>)}>
          {formContent}
        </form>
      )}
    </FormProvider>
  );
};
