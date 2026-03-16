import { useState, useCallback } from 'react';
import { useForm, FieldValues, DefaultValues, UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

interface UseModalFormOptions<T extends FieldValues> {
  schema: z.ZodSchema<T>;
  defaultValues: DefaultValues<T>;

  /**
   * Your submit handler. Throw an error (or return a rejected promise)
   * to show it as a server error inside the modal.
   */
  onSubmit: (data: T, form: UseFormReturn<T>) => Promise<void> | void;

  /** Called after successful submission */
  onSuccess?: () => void;

  /** Called on error (in addition to showing serverError) */
  onError?: (error: unknown) => void;

  /** Auto-close modal after successful submit (default: true) */
  closeOnSuccess?: boolean;

  /** Reset form when modal closes (default: true) */
  resetOnClose?: boolean;
}

interface UseModalFormReturn<T extends FieldValues> {
  // ── Modal state ──
  isOpen: boolean;
  /** Open the modal. Optionally pass override values (edit mode). */
  open: (overrides?: Partial<T>) => void;
  /** Close the modal. Blocked during submission. */
  close: () => void;

  // ── Form state ──
  form: UseFormReturn<T>;

  // ── Submission ──
  /** Pre-wired submit handler. Attach to your button or form. */
  handleSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>;
  isSubmitting: boolean;

  // ── Error handling ──
  /** Server/API error message (set when onSubmit throws) */
  serverError: string | null;
  clearServerError: () => void;
}

interface FieldErrors {
  fieldErrors?: Record<string, string>;
  message?: string;
  data?: { message?: string };
}

export function useModalForm<T extends FieldValues>(
  options: UseModalFormOptions<T>
): UseModalFormReturn<T> {
  const {
    schema,
    defaultValues,
    onSubmit,
    onSuccess,
    onError,
    closeOnSuccess = true,
    resetOnClose = true,
  } = options;

  const [isOpen, setIsOpen] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<T>({
    resolver: zodResolver(schema as any) as any,
    defaultValues,
    mode: 'onTouched',
  });

  // ── Open ──
  const open = useCallback(
    (overrides?: Partial<T>) => {
      const values = overrides
        ? ({ ...defaultValues, ...overrides } as DefaultValues<T>)
        : defaultValues;
      form.reset(values);
      setServerError(null);
      setIsOpen(true);
    },
    [form, defaultValues]
  );

  // ── Close ──
  const close = useCallback(() => {
    // Block close during submission
    if (form.formState.isSubmitting) return;
    setIsOpen(false);
    setServerError(null);
    if (resetOnClose) {
      // Small delay so the close animation finishes before reset
      setTimeout(() => form.reset(defaultValues), 150);
    }
  }, [form, defaultValues, resetOnClose]);

  // ── Submit ──
  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      setServerError(null);
      await onSubmit(data, form);
      onSuccess?.();
      if (closeOnSuccess) {
        setIsOpen(false);
        if (resetOnClose) {
          setTimeout(() => form.reset(defaultValues), 150);
        }
      }
    } catch (error: unknown) {
      const err = error as FieldErrors;
      // Handle field-level errors from API
      if (err?.fieldErrors && typeof err.fieldErrors === 'object') {
        Object.entries(err.fieldErrors).forEach(([field, message]) => {
          form.setError(field as any, {
            type: 'server',
            message: message as string,
          });
        });
      }
      // Handle general error
      const message =
        err?.message || err?.data?.message || 'Something went wrong';
      setServerError(message);
      onError?.(error);
    }
  });

  return {
    isOpen,
    open,
    close,
    form,
    handleSubmit,
    isSubmitting: form.formState.isSubmitting,
    serverError,
    clearServerError: () => setServerError(null),
  };
}
