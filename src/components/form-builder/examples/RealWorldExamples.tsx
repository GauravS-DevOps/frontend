/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder, StepFormBuilder, useModalForm } from 'src/components/form-builder';
import type { FormField } from 'src/components/form-builder/types/field.types';
import type { SectionConfig, StepConfig, FieldArraySectionConfig } from 'src/components/form-builder/types/layout.types';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from 'src/components/ui/dialog';
import { Button } from 'src/components/ui/button';
import { Plus, AlertCircle } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// 10.1 User Registration Page
// ═══════════════════════════════════════════════════════════════

const registrationSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  acceptTerms: z.boolean().refine(v => v === true, 'You must accept the terms'),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type RegistrationData = z.infer<typeof registrationSchema>;

const registrationFields: FormField<RegistrationData>[] = [
  { name: 'name', label: 'Full Name', component: 'input', placeholder: 'John Doe', cy_id: 'name' },
  { name: 'email', label: 'Email Address', component: 'input', inputType: 'email', placeholder: 'john@example.com', cy_id: 'email' },
  { name: 'password', label: 'Password', component: 'password-input', description: 'At least 8 characters', cy_id: 'password' },
  { name: 'confirmPassword', label: 'Confirm Password', component: 'password-input', cy_id: 'confirm' },
  { name: 'acceptTerms', label: 'I accept the Terms of Service and Privacy Policy', component: 'checkbox', cy_id: 'terms' },
];

