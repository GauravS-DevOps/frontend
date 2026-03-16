import { useState, useCallback } from 'react';
import { FieldValues, UseFormReturn } from 'react-hook-form';
import type { StepConfig } from '../types/layout.types';

interface UseStepFormOptions<T extends FieldValues> {
  form: UseFormReturn<T>;
  steps: StepConfig<T>[];
  /** Called when user completes the last step */
  onComplete?: () => void;
}

export interface UseStepFormReturn<T extends FieldValues> {
  currentStep: number;
  currentStepConfig: StepConfig<T>;
  totalSteps: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  progress: number;

  /** Validate current step and advance. Returns true if successful. */
  next: () => Promise<boolean>;
  /** Go back one step (no validation needed). */
  prev: () => void;
  /** Jump to a specific step (use with caution). */
  goTo: (step: number) => void;
  /** Reset to first step. */
  reset: () => void;

  /** Track which steps have been visited (for the step indicator). */
  visitedSteps: Set<number>;
  /** Track which steps passed validation. */
  completedSteps: Set<number>;
}

export function useStepForm<T extends FieldValues>(
  options: UseStepFormOptions<T>
): UseStepFormReturn<T> {
  const { form, steps, onComplete } = options;

  const [currentStep, setCurrentStep] = useState(0);
  const [visitedSteps, setVisitedSteps] = useState<Set<number>>(new Set([0]));
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const totalSteps = steps.length;
  const isFirstStep = currentStep === 0;
  const isLastStep = currentStep === totalSteps - 1;
  const currentStepConfig = steps[currentStep];
  const progress = ((currentStep + 1) / totalSteps) * 100;

  // ── Validate current step ──
  const validateCurrentStep = useCallback(async (): Promise<boolean> => {
    const step = steps[currentStep];

    // 1. Validate specific fields if defined
    if (step.validationFields && step.validationFields.length > 0) {
      const isValid = await form.trigger(step.validationFields);
      if (!isValid) return false;
    }

    // 2. Run custom validator if defined
    if (step.validate) {
      const result = await step.validate(form.getValues());
      if (result !== true) {
        if (typeof result === 'string') {
          console.warn(`Step validation failed: ${result}`);
        }
        return false;
      }
    }

    return true;
  }, [currentStep, steps, form]);

  // ── Next ──
  const next = useCallback(async (): Promise<boolean> => {
    if (isLastStep) {
      const valid = await validateCurrentStep();
      if (valid) {
        setCompletedSteps((prev) => new Set(prev).add(currentStep));
        onComplete?.();
      }
      return valid;
    }

    const valid = await validateCurrentStep();
    if (!valid) return false;

    setCompletedSteps((prev) => new Set(prev).add(currentStep));
    setCurrentStep((prev) => {
      const nextStep = prev + 1;
      setVisitedSteps((v) => new Set(v).add(nextStep));
      return nextStep;
    });
    return true;
  }, [currentStep, isLastStep, validateCurrentStep, onComplete]);

  // ── Prev ──
  const prev = useCallback(() => {
    if (!isFirstStep) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [isFirstStep]);

  // ── GoTo ──
  const goTo = useCallback(
    (step: number) => {
      if (step >= 0 && step < totalSteps) {
        setCurrentStep(step);
        setVisitedSteps((v) => new Set(v).add(step));
      }
    },
    [totalSteps]
  );

  // ── Reset ──
  const reset = useCallback(() => {
    setCurrentStep(0);
    setVisitedSteps(new Set([0]));
    setCompletedSteps(new Set());
  }, []);

  return {
    currentStep,
    currentStepConfig,
    totalSteps,
    isFirstStep,
    isLastStep,
    progress,
    next,
    prev,
    goTo,
    reset,
    visitedSteps,
    completedSteps,
  };
}
