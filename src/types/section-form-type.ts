import { FieldValues, Path } from 'react-hook-form';
import { z } from 'zod';

/**
 * Layout configuration for form sections
 */
export interface SectionLayout {
  columns?: 1 | 2 | 3 | 4;
  classNames?: string;
  gap?: 'sm' | 'md' | 'lg';
}

/**
 * Animation configuration
 */
export interface AnimationConfig {
  delay?: number;
  duration?: number;
  type?: 'fade' | 'slide' | 'scale';
}

/**
 * Base section configuration
 */
export interface BaseSectionConfig<T extends FieldValues> {
  id: string;
  title?: string;
  description?: string;
  layout: SectionLayout;
  animation?: AnimationConfig;
  cy_id?: string;
  collapsible?: boolean;
  defaultCollapsed?: boolean;
}

/**
 * Standard section configuration - for regular form fields
 */
export interface StandardSectionConfig<T extends FieldValues> extends BaseSectionConfig<T> {
  type?: 'standard';
  fields: (Path<T> | string)[];
}

/**
 * Field array section configuration - for repeatable field groups
 */
export interface FieldArraySectionConfig<T extends FieldValues> extends BaseSectionConfig<T> {
  type: 'field-array';
  name: Path<T> | string;
  fields: string[];
  itemValidationSchema?: z.ZodSchema<any>;
  defaultItem: Record<string, unknown>;
  minItems?: number;
  maxItems?: number;
  addButtonText?: string;
  removeButtonText?: string;
  itemTitlePrefix?: string;
  confirmRemove?: boolean;
  confirmRemoveMessage?: string;
}

/**
 * Custom section configuration - for custom rendered sections
 */
export interface CustomSectionConfig<T extends FieldValues> extends BaseSectionConfig<T> {
  type: 'custom';
  render: (props: { form: any }) => React.ReactNode;
}

/**
 * Union type for all section types
 */
export type SectionConfig<T extends FieldValues> = 
  | StandardSectionConfig<T>
  | FieldArraySectionConfig<T>
  | CustomSectionConfig<T>;

/**
 * Form layout configuration
 */
export interface FormLayoutConfig<T extends FieldValues> {
  sections: SectionConfig<T>[];
  submitPosition?: 'left' | 'center' | 'right' | 'full';
  showProgress?: boolean;
  progressSteps?: string[];
}