export const UserRegistrationPage = () => {
  const form = useForm<RegistrationData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: { 
      name: '', 
      email: '', 
      password: '', 
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const onSubmit = async (data: RegistrationData) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Registration:', data);
    alert(`Welcome, ${data.name}! Your account has been created.`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">10.1 User Registration Page</h2>
      <p className="text-gray-600">Flat form — name, email, password, confirm, terms checkbox</p>
      
      <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h3 className="text-2xl font-bold text-center mb-6">Create Account</h3>
        <FormBuilder
          form={form}
          fields={registrationFields}
          onSubmit={onSubmit}
          submitButtonText="Create Account"
        />
        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account? <a href="#" className="text-blue-500 hover:underline">Sign in</a>
        </p>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 10.2 Plant Configuration Page
// ═══════════════════════════════════════════════════════════════

const plantConfigSchema = z.object({
  // Plant Details
  plantName: z.string().min(1, 'Required'),
  location: z.string().min(1, 'Required'),
  capacity: z.number().min(1, 'Required'),
  plantType: z.string().min(1, 'Required'),
  // Equipment
  equipment: z.array(z.object({
    name: z.string().min(1, 'Required'),
    type: z.string().min(1, 'Required'),
    count: z.number().min(1, 'Min 1'),
  })),
  // Settings
  alertThreshold: z.number().min(0).max(100),
  enableNotifications: z.boolean(),
  maintenanceSchedule: z.string().min(1, 'Required'),
});

type PlantConfigData = z.infer<typeof plantConfigSchema>;

const plantConfigFields: FormField<PlantConfigData>[] = [
  { name: 'plantName', label: 'Plant Name', component: 'input', cy_id: 'name' },
  { name: 'location', label: 'Location', component: 'input', cy_id: 'location' },
  { name: 'capacity', label: 'Capacity (MW)', component: 'input', inputType: 'number', cy_id: 'capacity' },
  { name: 'plantType', label: 'Plant Type', component: 'select', options: [
    { value: 'solar', label: 'Solar' },
    { value: 'wind', label: 'Wind' },
    { value: 'hydro', label: 'Hydro' },
  ], cy_id: 'type' },
  { name: 'equipment.name' as any, label: 'Equipment Name', component: 'input', cy_id: 'eq-name' },
  { name: 'equipment.type' as any, label: 'Type', component: 'select', options: [
    { value: 'panel', label: 'Solar Panel' },
    { value: 'inverter', label: 'Inverter' },
    { value: 'battery', label: 'Battery' },
    { value: 'transformer', label: 'Transformer' },
  ], cy_id: 'eq-type' },
  { name: 'equipment.count' as any, label: 'Count', component: 'input', inputType: 'number', cy_id: 'eq-count' },
  { name: 'alertThreshold', label: 'Alert Threshold (%)', component: 'input', inputType: 'number', cy_id: 'threshold' },
  { name: 'enableNotifications', label: 'Enable Notifications', component: 'switch', cy_id: 'notifications' },
  { name: 'maintenanceSchedule', label: 'Maintenance Schedule', component: 'select', options: [
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
  ], cy_id: 'schedule' },
];

const plantConfigSections: SectionConfig<PlantConfigData>[] = [
  {
    id: 'details',
    type: 'standard',
    title: 'Plant Details',
    fields: ['plantName', 'location', 'capacity', 'plantType'],
    layout: { classNames: 'grid grid-cols-2' },
  },
  {
    id: 'equipment',
    type: 'field-array',
    title: 'Equipment',
    name: 'equipment',
    fields: ['equipment.name', 'equipment.type', 'equipment.count'],
    layout: { classNames: 'grid grid-cols-3' },
    itemTitlePrefix: 'Equipment',
    addButtonText: 'Add Equipment',
    defaultItem: { name: '', type: '', count: 1 },
    minItems: 1,
  } as FieldArraySectionConfig<PlantConfigData>,
  {
    id: 'settings',
    type: 'standard',
    title: 'Settings',
    fields: ['alertThreshold', 'enableNotifications', 'maintenanceSchedule'],
    layout: { classNames: 'grid grid-cols-3' },
  },
];

export const PlantConfigurationPage = () => {
  const form = useForm<PlantConfigData>({
    resolver: zodResolver(plantConfigSchema),
    defaultValues: {
      plantName: '',
      location: '',
      capacity: 0,
      plantType: '',
      equipment: [],
      alertThreshold: 80,
      enableNotifications: true,
      maintenanceSchedule: 'monthly',
    },
  });

  const onSubmit = (data: PlantConfigData) => {
    console.log('Plant Config:', data);
    alert(`Plant "${data.plantName}" configured with ${data.equipment.length} equipment items!`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">10.2 Plant Configuration Page</h2>
      <p className="text-gray-600">Sectioned form — Plant Details + Equipment (field array) + Settings</p>
      
      <div className="bg-gray-50 p-6 rounded-lg">
        <FormBuilder
          form={form}
          fields={plantConfigFields}
          sections={plantConfigSections}
          onSubmit={onSubmit}
          submitButtonText="Save Configuration"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 10.3 Create Invoice Modal
// ═══════════════════════════════════════════════════════════════

const invoiceItemSchema = z.object({
  description: z.string().min(1, 'Required'),
  quantity: z.number().min(1, 'Min 1'),
  unitPrice: z.number().min(0, 'Must be positive'),
});

const invoiceSchema = z.object({
  customerName: z.string().min(1, 'Required'),
  customerEmail: z.string().email('Invalid email'),
  items: z.array(invoiceItemSchema).min(1, 'Add at least one item'),
  taxRate: z.number().min(0).max(100),
  notes: z.string().optional(),
});

type InvoiceData = z.infer<typeof invoiceSchema>;

const invoiceFields: FormField<InvoiceData>[] = [
  { name: 'customerName', label: 'Customer Name', component: 'input', cy_id: 'cust-name' },
  { name: 'customerEmail', label: 'Customer Email', component: 'input', inputType: 'email', cy_id: 'cust-email' },
  { name: 'items.description' as any, label: 'Description', component: 'input', cy_id: 'item-desc' },
  { name: 'items.quantity' as any, label: 'Qty', component: 'input', inputType: 'number', cy_id: 'item-qty' },
  { name: 'items.unitPrice' as any, label: 'Unit Price', component: 'input', inputType: 'number', cy_id: 'item-price' },
  { name: 'taxRate', label: 'Tax Rate (%)', component: 'input', inputType: 'number', cy_id: 'tax' },
  { name: 'notes', label: 'Notes', component: 'textarea', rows: 2, cy_id: 'notes' },
];

const invoiceSections: SectionConfig<InvoiceData>[] = [
  {
    id: 'customer',
    type: 'standard',
    title: 'Customer',
    fields: ['customerName', 'customerEmail'],
    layout: { classNames: 'grid grid-cols-2' },
  },
  {
    id: 'items',
    type: 'field-array',
    title: 'Line Items',
    name: 'items',
    fields: ['items.description', 'items.quantity', 'items.unitPrice'],
    layout: { classNames: 'grid grid-cols-3' },
    itemTitlePrefix: 'Item',
    addButtonText: 'Add Item',
    defaultItem: { description: '', quantity: 1, unitPrice: 0 },
    minItems: 1,
    itemValidationSchema: invoiceItemSchema,
  } as FieldArraySectionConfig<InvoiceData>,
  {
    id: 'totals',
    type: 'standard',
    title: 'Tax & Notes',
    fields: ['taxRate', 'notes'],
    layout: { classNames: 'grid grid-cols-2' },
  },
];

export const CreateInvoiceModal = () => {
  const [invoices, setInvoices] = useState<InvoiceData[]>([]);

  const modal = useModalForm<InvoiceData>({
    schema: invoiceSchema,
    defaultValues: {
      customerName: '',
      customerEmail: '',
      items: [],
      taxRate: 10,
      notes: '',
    },
    onSubmit: async (data) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      setInvoices(prev => [...prev, data]);
    },
  });

  const calculateTotal = (invoice: InvoiceData) => {
    const subtotal = invoice.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
    const tax = subtotal * (invoice.taxRate / 100);
    return subtotal + tax;
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">10.3 Create Invoice Modal</h2>
      <p className="text-gray-600">Modal form — customer select, line items (field array), tax</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-medium">Invoices ({invoices.length})</h3>
          <Button onClick={() => modal.open()}>
            <Plus className="w-4 h-4 mr-2" /> Create Invoice
          </Button>
        </div>
        
        {invoices.length > 0 ? (
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-2 text-left">Customer</th>
                <th className="px-4 py-2 text-left">Items</th>
                <th className="px-4 py-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv, i) => (
                <tr key={i} className="border-t">
                  <td className="px-4 py-2">{inv.customerName}</td>
                  <td className="px-4 py-2">{inv.items.length} items</td>
                  <td className="px-4 py-2 text-right font-medium">${calculateTotal(inv).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500 text-center py-8">No invoices yet</p>
        )}
      </div>

      <Dialog open={modal.isOpen} onOpenChange={(open) => !open && modal.close()}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create Invoice</DialogTitle>
          </DialogHeader>
          
          <FormBuilder
            form={modal.form}
            fields={invoiceFields}
            sections={invoiceSections}
            onSubmit={modal.handleSubmit}
            isChildForm
            hideSubmitButton
          />
          
          <DialogFooter>
            <Button variant="outline" onClick={modal.close}>Cancel</Button>
            <Button onClick={modal.handleSubmit} disabled={modal.isSubmitting}>
              {modal.isSubmitting ? 'Creating...' : 'Create Invoice'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 10.4 Employee Onboarding Wizard
// ═══════════════════════════════════════════════════════════════

const onboardingWizardSchema = z.object({
  // Step 1 - Personal
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Invalid phone'),
  // Step 2 - Job
  department: z.string().min(1, 'Required'),
  position: z.string().min(1, 'Required'),
  startDate: z.string().min(1, 'Required'),
  manager: z.string().min(1, 'Required'),
  // Step 3 - Documents
  idNumber: z.string().min(1, 'Required'),
  taxId: z.string().min(1, 'Required'),
  // Step 4 - Review (no validation needed)
});

type OnboardingWizardData = z.infer<typeof onboardingWizardSchema>;

const onboardingWizardFields: FormField<OnboardingWizardData>[] = [
  { name: 'firstName', label: 'First Name', component: 'input', cy_id: 'fname' },
  { name: 'lastName', label: 'Last Name', component: 'input', cy_id: 'lname' },
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', cy_id: 'email' },
  { name: 'phone', label: 'Phone', component: 'input', inputType: 'tel', cy_id: 'phone' },
  { name: 'department', label: 'Department', component: 'select', options: [
    { value: 'engineering', label: 'Engineering' },
    { value: 'sales', label: 'Sales' },
    { value: 'hr', label: 'Human Resources' },
    { value: 'finance', label: 'Finance' },
  ], cy_id: 'dept' },
  { name: 'position', label: 'Position', component: 'input', cy_id: 'position' },
  { name: 'startDate', label: 'Start Date', component: 'date-picker', cy_id: 'start' },
  { name: 'manager', label: 'Reporting Manager', component: 'input', cy_id: 'manager' },
  { name: 'idNumber', label: 'ID Number', component: 'input', cy_id: 'id' },
  { name: 'taxId', label: 'Tax ID', component: 'input', cy_id: 'tax' },
];

const onboardingWizardSteps: StepConfig<OnboardingWizardData>[] = [
  {
    id: 'personal',
    title: 'Personal Info',
    description: 'Enter your personal details',
    fields: ['firstName', 'lastName', 'email', 'phone'],
    layout: { classNames: 'grid grid-cols-2' },
    validationFields: ['firstName', 'lastName', 'email', 'phone'],
  },
  {
    id: 'job',
    title: 'Job Details',
    description: 'Your role and reporting structure',
    fields: ['department', 'position', 'startDate', 'manager'],
    layout: { classNames: 'grid grid-cols-2' },
    validationFields: ['department', 'position', 'startDate', 'manager'],
  },
  {
    id: 'documents',
    title: 'Documents',
    description: 'Legal identification',
    fields: ['idNumber', 'taxId'],
    layout: { classNames: 'grid grid-cols-2' },
    validationFields: ['idNumber', 'taxId'],
  },
  {
    id: 'review',
    title: 'Review',
    description: 'Review your information',
    fields: [], // No fields, just review
  },
];

export const EmployeeOnboardingWizard = () => {
  const form = useForm<OnboardingWizardData>({
    resolver: zodResolver(onboardingWizardSchema),
    defaultValues: {
      firstName: '', lastName: '', email: '', phone: '',
      department: '', position: '', startDate: '', manager: '',
      idNumber: '', taxId: '',
    },
  });

  const watchedValues = form.watch();

  const onSubmit = (data: OnboardingWizardData) => {
    console.log('Onboarding:', data);
    alert(`Welcome aboard, ${data.firstName} ${data.lastName}!`);
  };

  // Note: The Review step in a real app could use a custom render prop
  // to display a summary of all the entered data before final submission

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">10.4 Employee Onboarding Wizard</h2>
      <p className="text-gray-600">4-step form — Personal → Job → Documents → Review</p>
      
      <div className="bg-white p-6 rounded-lg shadow max-w-2xl mx-auto">
        <StepFormBuilder
          form={form}
          fields={onboardingWizardFields}
          steps={onboardingWizardSteps}
          onSubmit={onSubmit}
          submitButtonText="Complete Onboarding"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 10.5 Settings Page with Multiple Forms
// ═══════════════════════════════════════════════════════════════

const profileSettingsSchema = z.object({
  displayName: z.string().min(2, 'Required'),
  bio: z.string().max(160),
  avatar: z.string().optional(),
});

const notifSettingsSchema = z.object({
  emailDigest: z.boolean(),
  pushNotifications: z.boolean(),
  marketingEmails: z.boolean(),
});

const privacySettingsSchema = z.object({
  profileVisibility: z.string(),
  showEmail: z.boolean(),
  allowIndexing: z.boolean(),
});

type ProfileSettings = z.infer<typeof profileSettingsSchema>;
type NotifSettings = z.infer<typeof notifSettingsSchema>;
type PrivacySettings = z.infer<typeof privacySettingsSchema>;

const profileSettingsFields: FormField<ProfileSettings>[] = [
  { name: 'displayName', label: 'Display Name', component: 'input', cy_id: 'name' },
  { name: 'bio', label: 'Bio', component: 'textarea', rows: 3, maxLength: 160, cy_id: 'bio' },
];

const notifSettingsFields: FormField<NotifSettings>[] = [
  { name: 'emailDigest', label: 'Weekly Email Digest', component: 'switch', cy_id: 'digest' },
  { name: 'pushNotifications', label: 'Push Notifications', component: 'switch', cy_id: 'push' },
  { name: 'marketingEmails', label: 'Marketing Emails', component: 'switch', cy_id: 'marketing' },
];

const privacySettingsFields: FormField<PrivacySettings>[] = [
  { name: 'profileVisibility', label: 'Profile Visibility', component: 'select', options: [
    { value: 'public', label: 'Public' },
    { value: 'private', label: 'Private' },
    { value: 'friends', label: 'Friends Only' },
  ], cy_id: 'visibility' },
  { name: 'showEmail', label: 'Show Email on Profile', component: 'switch', cy_id: 'show-email' },
  { name: 'allowIndexing', label: 'Allow Search Engine Indexing', component: 'switch', cy_id: 'indexing' },
];

export const SettingsPageMultipleForms = () => {
  const profileForm = useForm<ProfileSettings>({
    resolver: zodResolver(profileSettingsSchema),
    defaultValues: { displayName: 'John Doe', bio: 'Software developer', avatar: '' },
  });

  const notifForm = useForm<NotifSettings>({
    resolver: zodResolver(notifSettingsSchema),
    defaultValues: { emailDigest: true, pushNotifications: false, marketingEmails: false },
  });

  const privacyForm = useForm<PrivacySettings>({
    resolver: zodResolver(privacySettingsSchema),
    defaultValues: { profileVisibility: 'public', showEmail: false, allowIndexing: true },
  });

  const handleProfileSave = async (data: ProfileSettings) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Profile:', data);
    alert('Profile settings saved!');
  };

  const handleNotifSave = async (data: NotifSettings) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Notifications:', data);
    alert('Notification settings saved!');
  };

  const handlePrivacySave = async (data: PrivacySettings) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    console.log('Privacy:', data);
    alert('Privacy settings saved!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">10.5 Settings Page with Multiple Forms</h2>
      <p className="text-gray-600">3 independent forms — Profile, Notifications, Privacy — each with its own Save</p>
      
      <div className="space-y-6">
        {/* Profile Form */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Profile Settings</h3>
          <FormBuilder
            form={profileForm}
            fields={profileSettingsFields}
            onSubmit={handleProfileSave}
            submitButtonText="Save Profile"
          />
        </div>

        {/* Notifications Form */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
          <FormBuilder
            form={notifForm}
            fields={notifSettingsFields}
            onSubmit={handleNotifSave}
            submitButtonText="Save Notifications"
          />
        </div>

        {/* Privacy Form */}
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Privacy Settings</h3>
          <FormBuilder
            form={privacyForm}
            fields={privacySettingsFields}
            onSubmit={handlePrivacySave}
            submitButtonText="Save Privacy"
          />
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 10.6 Hook-Separated Pattern
// ═══════════════════════════════════════════════════════════════

// Hook: All logic
const projectSchema = z.object({
  name: z.string().min(1, 'Project name is required'),
  description: z.string().optional(),
  priority: z.string().min(1, 'Priority is required'),
  deadline: z.string().optional(),
});

type ProjectData = z.infer<typeof projectSchema>;

const projectFields: FormField<ProjectData>[] = [
  { name: 'name', label: 'Project Name', component: 'input', placeholder: 'My Project', cy_id: 'name' },
  { name: 'description', label: 'Description', component: 'textarea', rows: 2, cy_id: 'desc' },
  { name: 'priority', label: 'Priority', component: 'select', options: [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
  ], cy_id: 'priority' },
  { name: 'deadline', label: 'Deadline', component: 'date-picker', cy_id: 'deadline' },
];

// Custom hook that owns all logic
function useCreateProject(onProjectCreated: (project: ProjectData) => void) {
  const modal = useModalForm<ProjectData>({
    schema: projectSchema,
    defaultValues: { name: '', description: '', priority: '', deadline: '' },
    onSubmit: async (data) => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Simulate validation error for duplicate name
      if (data.name.toLowerCase() === 'test') {
        throw { fieldErrors: { name: 'A project named "test" already exists' } };
      }
      
      onProjectCreated(data);
    },
  });

  return {
    ...modal,
    fields: projectFields,
  };
}

// Component: Just UI
export const HookSeparatedPattern = () => {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  
  const createProject = useCreateProject((project) => {
    setProjects(prev => [...prev, project]);
  });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">10.6 Hook-Separated Pattern</h2>
      <p className="text-gray-600">Custom hook (useCreateProject) owns all logic, component is pure UI</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-medium">Projects ({projects.length})</h3>
          <Button onClick={() => createProject.open()}>
            <Plus className="w-4 h-4 mr-2" /> New Project
          </Button>
        </div>
        
        {projects.length > 0 ? (
          <div className="space-y-2">
            {projects.map((p, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-gray-500">{p.description || 'No description'}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded ${
                  p.priority === 'high' ? 'bg-red-100 text-red-700' :
                  p.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-green-100 text-green-700'
                }`}>
                  {p.priority}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No projects yet. Create one!</p>
        )}
      </div>

      <Dialog open={createProject.isOpen} onOpenChange={(open) => !open && createProject.close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Project</DialogTitle>
          </DialogHeader>
          
          {createProject.serverError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex items-start gap-3">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <p>{createProject.serverError}</p>
            </div>
          )}
          
          <FormBuilder
            form={createProject.form}
            fields={createProject.fields}
            onSubmit={createProject.handleSubmit}
            isChildForm
            hideSubmitButton
          />
          
          <DialogFooter>
            <Button variant="outline" onClick={createProject.close} disabled={createProject.isSubmitting}>
              Cancel
            </Button>
            <Button onClick={createProject.handleSubmit} disabled={createProject.isSubmitting}>
              {createProject.isSubmitting ? 'Creating...' : 'Create Project'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
