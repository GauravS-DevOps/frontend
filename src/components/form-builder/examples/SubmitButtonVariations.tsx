import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder } from 'src/components/form-builder';
import type { FormField } from 'src/components/form-builder/types/field.types';
import { Button } from 'src/components/ui/button';
import { Save, X, Send } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// 2.1 Default Submit Button with Custom Text
// ═══════════════════════════════════════════════════════════════

const schema1 = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
});

type Form1Data = z.infer<typeof schema1>;

const fields1: FormField<Form1Data>[] = [
  { name: 'title', label: 'Title', component: 'input', placeholder: 'Enter title', cy_id: 'title' },
  { name: 'description', label: 'Description', component: 'textarea', placeholder: 'Enter description', cy_id: 'desc' },
];

export const DefaultSubmitButton = () => {
  const form = useForm<Form1Data>({
    resolver: zodResolver(schema1),
    defaultValues: { title: '', description: '' },
  });

  const onSubmit = (data: Form1Data) => {
    console.log('Submitted:', data);
    alert('Record saved!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">2.1 Default Submit Button</h2>
      <p className="text-gray-600">Form with default submit button and custom submitButtonText</p>
      <div className="bg-white p-6 rounded-lg shadow">
        <FormBuilder
          form={form}
          fields={fields1}
          onSubmit={onSubmit}
          submitButtonText="Save Record"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 2.2 Hidden Submit Button
// ═══════════════════════════════════════════════════════════════

const schema2 = z.object({
  email: z.string().email('Invalid email'),
  message: z.string().min(5, 'Message too short'),
});

type Form2Data = z.infer<typeof schema2>;

const fields2: FormField<Form2Data>[] = [
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', placeholder: 'your@email.com', cy_id: 'email' },
  { name: 'message', label: 'Message', component: 'textarea', placeholder: 'Your message...', cy_id: 'message' },
];

export const HiddenSubmitButton = () => {
  const form = useForm<Form2Data>({
    resolver: zodResolver(schema2),
    defaultValues: { email: '', message: '' },
  });

  const onSubmit = (data: Form2Data) => {
    console.log('Submitted:', data);
    alert('Form submitted from external button!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">2.2 Hidden Submit Button</h2>
      <p className="text-gray-600">Form with hideSubmitButton=true, submit triggered from external button</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <FormBuilder
          form={form}
          fields={fields2}
          onSubmit={onSubmit}
          hideSubmitButton={true}
        />
        
        <div className="mt-6 pt-4 border-t flex gap-3">
          <Button variant="outline" onClick={() => form.reset()}>
            <X className="w-4 h-4 mr-2" /> Clear
          </Button>
          <Button onClick={form.handleSubmit(onSubmit)}>
            <Send className="w-4 h-4 mr-2" /> Send Message (External Button)
          </Button>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 2.3 Custom Submit Button
// ═══════════════════════════════════════════════════════════════

const schema3 = z.object({
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  phone: z.string().optional(),
});

type Form3Data = z.infer<typeof schema3>;

const fields3: FormField<Form3Data>[] = [
  { name: 'firstName', label: 'First Name', component: 'input', cy_id: 'fname' },
  { name: 'lastName', label: 'Last Name', component: 'input', cy_id: 'lname' },
  { name: 'phone', label: 'Phone', component: 'input', inputType: 'tel', cy_id: 'phone' },
];

export const CustomSubmitButton = () => {
  const form = useForm<Form3Data>({
    resolver: zodResolver(schema3),
    defaultValues: { firstName: '', lastName: '', phone: '' },
  });

  const onSubmit = (data: Form3Data) => {
    console.log('Submitted:', data);
    alert('Contact saved!');
  };

  const customButtons = (
    <div className="flex justify-between items-center pt-4">
      <Button variant="ghost" onClick={() => form.reset()}>
        Reset Form
      </Button>
      <div className="flex gap-3">
        <Button variant="outline" onClick={() => console.log('Cancelled')}>
          <X className="w-4 h-4 mr-2" /> Cancel
        </Button>
        <Button 
          type="submit"
          className="bg-green-600 hover:bg-green-700"
        >
          <Save className="w-4 h-4 mr-2" /> Save Contact
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">2.3 Custom Submit Button</h2>
      <p className="text-gray-600">Form with custom Cancel + Save buttons side by side</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <FormBuilder
          form={form}
          fields={fields3}
          onSubmit={onSubmit}
          submitButton={customButtons}
          gridClassName="grid grid-cols-3"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 2.4 Parent Component Submit
// ═══════════════════════════════════════════════════════════════

const schema4 = z.object({
  projectName: z.string().min(1, 'Required'),
  budget: z.number().min(0, 'Must be positive'),
  startDate: z.string().min(1, 'Required'),
});

type Form4Data = z.infer<typeof schema4>;

const fields4: FormField<Form4Data>[] = [
  { name: 'projectName', label: 'Project Name', component: 'input', cy_id: 'project' },
  { name: 'budget', label: 'Budget ($)', component: 'input', inputType: 'number', cy_id: 'budget' },
  { name: 'startDate', label: 'Start Date', component: 'date-picker', cy_id: 'date' },
];

export const ParentComponentSubmit = () => {
  const form = useForm<Form4Data>({
    resolver: zodResolver(schema4),
    defaultValues: { projectName: '', budget: 0, startDate: '' },
  });

  const onSubmit = (data: Form4Data) => {
    console.log('Submitted:', data);
    alert('Project created!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">2.4 Parent Component Submit</h2>
      <p className="text-gray-600">Parent has a header with Save button. Form is child form.</p>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Header with Save Button */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex justify-between items-center">
          <h3 className="text-white font-semibold text-lg">Create New Project</h3>
          <Button 
            onClick={form.handleSubmit(onSubmit)}
            className="bg-white text-blue-600 hover:bg-blue-50"
            disabled={form.formState.isSubmitting}
          >
            <Save className="w-4 h-4 mr-2" />
            {form.formState.isSubmitting ? 'Saving...' : 'Save Project'}
          </Button>
        </div>
        
        {/* Form Content */}
        <div className="p-6">
          <FormBuilder
            form={form}
            fields={fields4}
            onSubmit={onSubmit}
            isChildForm={true}
            hideSubmitButton={true}
            gridClassName="grid grid-cols-3"
          />
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 2.5 Submit Button in Toolbar
// ═══════════════════════════════════════════════════════════════

const schema5 = z.object({
  documentTitle: z.string().min(1, 'Required'),
  content: z.string().min(10, 'Content too short'),
  category: z.string().min(1, 'Required'),
  isPublished: z.boolean(),
});

type Form5Data = z.infer<typeof schema5>;

const fields5: FormField<Form5Data>[] = [
  { name: 'documentTitle', label: 'Document Title', component: 'input', cy_id: 'title' },
  { name: 'category', label: 'Category', component: 'select', options: [
    { value: 'draft', label: 'Draft' },
    { value: 'review', label: 'In Review' },
    { value: 'published', label: 'Published' },
  ], cy_id: 'category' },
  { name: 'content', label: 'Content', component: 'textarea', rows: 6, cy_id: 'content' },
  { name: 'isPublished', label: 'Publish immediately', component: 'switch', cy_id: 'publish' },
];

export const SubmitButtonInToolbar = () => {
  const form = useForm<Form5Data>({
    resolver: zodResolver(schema5),
    defaultValues: { documentTitle: '', content: '', category: '', isPublished: false },
  });

  const onSubmit = (data: Form5Data) => {
    console.log('Submitted:', data);
    alert('Document saved!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">2.5 Submit Button in Toolbar</h2>
      <p className="text-gray-600">Form with submit button in a sticky top toolbar</p>
      
      <div className="border rounded-lg overflow-hidden">
        {/* Sticky Toolbar */}
        <div className="sticky top-0 z-10 bg-gray-50 border-b px-6 py-3 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="font-medium">Document Editor</span>
            {form.formState.isDirty && (
              <span className="text-sm text-amber-600 bg-amber-50 px-2 py-1 rounded">
                Unsaved changes
              </span>
            )}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" onClick={() => form.reset()}>
              Discard Changes
            </Button>
            <Button 
              size="sm"
              onClick={form.handleSubmit(onSubmit)}
              disabled={form.formState.isSubmitting}
            >
              <Save className="w-4 h-4 mr-2" />
              {form.formState.isSubmitting ? 'Saving...' : 'Save Document'}
            </Button>
          </div>
        </div>
        
        {/* Form Content */}
        <div className="bg-white p-6">
          <FormBuilder
            form={form}
            fields={fields5}
            onSubmit={onSubmit}
            isChildForm={true}
            hideSubmitButton={true}
          />
        </div>
      </div>
    </div>
  );
};
