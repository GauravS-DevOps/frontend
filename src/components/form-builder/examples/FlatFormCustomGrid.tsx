// Example 1.2: Flat Form with Custom Grid
// 5 fields rendered flat with gridClassName="grid grid-cols-3"

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder, FormField } from 'src/components/form-builder';

const schema = z.object({
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(1, 'Required'),
  company: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const fields: FormField<FormData>[] = [
  {
    name: 'firstName',
    label: 'First Name',
    component: 'input',
    placeholder: 'John',
    required: true,
  },
  {
    name: 'lastName',
    label: 'Last Name',
    component: 'input',
    placeholder: 'Doe',
    required: true,
  },
  {
    name: 'email',
    label: 'Email',
    component: 'input',
    inputType: 'email',
    placeholder: 'john@example.com',
    required: true,
  },
  {
    name: 'phone',
    label: 'Phone',
    component: 'input',
    inputType: 'tel',
    placeholder: '+1 (555) 123-4567',
    required: true,
  },
  {
    name: 'company',
    label: 'Company',
    component: 'input',
    placeholder: 'Acme Inc.',
  },
];

export const FlatFormCustomGrid = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
    },
  });

  const onSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    alert(`Submitted: ${JSON.stringify(data, null, 2)}`);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Flat Form with Custom Grid</h2>
      <p className="text-gray-600 mb-6 text-sm">
        5 fields rendered in a 3-column grid layout using gridClassName prop.
      </p>
      <FormBuilder
        form={form}
        fields={fields}
        onSubmit={onSubmit}
        gridClassName="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
        submitButtonText="Save Contact"
      />
    </div>
  );
};
