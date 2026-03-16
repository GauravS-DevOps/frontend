// lib/zod-schemas/spare-part.schema.ts

import * as yup from 'yup';
import { SPARE_PART_CATEGORIES, SPARE_PART_UNITS } from '@/types/spare-parts.types';

const categoryValues = SPARE_PART_CATEGORIES.map(c => c.value);
const unitValues = SPARE_PART_UNITS.map(u => u.value);

export const sparePartSchema = yup.object().shape({
  part_name: yup
    .string()
    .required('Part name is required')
    .min(3, 'Part name must be at least 3 characters')
    .max(255, 'Part name cannot exceed 255 characters'),
  
  part_code: yup
    .string()
    .required('Part code is required')
    .matches(/^[A-Z0-9-]+$/, 'Part code must contain only uppercase letters, numbers, and hyphens')
    .min(3, 'Part code must be at least 3 characters')
    .max(50, 'Part code cannot exceed 50 characters'),
  
  category: yup
    .string()
    .required('Category is required')
    .oneOf(categoryValues, 'Please select a valid category'),
  
  unit: yup
    .string()
    .required('Unit is required')
    .oneOf(unitValues, 'Please select a valid unit'),
  
  unit_price: yup
    .number()
    .nullable()
    .transform((value, originalValue) => (originalValue === '' ? null : value))
    .min(0, 'Unit price cannot be negative')
    .max(99999999.99, 'Unit price is too high'),
  
  min_stock_level: yup
    .number()
    .required('Minimum stock level is required')
    .min(0, 'Minimum stock level cannot be negative')
    .integer('Minimum stock level must be a whole number'),
  
  description: yup
    .string()
    .nullable()
    .max(1000, 'Description cannot exceed 1000 characters'),
  
  is_active: yup
    .boolean()
    .default(true),
  
  supplier_name: yup
    .string()
    .nullable()
    .max(255, 'Supplier name cannot exceed 255 characters'),
  
  supplier_contact: yup
    .string()
    .nullable()
    .max(100, 'Supplier contact cannot exceed 100 characters'),
});

export type SparePartFormValues = yup.InferType<typeof sparePartSchema>;