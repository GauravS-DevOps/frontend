// Example 6.1-6.2: Multi-Step Form
// Step navigation with validation per step

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { StepFormBuilder, FormField, StepConfig } from 'src/components/form-builder';

const schema = z.object({
  // Step 1: Company Info
  companyName: z.string().min(2, 'Company name is required'),
  industry: z.string().min(1, 'Please select an industry'),
  companySize: z.string().min(1, 'Please select company size'),
  // Step 2: Contact Info
  contactName: z.string().min(2, 'Contact name is required'),
  contactEmail: z.string().email('Invalid email address'),
  contactPhone: z.string().optional(),
  // Step 3: Preferences
  plan: z.string().min(1, 'Please select a plan'),
  billingCycle: z.string(),
  termsAccepted: z.boolean().refine((val) => val === true, 'You must accept terms'),
});

type FormData = z.infer<typeof schema>;

const fields: FormField<FormData>[] = [
  // Step 1 fields
  {
    name: 'companyName',
    label: 'Company Name',
    component: 'input',
    placeholder: 'Acme Corporation',
    required: true,
  },
  {
    name: 'industry',
    label: 'Industry',
    component: 'select',
    placeholder: 'Select industry',
    required: true,
    options: [
      { label: 'Technology', value: 'tech' },
      { label: 'Healthcare', value: 'healthcare' },
      { label: 'Finance', value: 'finance' },
      { label: 'Manufacturing', value: 'manufacturing' },
      { label: 'Retail', value: 'retail' },
      { label: 'Other', value: 'other' },
    ],
  },
  {
    name: 'companySize',
    label: 'Company Size',
    component: 'option-button-group',
    columns: 4,
    options: [
      { label: '1-10', value: '1-10' },
      { label: '11-50', value: '11-50' },
      { label: '51-200', value: '51-200' },
      { label: '200+', value: '200+' },
    ],
  },
  // Step 2 fields
  {
    name: 'contactName',
    label: 'Contact Name',
    component: 'input',
    placeholder: 'John Doe',
    required: true,
  },
  {
    name: 'contactEmail',
    label: 'Email',
    component: 'input',
    inputType: 'email',
    placeholder: 'john@acme.com',
    required: true,
  },
  {
    name: 'contactPhone',
    label: 'Phone',
    component: 'input',
    inputType: 'tel',
    placeholder: '+1 (555) 123-4567',
  },
  // Step 3 fields
  {
    name: 'plan',
    label: 'Select Plan',
    component: 'tabs',
    options: [
      { label: 'Starter', value: 'starter' },
      { label: 'Professional', value: 'professional' },
      { label: 'Enterprise', value: 'enterprise' },
    ],
  },
  {
    name: 'billingCycle',
    label: 'Billing Cycle',
    component: 'option-switcher',
    options: [
      { label: 'Monthly', value: 'monthly' },
      { label: 'Yearly (Save 20%)', value: 'yearly' },
    ],
  },
  {
    name: 'termsAccepted',
    label: 'Terms',
    component: 'checkbox',
    checkboxLabel: 'I accept the terms and conditions',
    required: true,
  },
];

const steps: StepConfig<FormData>[] = [
  {
    id: 'company',
    title: 'Company',
    description: 'Tell us about your company',
    fields: ['companyName', 'industry', 'companySize'],
    layout: { classNames: 'grid grid-cols-1' },
    validationFields: ['companyName', 'industry', 'companySize'],
  },
  {
    id: 'contact',
    title: 'Contact',
    description: 'Primary contact information',
    fields: ['contactName', 'contactEmail', 'contactPhone'],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-2' },
    validationFields: ['contactName', 'contactEmail'],
  },
  {
    id: 'plan',
    title: 'Plan',
    description: 'Choose your subscription plan',
    fields: ['plan', 'billingCycle', 'termsAccepted'],
    layout: { classNames: 'grid grid-cols-1' },
    validationFields: ['plan', 'termsAccepted'],
  },
];

export const MultiStepForm = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      companyName: '',
      industry: '',
      companySize: '',
      contactName: '',
      contactEmail: '',
      contactPhone: '',
      plan: 'professional',
      billingCycle: 'monthly',
      termsAccepted: false,
    },
    mode: 'onChange',
  });

  const onSubmit = async (data: FormData) => {
    console.log('Form submitted:', data);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    alert(`Submitted: ${JSON.stringify(data, null, 2)}`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Multi-Step Form</h2>
      <p className="text-gray-600 mb-6 text-sm">
        3-step onboarding with per-step validation. Cannot proceed until current step is valid.
      </p>
      <div className="bg-white p-6 rounded-lg border">
        <StepFormBuilder
          form={form}
          fields={fields}
          steps={steps}
          onSubmit={onSubmit}
          submitButtonText="Complete Setup"
          nextButtonText="Continue"
          prevButtonText="Go Back"
        />
      </div>
    </div>
  );
};
