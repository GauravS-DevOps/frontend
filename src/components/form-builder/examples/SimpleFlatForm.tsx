// Example 1.1: Simple Flat Form
// 3-4 fields (input, select, checkbox), NO sections, NO steps

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder, FormField } from 'src/components/form-builder';

const schema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  role: z.string().min(1, 'Please select a role'),
  agreeToTerms: z.boolean().refine((val) => val === true, 'You must agree to terms'),
});

type FormData = z.infer<typeof schema>;

const fields: FormField<FormData>[] = [
  {
    name: 'fullName',
    label: 'Full Name',
    component: 'input',
    placeholder: 'Enter your full name',
    required: true,
  },
  {
    name: 'email',
    label: 'Email Address',
    component: 'input',
    inputType: 'email',
    placeholder: 'you@example.com',
    required: true,
  },
  {
    name: 'role',
    label: 'Role',
    component: 'select',
    placeholder: 'Select your role',
    required: true,
    options: [
      { label: 'Developer', value: 'developer' },
      { label: 'Designer', value: 'designer' },
      { label: 'Manager', value: 'manager' },
      { label: 'Other', value: 'other' },
    ],
  },
  {
    name: 'agreeToTerms',
    label: 'Terms',
    component: 'checkbox',
    checkboxLabel: 'I agree to the terms and conditions',
    required: true,
  },
];

export const SimpleFlatForm = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      role: '',
      agreeToTerms: false,
    },
  });

  const onSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    alert(`Submitted: ${JSON.stringify(data, null, 2)}`);
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">Simple Flat Form</h2>
      <p className="text-gray-600 mb-6 text-sm">
        Basic form with input, select, and checkbox fields rendered flat (no sections).
      </p>
      <FormBuilder
        form={form}
        fields={fields}
        onSubmit={onSubmit}
        submitButtonText="Submit"
      />
    </div>
  );
};
