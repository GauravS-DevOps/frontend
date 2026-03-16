import type { FieldValues, Path } from 'react-hook-form';
import type { ZodType } from 'zod';
import type { ReactNode } from 'react';

// ─────────────────────────────────────────────
// SECTION TYPES
// ─────────────────────────────────────────────

export interface StandardSectionConfig {
  id: string;
  type?: 'standard';
  title?: string;
  fields: string[];
  layout?: { classNames?: string };
  animation?: { delay: number };
  cy_id?: string;
}

export interface FieldArraySectionConfig<T extends FieldValues> {
  id: string;
  type: 'field-array';
  title: string;
  name: Path<T>;
  fields: string[];
  itemValidationSchema?: ZodType<any, any, any>;
  layout?: { classNames?: string };
  animation?: { delay: number };
  itemTitlePrefix: string;
  addButtonText: string;
  defaultItem: any;
  cy_id?: string;
  minItems?: number;
  maxItems?: number;
}

export type SectionConfig<T extends FieldValues> =
  | StandardSectionConfig
  | FieldArraySectionConfig<T>;

// ─────────────────────────────────────────────
// STEP CONFIG (for multi-step forms)
// ─────────────────────────────────────────────

export interface StepConfig<T extends FieldValues> {
  id: string;
  title: string;
  description?: string;
  icon?: ReactNode;

  /**
   * Option A: Render this step using sections (grouped fields)
   */
  sections?: SectionConfig<T>[];

  /**
   * Option B: Render this step as flat fields (no section wrappers)
   */
  fields?: string[];

  /** Grid class for flat fields mode */
  layout?: { classNames?: string };

  /**
   * Fields to validate before allowing "Next".
   */
  validationFields?: Path<T>[];

  /** Optional custom validator for this step */
  validate?: (values: T) => Promise<boolean | string> | boolean | string;
}
