// Example 1.4: Multi Section Form
// 3 sections with different fields, different grid layouts per section

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder, FormField, SectionConfig } from 'src/components/form-builder';

const schema = z.object({
  // Personal Info
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  // Address
  street: z.string().min(1, 'Required'),
  city: z.string().min(1, 'Required'),
  state: z.string().min(1, 'Required'),
  zipCode: z.string().min(1, 'Required'),
  // Preferences
  newsletter: z.boolean(),
  notifications: z.string(),
});

type FormData = z.infer<typeof schema>;

const fields: FormField<FormData>[] = [
  // Personal Info fields
  { name: 'firstName', label: 'First Name', component: 'input', required: true },
  { name: 'lastName', label: 'Last Name', component: 'input', required: true },
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', required: true },
  { name: 'phone', label: 'Phone', component: 'input', inputType: 'tel' },
  // Address fields
  { name: 'street', label: 'Street Address', component: 'input', required: true },
  { name: 'city', label: 'City', component: 'input', required: true },
  {
    name: 'state',
    label: 'State',
    component: 'select',
    required: true,
    options: [
      { label: 'California', value: 'CA' },
      { label: 'New York', value: 'NY' },
      { label: 'Texas', value: 'TX' },
      { label: 'Florida', value: 'FL' },
    ],
  },
  { name: 'zipCode', label: 'ZIP Code', component: 'input', required: true },
  // Preference fields
  { name: 'newsletter', label: 'Newsletter', component: 'switch', switchLabel: 'Subscribe to our newsletter' },
  {
    name: 'notifications',
    label: 'Notification Preference',
    component: 'tabs',
    options: [
      { label: 'Email', value: 'email' },
      { label: 'SMS', value: 'sms' },
      { label: 'Push', value: 'push' },
      { label: 'None', value: 'none' },
    ],
  },
];

const sections: SectionConfig<FormData>[] = [
  {
    id: 'personal-info',
    title: 'Personal Information',
    fields: ['firstName', 'lastName', 'email', 'phone'],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-2' },
    animation: { delay: 0 },
  },
  {
    id: 'address',
    title: 'Address',
    fields: ['street', 'city', 'state', 'zipCode'],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-4' },
    animation: { delay: 0.1 },
  },
  {
    id: 'preferences',
    title: 'Preferences',
    fields: ['newsletter', 'notifications'],
    layout: { classNames: 'grid grid-cols-1' },
    animation: { delay: 0.2 },
  },
];

export const MultiSectionForm = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      newsletter: false,
      notifications: 'email',
    },
  });

  const onSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    alert(`Submitted: ${JSON.stringify(data, null, 2)}`);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Multi Section Form</h2>
      <p className="text-gray-600 mb-6 text-sm">
        3 sections with different grid layouts and animated entrance.
      </p>
      <FormBuilder
        form={form}
        fields={fields}
        sections={sections}
        onSubmit={onSubmit}
        submitButtonText="Save Profile"
      />
    </div>
  );
};
