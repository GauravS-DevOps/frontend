// Example 5.1-5.3: Field Array Forms
// Dynamic repeatable fields with validation

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder, FormField, SectionConfig, FieldArraySectionConfig } from 'src/components/form-builder';

// Item validation schema (for validating before adding new item)
const generatorItemSchema = z.object({
  name: z.string().min(1, 'Generator name is required'),
  capacity: z.number().min(1, 'Capacity must be greater than 0'),
  type: z.string().min(1, 'Type is required'),
});

// Full form schema
const plantSchema = z.object({
  plantName: z.string().min(1, 'Plant name is required'),
  location: z.string().min(1, 'Location is required'),
  generators: z.array(generatorItemSchema).min(1, 'At least one generator is required'),
});

type PlantFormData = z.infer<typeof plantSchema>;

// All field configs (both main form and field array items)
// Using 'any' for field array item fields since they get dynamically mapped
const fields: FormField<PlantFormData>[] = [
  // Main plant fields
  {
    name: 'plantName',
    label: 'Plant Name',
    component: 'input',
    placeholder: 'Solar Plant Alpha',
    required: true,
  },
  {
    name: 'location',
    label: 'Location',
    component: 'input',
    placeholder: 'California, USA',
    required: true,
  },
  // Generator item fields (used inside field array)
  // These are mapped to generators.{index}.{fieldName} at runtime
  {
    name: 'generators.0.name' as any,
    label: 'Generator Name',
    component: 'input',
    placeholder: 'Generator A',
    required: true,
  },
  {
    name: 'generators.0.capacity' as any,
    label: 'Capacity (MW)',
    component: 'input',
    inputType: 'number',
    placeholder: '100',
    min: 1,
    required: true,
  },
  {
    name: 'generators.0.type' as any,
    label: 'Type',
    component: 'select',
    placeholder: 'Select type',
    required: true,
    options: [
      { label: 'Solar PV', value: 'solar-pv' },
      { label: 'Wind Turbine', value: 'wind' },
      { label: 'Hydro', value: 'hydro' },
      { label: 'Diesel', value: 'diesel' },
    ],
  },
];

// Sections config with field array
const sections: SectionConfig<PlantFormData>[] = [
  {
    id: 'plant-info',
    title: 'Plant Information',
    fields: ['plantName', 'location'],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-2' },
  },
  {
    id: 'generators',
    type: 'field-array',
    title: 'Generators',
    name: 'generators',
    fields: ['generators.0.name', 'generators.0.capacity', 'generators.0.type'],
    itemTitlePrefix: 'Generator',
    addButtonText: 'Add Generator',
    defaultItem: { name: '', capacity: 0, type: '' },
    itemValidationSchema: generatorItemSchema,
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-3' },
    minItems: 1,
    maxItems: 5,
  } as FieldArraySectionConfig<PlantFormData>,
];

export const FieldArrayForm = () => {
  const form = useForm<PlantFormData>({
    resolver: zodResolver(plantSchema),
    defaultValues: {
      plantName: '',
      location: '',
      generators: [],
    },
  });

  const onSubmit = (data: PlantFormData) => {
    console.log('Form submitted:', data);
    alert(`Submitted: ${JSON.stringify(data, null, 2)}`);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Field Array Form</h2>
      <p className="text-gray-600 mb-6 text-sm">
        Dynamic repeatable fields with item validation. Min 1 generator, max 5.
        Each generator must be valid before adding a new one.
      </p>
      <FormBuilder
        form={form}
        fields={fields}
        sections={sections}
        onSubmit={onSubmit}
        submitButtonText="Save Plant Configuration"
      />
    </div>
  );
};
