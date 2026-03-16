import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder } from '../components/';
import type { FormField } from 'src/components/form-builder/types/field.types';
import type { SectionConfig } from 'src/components/form-builder/types/layout.types';

// ═══════════════════════════════════════════════════════════════
// 1.1 Simple Flat Form
// ═══════════════════════════════════════════════════════════════

const simpleFlatSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  category: z.string().min(1, 'Select a category'),
  subscribe: z.boolean(),
});

type SimpleFlatData = z.infer<typeof simpleFlatSchema>;

const simpleFlatFields: FormField<SimpleFlatData>[] = [
  { name: 'name', label: 'Full Name', component: 'input', placeholder: 'John Doe', cy_id: 'name' },
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', placeholder: 'john@example.com', cy_id: 'email' },
  { name: 'category', label: 'Category', component: 'select', options: [
    { value: 'personal', label: 'Personal' },
    { value: 'business', label: 'Business' },
  ], cy_id: 'category' },
  { name: 'subscribe', label: 'Subscribe to newsletter', component: 'checkbox', cy_id: 'subscribe' },
];

export const BasicFlatForm = () => {
  const form = useForm<SimpleFlatData>({
    resolver: zodResolver(simpleFlatSchema),
    defaultValues: { name: '', email: '', category: '', subscribe: false },
  });

  const onSubmit = (data: SimpleFlatData) => {
    console.log('Form submitted:', data);
    alert(`Hello ${data.name}! Form submitted successfully.`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">1.1 Simple Flat Form</h2>
      <p className="text-gray-600">3-4 fields (input, select, checkbox), NO sections, just fields prop</p>
      
      <div className="bg-white p-6 rounded-lg shadow max-w-md">
        <FormBuilder
          form={form}
          fields={simpleFlatFields}
          onSubmit={onSubmit}
          submitButtonText="Submit"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 1.2 Flat Form with Custom Grid
// ═══════════════════════════════════════════════════════════════

const gridFormSchema = z.object({
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  city: z.string().min(1, 'Required'),
});

type GridFormData = z.infer<typeof gridFormSchema>;

const gridFormFields: FormField<GridFormData>[] = [
  { name: 'firstName', label: 'First Name', component: 'input', cy_id: 'fname' },
  { name: 'lastName', label: 'Last Name', component: 'input', cy_id: 'lname' },
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', cy_id: 'email' },
  { name: 'phone', label: 'Phone', component: 'input', inputType: 'tel', cy_id: 'phone' },
  { name: 'city', label: 'City', component: 'input', cy_id: 'city' },
];

export const FlatFormWithGrid = () => {
  const form = useForm<GridFormData>({
    resolver: zodResolver(gridFormSchema),
    defaultValues: { firstName: '', lastName: '', email: '', phone: '', city: '' },
  });

  const onSubmit = (data: GridFormData) => {
    console.log('Form submitted:', data);
    alert('Contact saved!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">1.2 Flat Form with Custom Grid</h2>
      <p className="text-gray-600">5 fields rendered flat with gridClassName="grid grid-cols-3"</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <FormBuilder
          form={form}
          fields={gridFormFields}
          onSubmit={onSubmit}
          gridClassName="grid grid-cols-3"
          submitButtonText="Save Contact"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 1.3 Single Section Form
// ═══════════════════════════════════════════════════════════════

const singleSectionSchema = z.object({
  title: z.string().min(1, 'Required'),
  description: z.string().min(10, 'At least 10 characters'),
  priority: z.string().min(1, 'Required'),
  isActive: z.boolean(),
});

type SingleSectionData = z.infer<typeof singleSectionSchema>;

const singleSectionFields: FormField<SingleSectionData>[] = [
  { name: 'title', label: 'Title', component: 'input', cy_id: 'title' },
  { name: 'description', label: 'Description', component: 'textarea', rows: 3, cy_id: 'desc' },
  { name: 'priority', label: 'Priority', component: 'select', options: [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
  ], cy_id: 'priority' },
  { name: 'isActive', label: 'Active', component: 'switch', cy_id: 'active' },
];

const singleSectionLayout: SectionConfig<SingleSectionData>[] = [
  {
    id: 'main',
    type: 'standard',
    title: 'Task Details',
    fields: ['title', 'description', 'priority', 'isActive'],
    layout: { classNames: 'grid grid-cols-2' },
  },
];

export const SingleSectionForm = () => {
  const form = useForm<SingleSectionData>({
    resolver: zodResolver(singleSectionSchema),
    defaultValues: { title: '', description: '', priority: '', isActive: false },
  });

  const onSubmit = (data: SingleSectionData) => {
    console.log('Form submitted:', data);
    alert('Task saved!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">1.3 Single Section Form</h2>
      <p className="text-gray-600">One section with 4 fields (input, textarea, select, switch)</p>
      
      <div className="bg-gray-50 p-6 rounded-lg">
        <FormBuilder
          form={form}
          fields={singleSectionFields}
          sections={singleSectionLayout}
          onSubmit={onSubmit}
          submitButtonText="Save Task"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 1.4 Multi Section Form
// ═══════════════════════════════════════════════════════════════

const multiSectionSchema = z.object({
  // Personal
  fullName: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().optional(),
  // Address
  street: z.string().min(1, 'Required'),
  city: z.string().min(1, 'Required'),
  zipCode: z.string().min(1, 'Required'),
  // Preferences
  newsletter: z.boolean(),
  theme: z.string(),
});

type MultiSectionData = z.infer<typeof multiSectionSchema>;

const multiSectionFields: FormField<MultiSectionData>[] = [
  { name: 'fullName', label: 'Full Name', component: 'input', cy_id: 'name' },
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', cy_id: 'email' },
  { name: 'phone', label: 'Phone', component: 'input', inputType: 'tel', cy_id: 'phone' },
  { name: 'street', label: 'Street Address', component: 'input', cy_id: 'street' },
  { name: 'city', label: 'City', component: 'input', cy_id: 'city' },
  { name: 'zipCode', label: 'Zip Code', component: 'input', cy_id: 'zip' },
  { name: 'newsletter', label: 'Subscribe to newsletter', component: 'switch', cy_id: 'newsletter' },
  { name: 'theme', label: 'Theme', component: 'select', options: [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
  ], cy_id: 'theme' },
];

const multiSectionLayout: SectionConfig<MultiSectionData>[] = [
  {
    id: 'personal',
    type: 'standard',
    title: 'Personal Information',
    fields: ['fullName', 'email', 'phone'],
    layout: { classNames: 'grid grid-cols-3' },
  },
  {
    id: 'address',
    type: 'standard',
    title: 'Address',
    fields: ['street', 'city', 'zipCode'],
    layout: { classNames: 'grid grid-cols-3' },
  },
  {
    id: 'preferences',
    type: 'standard',
    title: 'Preferences',
    fields: ['newsletter', 'theme'],
    layout: { classNames: 'grid grid-cols-2' },
  },
];

export const MultiSectionForm = () => {
  const form = useForm<MultiSectionData>({
    resolver: zodResolver(multiSectionSchema),
    defaultValues: {
      fullName: '', email: '', phone: '',
      street: '', city: '', zipCode: '',
      newsletter: false, theme: 'system',
    },
  });

  const onSubmit = (data: MultiSectionData) => {
    console.log('Form submitted:', data);
    alert('Profile saved!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">1.4 Multi Section Form</h2>
      <p className="text-gray-600">3 sections with different fields and grid layouts</p>
      
      <div className="bg-gray-50 p-6 rounded-lg">
        <FormBuilder
          form={form}
          fields={multiSectionFields}
          sections={multiSectionLayout}
          onSubmit={onSubmit}
          submitButtonText="Save Profile"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 1.6 Mixed Field Types Form
// ═══════════════════════════════════════════════════════════════

const mixedFieldsSchema = z.object({
  textInput: z.string().min(1, 'Required'),
  password: z.string().min(8, 'Min 8 characters'),
  textarea: z.string().min(10, 'Min 10 characters'),
  selectField: z.string().min(1, 'Required'),
  checkbox: z.boolean(),
  switchField: z.boolean(),
  datePicker: z.string().min(1, 'Required'),
});

type MixedFieldsData = z.infer<typeof mixedFieldsSchema>;

const mixedFields: FormField<MixedFieldsData>[] = [
  { name: 'textInput', label: 'Text Input', component: 'input', placeholder: 'Enter text...', cy_id: 'text' },
  { name: 'password', label: 'Password Input', component: 'password-input', description: 'Min 8 characters', cy_id: 'pwd' },
  { name: 'textarea', label: 'Textarea', component: 'textarea', rows: 3, placeholder: 'Enter longer text...', cy_id: 'textarea' },
  { name: 'selectField', label: 'Select', component: 'select', options: [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ], cy_id: 'select' },
  { name: 'checkbox', label: 'Checkbox field', component: 'checkbox', cy_id: 'checkbox' },
  { name: 'switchField', label: 'Switch field', component: 'switch', switchLabel: 'Enable feature', cy_id: 'switch' },
  { name: 'datePicker', label: 'Date Picker', component: 'date-picker', cy_id: 'date' },
];

const mixedFieldsSections: SectionConfig<MixedFieldsData>[] = [
  {
    id: 'text-fields',
    type: 'standard',
    title: 'Text Fields',
    fields: ['textInput', 'password', 'textarea'],
    layout: { classNames: 'grid grid-cols-2' },
  },
  {
    id: 'select-fields',
    type: 'standard',
    title: 'Selection Fields',
    fields: ['selectField', 'checkbox', 'switchField'],
    layout: { classNames: 'grid grid-cols-3' },
  },
  {
    id: 'date-fields',
    type: 'standard',
    title: 'Date Fields',
    fields: ['datePicker'],
  },
];

export const MixedFieldTypesForm = () => {
  const form = useForm<MixedFieldsData>({
    resolver: zodResolver(mixedFieldsSchema),
    defaultValues: {
      textInput: '',
      password: '',
      textarea: '',
      selectField: '',
      checkbox: false,
      switchField: false,
      datePicker: '',
    },
  });

  const onSubmit = (data: MixedFieldsData) => {
    console.log('Form submitted:', data);
    alert('Form submitted successfully!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">1.6 Mixed Field Types Form</h2>
      <p className="text-gray-600">All field components: input, password, textarea, select, checkbox, switch, date-picker</p>
      
      <div className="bg-gray-50 p-6 rounded-lg">
        <FormBuilder
          form={form}
          fields={mixedFields}
          sections={mixedFieldsSections}
          onSubmit={onSubmit}
          submitButtonText="Submit All"
        />
      </div>
    </div>
  );
};

const BasicFormExamples = () => {
  return (
    <div className="space-y-10 p-6">
      <BasicFlatForm />
      <FlatFormWithGrid />
      <SingleSectionForm />
      <MultiSectionForm />
      <MixedFieldTypesForm />
    </div>
  );
};

export default BasicFormExamples;