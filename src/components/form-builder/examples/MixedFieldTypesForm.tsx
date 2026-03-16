// Example 1.6: Mixed Field Types Form
// One form using ALL field components

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder, FormField, SectionConfig } from 'src/components/form-builder';

const schema = z.object({
  // Basic inputs
  username: z.string().min(3, 'At least 3 characters'),
  password: z.string().min(8, 'At least 8 characters'),
  bio: z.string().max(200).optional(),
  // Selections
  country: z.string().min(1, 'Select a country'),
  interests: z.array(z.string()).min(1, 'Select at least one interest'),
  // Toggles
  twoFactor: z.boolean(),
  theme: z.string(),
  // Date/Time
  birthDate: z.string().min(1, 'Required'),
  reminderTime: z.string().optional(),
  // File
  avatar: z.any().optional(),
  // Options
  plan: z.string(),
  billingCycle: z.string(),
  // With units
  budget: z.number().min(0),
  budgetUnit: z.string(),
});

type FormData = z.infer<typeof schema>;

const fields: FormField<FormData>[] = [
  // Input types
  {
    name: 'username',
    label: 'Username',
    component: 'input',
    placeholder: '@username',
    prefix: '@',
    required: true,
  },
  {
    name: 'password',
    label: 'Password',
    component: 'password-input',
    placeholder: 'Enter password',
    required: true,
  },
  {
    name: 'bio',
    label: 'Bio',
    component: 'textarea',
    placeholder: 'Tell us about yourself...',
    rows: 3,
    maxLength: 200,
  },
  // Select & Checkbox-list
  {
    name: 'country',
    label: 'Country',
    component: 'select',
    placeholder: 'Select your country',
    required: true,
    options: [
      { label: 'United States', value: 'us' },
      { label: 'Canada', value: 'ca' },
      { label: 'United Kingdom', value: 'uk' },
      { label: 'Germany', value: 'de' },
      { label: 'France', value: 'fr' },
    ],
  },
  {
    name: 'interests',
    label: 'Interests',
    component: 'checkbox-list',
    required: true,
    columns: 2,
    options: [
      { label: 'Technology', value: 'tech', description: 'Software & Hardware' },
      { label: 'Design', value: 'design', description: 'UI/UX & Graphics' },
      { label: 'Business', value: 'business', description: 'Management & Strategy' },
      { label: 'Science', value: 'science', description: 'Research & Discovery' },
    ],
  },
  // Switch & Tabs
  {
    name: 'twoFactor',
    label: 'Two-Factor Authentication',
    component: 'switch',
    switchLabel: 'Enable 2FA for extra security',
  },
  {
    name: 'theme',
    label: 'Theme',
    component: 'tabs',
    options: [
      { label: 'Light', value: 'light' },
      { label: 'Dark', value: 'dark' },
      { label: 'System', value: 'system' },
    ],
  },
  // Date & Time pickers
  {
    name: 'birthDate',
    label: 'Birth Date',
    component: 'date-picker',
    required: true,
  },
  {
    name: 'reminderTime',
    label: 'Daily Reminder',
    component: 'time-picker',
  },
  // File upload
  {
    name: 'avatar',
    label: 'Profile Picture',
    component: 'file-upload',
    accept: 'image/*',
    description: 'Upload a profile image (JPG, PNG)',
  },
  // Option Button Group
  {
    name: 'plan',
    label: 'Select Plan',
    component: 'option-button-group',
    columns: 3,
    options: [
      { label: 'Free', value: 'free' },
      { label: 'Pro', value: 'pro' },
      { label: 'Enterprise', value: 'enterprise' },
    ],
  },
  // Option Switcher
  {
    name: 'billingCycle',
    label: 'Billing Cycle',
    component: 'option-switcher',
    options: [
      { label: 'Monthly', value: 'monthly' },
      { label: 'Yearly', value: 'yearly' },
    ],
  },
  // Input with units
  {
    name: 'budget',
    label: 'Monthly Budget',
    component: 'input-with-units',
    inputType: 'number',
    placeholder: '1000',
    unitFieldName: 'budgetUnit',
    units: [
      { label: 'USD', value: 'usd' },
      { label: 'EUR', value: 'eur' },
      { label: 'GBP', value: 'gbp' },
    ],
  },
];

const sections: SectionConfig<FormData>[] = [
  {
    id: 'account',
    title: 'Account',
    fields: ['username', 'password', 'bio'],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-2' },
  },
  {
    id: 'profile',
    title: 'Profile',
    fields: ['country', 'interests', 'birthDate', 'reminderTime'],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-2' },
  },
  {
    id: 'preferences',
    title: 'Preferences',
    fields: ['twoFactor', 'theme', 'avatar'],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-3' },
  },
  {
    id: 'billing',
    title: 'Billing',
    fields: ['plan', 'billingCycle', 'budget'],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-3' },
  },
];

export const MixedFieldTypesForm = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      username: '',
      password: '',
      bio: '',
      country: '',
      interests: [],
      twoFactor: false,
      theme: 'system',
      birthDate: '',
      reminderTime: '',
      avatar: null,
      plan: 'free',
      billingCycle: 'monthly',
      budget: 0,
      budgetUnit: 'usd',
    },
  });

  const onSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    alert(`Submitted: ${JSON.stringify(data, null, 2)}`);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Mixed Field Types Form</h2>
      <p className="text-gray-600 mb-6 text-sm">
        Showcasing ALL available field components in one form.
      </p>
      <FormBuilder
        form={form}
        fields={fields}
        sections={sections}
        onSubmit={onSubmit}
        submitButtonText="Save All Settings"
      />
    </div>
  );
};
