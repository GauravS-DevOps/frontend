// Example 1.3: Single Section Form
// One section with 4 fields (input, textarea, select, switch)

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder, FormField, SectionConfig } from 'src/components/form-builder';

const schema = z.object({
  projectName: z.string().min(1, 'Project name is required'),
  description: z.string().max(500, 'Description must be under 500 characters'),
  status: z.string().min(1, 'Please select a status'),
  isPublic: z.boolean(),
});

type FormData = z.infer<typeof schema>;

const fields: FormField<FormData>[] = [
  {
    name: 'projectName',
    label: 'Project Name',
    component: 'input',
    placeholder: 'My Awesome Project',
    required: true,
  },
  {
    name: 'description',
    label: 'Description',
    component: 'textarea',
    placeholder: 'Describe your project...',
    rows: 4,
    maxLength: 500,
  },
  {
    name: 'status',
    label: 'Status',
    component: 'select',
    placeholder: 'Select status',
    required: true,
    options: [
      { label: 'Draft', value: 'draft' },
      { label: 'In Progress', value: 'in-progress' },
      { label: 'Completed', value: 'completed' },
      { label: 'On Hold', value: 'on-hold' },
    ],
  },
  {
    name: 'isPublic',
    label: 'Public Project',
    component: 'switch',
    switchLabel: 'Make this project visible to everyone',
  },
];

const sections: SectionConfig<FormData>[] = [
  {
    id: 'project-details',
    title: 'Project Details',
    fields: ['projectName', 'description', 'status', 'isPublic'],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-2' },
  },
];

export const SingleSectionForm = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      projectName: '',
      description: '',
      status: '',
      isPublic: false,
    },
  });

  const onSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    alert(`Submitted: ${JSON.stringify(data, null, 2)}`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Single Section Form</h2>
      <p className="text-gray-600 mb-6 text-sm">
        One section containing input, textarea, select, and switch fields.
      </p>
      <FormBuilder
        form={form}
        fields={fields}
        sections={sections}
        onSubmit={onSubmit}
        submitButtonText="Create Project"
      />
    </div>
  );
};
