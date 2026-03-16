import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder } from 'src/components/form-builder';
import type { FormField } from 'src/components/form-builder/types/field.types';
import { Button } from 'src/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';

// ═══════════════════════════════════════════════════════════════
// 3.1 Child Form Basic
// ═══════════════════════════════════════════════════════════════

const schema1 = z.object({
  name: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
});

type Form1Data = z.infer<typeof schema1>;

const fields1: FormField<Form1Data>[] = [
  { name: 'name', label: 'Name', component: 'input', cy_id: 'name' },
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', cy_id: 'email' },
];

export const ChildFormBasic = () => {
  const form = useForm<Form1Data>({
    resolver: zodResolver(schema1),
    defaultValues: { name: '', email: '' },
  });

  const onSubmit = (data: Form1Data) => {
    console.log('Submitted:', data);
    alert('Child form submitted!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">3.1 Child Form Basic</h2>
      <p className="text-gray-600">isChildForm=true — form renders without form tag, parent handles submission</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="mb-4 p-3 bg-blue-50 rounded text-sm text-blue-700">
          This form has no &lt;form&gt; wrapper. The parent div handles submit.
        </div>
        
        <FormBuilder
          form={form}
          fields={fields1}
          onSubmit={onSubmit}
          isChildForm={true}
          hideSubmitButton={true}
        />
        
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => form.reset()}>Reset</Button>
          <Button onClick={form.handleSubmit(onSubmit)}>
            Submit from Parent
          </Button>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 3.2 Two Forms on Same Page
// ═══════════════════════════════════════════════════════════════

const schemaA = z.object({
  companyName: z.string().min(1, 'Required'),
  industry: z.string().min(1, 'Required'),
});

const schemaB = z.object({
  contactName: z.string().min(1, 'Required'),
  contactEmail: z.string().email('Invalid email'),
  contactPhone: z.string().optional(),
});

type FormAData = z.infer<typeof schemaA>;
type FormBData = z.infer<typeof schemaB>;

const fieldsA: FormField<FormAData>[] = [
  { name: 'companyName', label: 'Company Name', component: 'input', cy_id: 'company' },
  { name: 'industry', label: 'Industry', component: 'select', options: [
    { value: 'tech', label: 'Technology' },
    { value: 'finance', label: 'Finance' },
    { value: 'healthcare', label: 'Healthcare' },
  ], cy_id: 'industry' },
];

const fieldsB: FormField<FormBData>[] = [
  { name: 'contactName', label: 'Contact Name', component: 'input', cy_id: 'cname' },
  { name: 'contactEmail', label: 'Email', component: 'input', inputType: 'email', cy_id: 'cemail' },
  { name: 'contactPhone', label: 'Phone', component: 'input', inputType: 'tel', cy_id: 'cphone' },
];

export const TwoFormsOnSamePage = () => {
  const formA = useForm<FormAData>({
    resolver: zodResolver(schemaA),
    defaultValues: { companyName: '', industry: '' },
  });

  const formB = useForm<FormBData>({
    resolver: zodResolver(schemaB),
    defaultValues: { contactName: '', contactEmail: '', contactPhone: '' },
  });

  const onSubmitA = (data: FormAData) => {
    console.log('Company Form:', data);
    alert('Company info saved!');
  };

  const onSubmitB = (data: FormBData) => {
    console.log('Contact Form:', data);
    alert('Contact info saved!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">3.2 Two Forms on Same Page</h2>
      <p className="text-gray-600">Two separate FormBuilder instances, each with its own useForm and submit</p>
      
      <div className="grid grid-cols-2 gap-6">
        {/* Form A */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold text-lg mb-4 text-blue-600">Company Information</h3>
          <FormBuilder
            form={formA}
            fields={fieldsA}
            onSubmit={onSubmitA}
            submitButtonText="Save Company"
          />
        </div>
        
        {/* Form B */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold text-lg mb-4 text-green-600">Contact Information</h3>
          <FormBuilder
            form={formB}
            fields={fieldsB}
            onSubmit={onSubmitB}
            submitButtonText="Save Contact"
          />
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 3.3 Form Inside Tabs
// ═══════════════════════════════════════════════════════════════

const schemaProfile = z.object({
  displayName: z.string().min(1, 'Required'),
  bio: z.string().max(200, 'Max 200 chars'),
  website: z.string().url().optional().or(z.literal('')),
});

const schemaPreferences = z.object({
  theme: z.string(),
  language: z.string(),
  notifications: z.boolean(),
});

const schemaSecurity = z.object({
  currentPassword: z.string().min(1, 'Required'),
  newPassword: z.string().min(8, 'Min 8 characters'),
  confirmPassword: z.string().min(1, 'Required'),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type ProfileData = z.infer<typeof schemaProfile>;
type PreferencesData = z.infer<typeof schemaPreferences>;
type SecurityData = z.infer<typeof schemaSecurity>;

const profileFields: FormField<ProfileData>[] = [
  { name: 'displayName', label: 'Display Name', component: 'input', cy_id: 'displayname' },
  { name: 'bio', label: 'Bio', component: 'textarea', rows: 3, cy_id: 'bio' },
  { name: 'website', label: 'Website', component: 'input', inputType: 'url', placeholder: 'https://...', cy_id: 'website' },
];

const preferencesFields: FormField<PreferencesData>[] = [
  { name: 'theme', label: 'Theme', component: 'select', options: [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'system', label: 'System' },
  ], cy_id: 'theme' },
  { name: 'language', label: 'Language', component: 'select', options: [
    { value: 'en', label: 'English' },
    { value: 'es', label: 'Spanish' },
    { value: 'fr', label: 'French' },
  ], cy_id: 'lang' },
  { name: 'notifications', label: 'Enable email notifications', component: 'switch', cy_id: 'notif' },
];

const securityFields: FormField<SecurityData>[] = [
  { name: 'currentPassword', label: 'Current Password', component: 'password-input', cy_id: 'curr-pwd' },
  { name: 'newPassword', label: 'New Password', component: 'password-input', cy_id: 'new-pwd' },
  { name: 'confirmPassword', label: 'Confirm Password', component: 'password-input', cy_id: 'conf-pwd' },
];

const tabs = ['Profile', 'Preferences', 'Security'] as const;

export const FormInsideTabs = () => {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>('Profile');

  const profileForm = useForm<ProfileData>({
    resolver: zodResolver(schemaProfile),
    defaultValues: { displayName: '', bio: '', website: '' },
  });

  const preferencesForm = useForm<PreferencesData>({
    resolver: zodResolver(schemaPreferences),
    defaultValues: { theme: 'system', language: 'en', notifications: true },
  });

  const securityForm = useForm<SecurityData>({
    resolver: zodResolver(schemaSecurity),
    defaultValues: { currentPassword: '', newPassword: '', confirmPassword: '' },
  });

  const handleSaveAll = async () => {
    let isValid = true;

    // Validate active tab form
    if (activeTab === 'Profile') {
      isValid = await profileForm.trigger();
      if (isValid) {
        console.log('Profile:', profileForm.getValues());
      }
    } else if (activeTab === 'Preferences') {
      isValid = await preferencesForm.trigger();
      if (isValid) {
        console.log('Preferences:', preferencesForm.getValues());
      }
    } else if (activeTab === 'Security') {
      isValid = await securityForm.trigger();
      if (isValid) {
        console.log('Security:', securityForm.getValues());
      }
    }

    if (isValid) {
      alert(`${activeTab} settings saved!`);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">3.3 Form Inside Tabs</h2>
      <p className="text-gray-600">3 tabs, each with a different FormBuilder, one shared Save button</p>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {/* Tab Headers */}
        <div className="flex border-b">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === tab
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        
        {/* Tab Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'Profile' && (
                <FormBuilder
                  form={profileForm}
                  fields={profileFields}
                  onSubmit={() => {}}
                  isChildForm={true}
                  hideSubmitButton={true}
                />
              )}
              {activeTab === 'Preferences' && (
                <FormBuilder
                  form={preferencesForm}
                  fields={preferencesFields}
                  onSubmit={() => {}}
                  isChildForm={true}
                  hideSubmitButton={true}
                />
              )}
              {activeTab === 'Security' && (
                <FormBuilder
                  form={securityForm}
                  fields={securityFields}
                  onSubmit={() => {}}
                  isChildForm={true}
                  hideSubmitButton={true}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        
        {/* Shared Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end border-t">
          <Button onClick={handleSaveAll}>
            Save {activeTab} Settings
          </Button>
        </div>
      </div>
    </div>
  );
};
