// Example 7.1-7.3: Conditional Rendering
// Show/hide fields based on other field values

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder, FormField, SectionConfig } from 'src/components/form-builder';

const schema = z.object({
  employmentType: z.string().min(1, 'Required'),
  // Conditional fields
  companyName: z.string().optional(),
  jobTitle: z.string().optional(),
  businessName: z.string().optional(),
  businessType: z.string().optional(),
  studentId: z.string().optional(),
  university: z.string().optional(),
  retirementDate: z.string().optional(),
  // Payment
  paymentMethod: z.string().min(1, 'Required'),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  bankName: z.string().optional(),
  accountNumber: z.string().optional(),
  cryptoWallet: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const fields: FormField<FormData>[] = [
  // Employment type selector
  {
    name: 'employmentType',
    label: 'Employment Type',
    component: 'tabs',
    required: true,
    options: [
      { label: 'Employed', value: 'employed' },
      { label: 'Self-Employed', value: 'self-employed' },
      { label: 'Student', value: 'student' },
      { label: 'Retired', value: 'retired' },
    ],
  },
  // Employed fields
  {
    name: 'companyName',
    label: 'Company Name',
    component: 'input',
    placeholder: 'Where do you work?',
    conditionalRender: {
      watchField: 'employmentType',
      showWhen: 'employed',
    },
  },
  {
    name: 'jobTitle',
    label: 'Job Title',
    component: 'input',
    placeholder: 'Your role',
    conditionalRender: {
      watchField: 'employmentType',
      showWhen: 'employed',
    },
  },
  // Self-employed fields
  {
    name: 'businessName',
    label: 'Business Name',
    component: 'input',
    placeholder: 'Your business name',
    conditionalRender: {
      watchField: 'employmentType',
      showWhen: 'self-employed',
    },
  },
  {
    name: 'businessType',
    label: 'Business Type',
    component: 'select',
    placeholder: 'Select type',
    conditionalRender: {
      watchField: 'employmentType',
      showWhen: 'self-employed',
    },
    options: [
      { label: 'Sole Proprietorship', value: 'sole' },
      { label: 'LLC', value: 'llc' },
      { label: 'Corporation', value: 'corp' },
      { label: 'Partnership', value: 'partnership' },
    ],
  },
  // Student fields
  {
    name: 'university',
    label: 'University',
    component: 'input',
    placeholder: 'Your university',
    conditionalRender: {
      watchField: 'employmentType',
      showWhen: 'student',
    },
  },
  {
    name: 'studentId',
    label: 'Student ID',
    component: 'input',
    placeholder: 'Your student ID',
    conditionalRender: {
      watchField: 'employmentType',
      showWhen: 'student',
    },
  },
  // Retired fields
  {
    name: 'retirementDate',
    label: 'Retirement Date',
    component: 'date-picker',
    conditionalRender: {
      watchField: 'employmentType',
      showWhen: 'retired',
    },
  },
  // Payment method
  {
    name: 'paymentMethod',
    label: 'Payment Method',
    component: 'option-button-group',
    required: true,
    columns: 3,
    options: [
      { label: 'Credit Card', value: 'card' },
      { label: 'Bank Transfer', value: 'bank' },
      { label: 'Crypto', value: 'crypto' },
    ],
  },
  // Card fields (shown when paymentMethod is 'card')
  {
    name: 'cardNumber',
    label: 'Card Number',
    component: 'input',
    placeholder: '4242 4242 4242 4242',
    conditionalRender: {
      watchField: 'paymentMethod',
      showWhen: 'card',
    },
  },
  {
    name: 'cardExpiry',
    label: 'Expiry Date',
    component: 'input',
    placeholder: 'MM/YY',
    conditionalRender: {
      watchField: 'paymentMethod',
      showWhen: 'card',
    },
  },
  // Bank fields (shown when paymentMethod is 'bank')
  {
    name: 'bankName',
    label: 'Bank Name',
    component: 'input',
    placeholder: 'Your bank',
    conditionalRender: {
      watchField: 'paymentMethod',
      showWhen: 'bank',
    },
  },
  {
    name: 'accountNumber',
    label: 'Account Number',
    component: 'input',
    placeholder: 'Account number',
    conditionalRender: {
      watchField: 'paymentMethod',
      showWhen: 'bank',
    },
  },
  // Crypto fields
  {
    name: 'cryptoWallet',
    label: 'Wallet Address',
    component: 'input',
    placeholder: '0x...',
    conditionalRender: {
      watchField: 'paymentMethod',
      showWhen: 'crypto',
    },
  },
];

const sections: SectionConfig<FormData>[] = [
  {
    id: 'employment',
    title: 'Employment Information',
    fields: [
      'employmentType',
      'companyName',
      'jobTitle',
      'businessName',
      'businessType',
      'university',
      'studentId',
      'retirementDate',
    ],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-2' },
  },
  {
    id: 'payment',
    title: 'Payment Details',
    fields: [
      'paymentMethod',
      'cardNumber',
      'cardExpiry',
      'bankName',
      'accountNumber',
      'cryptoWallet',
    ],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-2' },
  },
];

export const ConditionalForm = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      employmentType: '',
      companyName: '',
      jobTitle: '',
      businessName: '',
      businessType: '',
      studentId: '',
      university: '',
      retirementDate: '',
      paymentMethod: '',
      cardNumber: '',
      cardExpiry: '',
      bankName: '',
      accountNumber: '',
      cryptoWallet: '',
    },
  });

  const onSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    alert(`Submitted: ${JSON.stringify(data, null, 2)}`);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Conditional Rendering Form</h2>
      <p className="text-gray-600 mb-6 text-sm">
        Fields appear/hide based on selections. Try different employment types and payment methods.
      </p>
      <FormBuilder
        form={form}
        fields={fields}
        sections={sections}
        onSubmit={onSubmit}
        submitButtonText="Submit Application"
      />
    </div>
  );
};
