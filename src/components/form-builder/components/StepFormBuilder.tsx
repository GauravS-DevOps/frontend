import React, { useMemo } from 'react';
import {
  FieldValues,
  SubmitHandler,
  UseFormReturn,
  FormProvider,
} from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';

import type { FormField } from '../types/field.types';
import type { StepConfig, SectionConfig, StandardSectionConfig } from '../types/layout.types';
import { useStepForm, UseStepFormReturn } from '../hooks/useStepForm';
import { DynamicFormField } from './DynamicFormField';
import { FieldArraySection } from './FieldArraySection';
import { Button } from '@/components/ui/button';

// ─── Props ───

export interface StepFormBuilderProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  fields: FormField<T>[];
  steps: StepConfig<T>[];
  onSubmit: SubmitHandler<T>;

  submitButtonText?: string;
  nextButtonText?: string;
  prevButtonText?: string;

  /** Replace step navigation buttons with your own UI */
  renderActions?: (ctx: {
    currentStep: number;
    totalSteps: number;
    isFirstStep: boolean;
    isLastStep: boolean;
    next: () => Promise<boolean>;
    prev: () => void;
    isSubmitting: boolean;
  }) => React.ReactNode;

  /** Replace the step indicator with your own UI */
  renderStepIndicator?: (ctx: {
    steps: StepConfig<T>[];
    currentStep: number;
    completedSteps: Set<number>;
    visitedSteps: Set<number>;
    goTo: (step: number) => void;
  }) => React.ReactNode;

  cy_id?: string;
}

// ─── Default Step Indicator ───

function DefaultStepIndicator<T extends FieldValues>({
  steps,
  currentStep,
  completedSteps,
}: {
  steps: StepConfig<T>[];
  currentStep: number;
  completedSteps: Set<number>;
}) {
  return (
    <div className="flex items-center justify-center mb-8">
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = completedSteps.has(index);
        const isLast = index === steps.length - 1;

        return (
          <React.Fragment key={step.id}>
            <div className="flex flex-col items-center">
              <motion.div
                className={`
                  w-10 h-10 rounded-full flex items-center justify-center
                  text-sm font-semibold border-2 transition-colors
                  ${
                    isActive
                      ? 'bg-orange-500 border-orange-500 text-white'
                      : isCompleted
                      ? 'bg-green-500 border-green-500 text-white'
                      : 'bg-white border-gray-300 text-gray-500'
                  }
                `}
                animate={{ scale: isActive ? 1.1 : 1 }}
              >
                {isCompleted ? <Check size={18} /> : index + 1}
              </motion.div>
              <span
                className={`mt-2 text-xs font-medium ${
                  isActive ? 'text-orange-600' : 'text-gray-500'
                }`}
              >
                {step.title}
              </span>
            </div>
            {!isLast && (
              <div
                className={`
                  w-16 h-0.5 mx-2 mb-6
                  ${isCompleted ? 'bg-green-500' : 'bg-gray-200'}
                `}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// ─── Component ───

export const StepFormBuilder = <T extends FieldValues>({
  form,
  fields,
  steps,
  onSubmit,
  submitButtonText = 'Submit',
  nextButtonText = 'Next',
  prevButtonText = 'Back',
  renderActions,
  renderStepIndicator,
  cy_id,
}: StepFormBuilderProps<T>) => {
  const stepper: UseStepFormReturn<T> = useStepForm({ form, steps });

  const fieldConfigMap = useMemo(
    () => new Map(fields.map((f) => [f.name as string, f])),
    [fields]
  );

  const currentStepConfig = stepper.currentStepConfig;

  // ── Render section (reused logic) ──
  const renderSection = (section: SectionConfig<T>) => {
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

    const standardSection = section as StandardSectionConfig;
    const sectionFields = standardSection.fields
      .map((name) => fieldConfigMap.get(name))
      .filter((f): f is FormField<T> => !!f);

    return (
      <motion.div
        key={section.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: section.animation?.delay ?? 0 }}
        className="bg-white p-4 rounded-lg border border-gray-200"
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
              config={config}
            />
          ))}
        </div>
      </motion.div>
    );
  };

  // ── Render current step content ──
  const renderStepContent = () => {
    // If the step has sections, render them
    if (currentStepConfig.sections && currentStepConfig.sections.length > 0) {
      return (
        <div className="space-y-4">
          {currentStepConfig.sections.map((section) => renderSection(section))}
        </div>
      );
    }

    // If the step has flat fields, render them in a grid
    if (currentStepConfig.fields && currentStepConfig.fields.length > 0) {
      const flatFields = currentStepConfig.fields
        .map((name) => fieldConfigMap.get(name))
        .filter((f): f is FormField<T> => !!f);

      return (
        <div className={`${currentStepConfig.layout?.classNames || 'grid grid-cols-1'} gap-4`}>
          {flatFields.map((config) => (
            <DynamicFormField
              key={config.name as string}
              control={form.control}
              config={config}
            />
          ))}
        </div>
      );
    }

    return null;
  };

  // ── Handle final submit ──
  const handleFinalSubmit = async () => {
    const valid = await stepper.next(); // validates last step
    if (valid) {
      form.handleSubmit(onSubmit)();
    }
  };

  // ── Render navigation buttons ──
  const renderNavButtons = () => {
    if (renderActions) {
      return renderActions({
        currentStep: stepper.currentStep,
        totalSteps: stepper.totalSteps,
        isFirstStep: stepper.isFirstStep,
        isLastStep: stepper.isLastStep,
        next: stepper.next,
        prev: stepper.prev,
        isSubmitting: form.formState.isSubmitting,
      });
    }

    return (
      <div className="flex justify-between pt-6">
        <Button
          type="button"
          variant="outline"
          onClick={stepper.prev}
          disabled={stepper.isFirstStep}
          className={stepper.isFirstStep ? 'invisible' : ''}
        >
          {prevButtonText}
        </Button>

        {stepper.isLastStep ? (
          <Button
            type="button"
            variant="theam_orange"
            onClick={handleFinalSubmit}
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? 'Submitting...' : submitButtonText}
          </Button>
        ) : (
          <Button type="button" variant="theam_orange" onClick={stepper.next}>
            {nextButtonText}
          </Button>
        )}
      </div>
    );
  };

  return (
    <FormProvider {...form}>
      <div data-cy-id={cy_id} className="space-y-6">
        {/* Step Indicator */}
        {renderStepIndicator ? (
          renderStepIndicator({
            steps,
            currentStep: stepper.currentStep,
            completedSteps: stepper.completedSteps,
            visitedSteps: stepper.visitedSteps,
            goTo: stepper.goTo,
          })
        ) : (
          <DefaultStepIndicator
            steps={steps}
            currentStep={stepper.currentStep}
            completedSteps={stepper.completedSteps}
          />
        )}

        {/* Step Content with animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStepConfig.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {currentStepConfig.description && (
              <p className="text-gray-600 mb-4">{currentStepConfig.description}</p>
            )}
            {renderStepContent()}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        {renderNavButtons()}
      </div>
    </FormProvider>
  );
};
