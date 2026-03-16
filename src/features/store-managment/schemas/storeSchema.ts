import * as yup from 'yup';


// Define store type options
export const storeTypeOptions = ["Mainstore", "Substore", "Virtualstore"] as const;
export type StoreType = typeof storeTypeOptions[number];

// Define status options
export const statusOptions = ['active', 'inactive'] as const;
export type StoreStatus = typeof statusOptions[number];

export const storeSchema = yup.object({
    // Basic Information
    name: yup
        .string()
        .required('Store name is required')
        .min(3, 'Store name must be at least 3 characters')
        .max(255, 'Store name must not exceed 255 characters'),

    contactNumber: yup
        .string()
        .optional()
        .matches(
            /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/,
            { message: 'Please enter a valid phone number', excludeEmptyString: true }
        ),

    // ✅ NEW: Address (separate from location)
    address: yup
        .string()
        .optional()
        .max(500, 'Address must not exceed 500 characters'),

    // Location Details
    location: yup
        .string()
        .optional()
        .max(500, 'Location must not exceed 500 characters'),

    latitude: yup
        .number()
        .transform((value, originalValue) => (originalValue === '' ? undefined : value))
        .nullable()
        .optional()
        .min(-90, 'Latitude must be between -90 and 90')
        .max(90, 'Latitude must be between -90 and 90'),

    longitude: yup
        .number()
        .transform((value, originalValue) => (originalValue === '' ? undefined : value))
        .nullable()
        .optional()
        .min(-180, 'Longitude must be between -180 and 180')
        .max(180, 'Longitude must be between -180 and 180'),

    // Organization Hierarchy
    manager_id: yup
        .string()
        .optional(),

    zone_id: yup
        .string()
        .optional(),

    circle_id: yup
        .string()
        .optional(),

    division_id: yup
        .string()
        .optional(),

    sub_division_id: yup
        .string()
        .optional(),

    sub_station_id: yup
        .string()
        .optional(),

    feeder_id: yup
        .string()
        .optional(),

    // Store Configuration
    store_type: yup
        .string()
        .optional(),

    capacity_units: yup
        .number()
        .transform((value, originalValue) => (originalValue === '' ? undefined : value))
        .nullable()
        .optional()
        .min(0, 'Capacity must be a positive number')
        .integer('Capacity must be a whole number'),

    // ✅ NEW: Virtual Store Flag
    isVirtualStore: yup
        .boolean()
        .default(false),

    // ✅ NEW: Status
    status: yup
        .string()
        .optional()
        .oneOf([...statusOptions, undefined], 'Invalid status')
        .default('active'),

}).required();

export type StoreFormValues = yup.InferType<typeof storeSchema>;
