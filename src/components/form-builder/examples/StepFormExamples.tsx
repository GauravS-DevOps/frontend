/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { StepFormBuilder } from 'src/components/form-builder';
import type { FormField } from 'src/components/form-builder/types/field.types';
import type { StepConfig, FieldArraySectionConfig } from 'src/components/form-builder/types/layout.types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from 'src/components/ui/dialog';
import { Button } from 'src/components/ui/button';
import { Check, User, Briefcase, FileText } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// 6.1 Basic 3-Step Form
// ═══════════════════════════════════════════════════════════════

const basicStepSchema = z.object({
  // Step 1
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  // Step 2
  company: z.string().min(1, 'Required'),
  jobTitle: z.string().min(1, 'Required'),
  // Step 3
  bio: z.string().min(10, 'At least 10 characters'),
  website: z.string().url().optional().or(z.literal('')),
});

type BasicStepData = z.infer<typeof basicStepSchema>;

const basicStepFields: FormField<BasicStepData>[] = [
  { name: 'firstName', label: 'First Name', component: 'input', cy_id: 'fname' },
  { name: 'lastName', label: 'Last Name', component: 'input', cy_id: 'lname' },
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', cy_id: 'email' },
  { name: 'company', label: 'Company', component: 'input', cy_id: 'company' },
  { name: 'jobTitle', label: 'Job Title', component: 'input', cy_id: 'job' },
  { name: 'bio', label: 'Bio', component: 'textarea', rows: 3, cy_id: 'bio' },
  { name: 'website', label: 'Website', component: 'input', inputType: 'url', placeholder: 'https://...', cy_id: 'website' },
];

const basicSteps: StepConfig<BasicStepData>[] = [
  {
    id: 'personal',
    title: 'Personal Info',
    description: 'Enter your personal details',
    fields: ['firstName', 'lastName', 'email'],
    layout: { classNames: 'grid grid-cols-2' },
    validationFields: ['firstName', 'lastName', 'email'],
  },
  {
    id: 'work',
    title: 'Work Info',
    description: 'Tell us about your work',
    fields: ['company', 'jobTitle'],
    layout: { classNames: 'grid grid-cols-2' },
    validationFields: ['company', 'jobTitle'],
  },
  {
    id: 'profile',
    title: 'Profile',
    description: 'Complete your profile',
    fields: ['bio', 'website'],
    validationFields: ['bio'],
  },
];

export const BasicStepForm = () => {
  const form = useForm<BasicStepData>({
    resolver: zodResolver(basicStepSchema),
    defaultValues: {
      firstName: '', lastName: '', email: '',
      company: '', jobTitle: '',
      bio: '', website: '',
    },
  });

  const onSubmit = (data: BasicStepData) => {
    console.log('Form Data:', data);
    alert(`Welcome, ${data.firstName} ${data.lastName}!`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">6.1 Basic 3-Step Form</h2>
      <p className="text-gray-600">StepFormBuilder with 3 steps, each with flat fields</p>
      
      <div className="bg-white p-6 rounded-lg shadow max-w-2xl mx-auto">
        <StepFormBuilder
          form={form}
          fields={basicStepFields}
          steps={basicSteps}
          onSubmit={onSubmit}
          submitButtonText="Complete Profile"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 6.2 Steps with Sections
// ═══════════════════════════════════════════════════════════════

const onboardingSchema = z.object({
  // Step 1 - flat
  companyName: z.string().min(1, 'Required'),
  industry: z.string().min(1, 'Required'),
  // Step 2 - sections
  plantName: z.string().min(1, 'Required'),
  location: z.string().min(1, 'Required'),
  capacity: z.number().min(1, 'Required'),
  // Step 3 - field array
  equipment: z.array(z.object({
    name: z.string().min(1, 'Required'),
    type: z.string().min(1, 'Required'),
  })),
});

type OnboardingData = z.infer<typeof onboardingSchema>;

const onboardingFields: FormField<OnboardingData>[] = [
  { name: 'companyName', label: 'Company Name', component: 'input', cy_id: 'company' },
  { name: 'industry', label: 'Industry', component: 'select', options: [
    { value: 'solar', label: 'Solar Energy' },
    { value: 'wind', label: 'Wind Energy' },
    { value: 'hydro', label: 'Hydro Power' },
  ], cy_id: 'industry' },
  { name: 'plantName', label: 'Plant Name', component: 'input', cy_id: 'plant' },
  { name: 'location', label: 'Location', component: 'input', cy_id: 'location' },
  { name: 'capacity', label: 'Capacity (MW)', component: 'input', inputType: 'number', cy_id: 'capacity' },
  { name: 'equipment.name' as any, label: 'Equipment Name', component: 'input', cy_id: 'equip-name' },
  { name: 'equipment.type' as any, label: 'Type', component: 'select', options: [
    { value: 'panel', label: 'Solar Panel' },
    { value: 'inverter', label: 'Inverter' },
    { value: 'battery', label: 'Battery' },
  ], cy_id: 'equip-type' },
];

const onboardingSteps: StepConfig<OnboardingData>[] = [
  {
    id: 'company',
    title: 'Company',
    description: 'Tell us about your company',
    fields: ['companyName', 'industry'],
    layout: { classNames: 'grid grid-cols-2' },
    validationFields: ['companyName', 'industry'],
  },
  {
    id: 'plant',
    title: 'Plant Setup',
    description: 'Configure your plant',
    sections: [
      {
        id: 'plant-info',
        type: 'standard',
        title: 'Plant Information',
        fields: ['plantName', 'location'],
        layout: { classNames: 'grid grid-cols-2' },
      },
      {
        id: 'plant-config',
        type: 'standard',
        title: 'Configuration',
        fields: ['capacity'],
      },
    ],
    validationFields: ['plantName', 'location', 'capacity'],
  },
  {
    id: 'equipment',
    title: 'Equipment',
    description: 'Add your equipment',
    sections: [
      {
        id: 'equipment',
        type: 'field-array',
        title: 'Equipment List',
        name: 'equipment',
        fields: ['equipment.name', 'equipment.type'],
        layout: { classNames: 'grid grid-cols-2' },
        itemTitlePrefix: 'Equipment',
        addButtonText: 'Add Equipment',
        defaultItem: { name: '', type: '' },
        minItems: 1,
      } as FieldArraySectionConfig<OnboardingData>,
    ],
    validationFields: ['equipment'],
  },
];

export const StepsWithSections = () => {
  const form = useForm<OnboardingData>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      companyName: '', industry: '',
      plantName: '', location: '', capacity: 0,
      equipment: [],
    },
  });

  const onSubmit = (data: OnboardingData) => {
    console.log('Onboarding Data:', data);
    alert(`Plant "${data.plantName}" setup complete with ${data.equipment.length} equipment items!`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">6.2 Steps with Sections</h2>
      <p className="text-gray-600">Step 1 has flat fields, Step 2 has sections, Step 3 has field array</p>
      
      <div className="bg-white p-6 rounded-lg shadow max-w-2xl mx-auto">
        <StepFormBuilder
          form={form}
          fields={onboardingFields}
          steps={onboardingSteps}
          onSubmit={onSubmit}
          submitButtonText="Complete Setup"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 6.4 Custom Step Indicator
// ═══════════════════════════════════════════════════════════════

const customIndicatorSchema = z.object({
  step1: z.string().min(1, 'Required'),
  step2: z.string().min(1, 'Required'),
  step3: z.string().min(1, 'Required'),
});

type CustomIndicatorData = z.infer<typeof customIndicatorSchema>;

const customIndicatorFields: FormField<CustomIndicatorData>[] = [
  { name: 'step1', label: 'Step 1 Field', component: 'input', cy_id: 'step1' },
  { name: 'step2', label: 'Step 2 Field', component: 'input', cy_id: 'step2' },
  { name: 'step3', label: 'Step 3 Field', component: 'input', cy_id: 'step3' },
];

const customIndicatorSteps: StepConfig<CustomIndicatorData>[] = [
  { id: 'account', title: 'Account', icon: <User size={18} />, fields: ['step1'], validationFields: ['step1'] },
  { id: 'work', title: 'Work', icon: <Briefcase size={18} />, fields: ['step2'], validationFields: ['step2'] },
  { id: 'finish', title: 'Finish', icon: <FileText size={18} />, fields: ['step3'], validationFields: ['step3'] },
];

export const CustomStepIndicator = () => {
  const form = useForm<CustomIndicatorData>({
    resolver: zodResolver(customIndicatorSchema),
    defaultValues: { step1: '', step2: '', step3: '' },
  });

  const onSubmit = (data: CustomIndicatorData) => {
    console.log('Data:', data);
    alert('Complete!');
  };

  // Custom sidebar-style step indicator
  const renderCustomIndicator = ({ steps, currentStep, completedSteps }: {
    steps: StepConfig<CustomIndicatorData>[];
    currentStep: number;
    completedSteps: Set<number>;
  }) => (
    <div className="flex flex-col space-y-2 mb-6 bg-gray-50 p-4 rounded-lg">
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isCompleted = completedSteps.has(index);
        
        return (
          <div 
            key={step.id}
            className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
              isActive ? 'bg-blue-100 text-blue-700' :
              isCompleted ? 'bg-green-50 text-green-700' :
              'text-gray-500'
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              isActive ? 'bg-blue-500 text-white' :
              isCompleted ? 'bg-green-500 text-white' :
              'bg-gray-200'
            }`}>
              {isCompleted ? <Check size={16} /> : step.icon}
            </div>
            <span className="font-medium">{step.title}</span>
            {isActive && <span className="ml-auto text-xs bg-blue-500 text-white px-2 py-1 rounded">Current</span>}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">6.4 Custom Step Indicator</h2>
      <p className="text-gray-600">renderStepIndicator prop — custom sidebar-style progress</p>
      
      <div className="bg-white p-6 rounded-lg shadow max-w-2xl mx-auto">
        <StepFormBuilder
          form={form}
          fields={customIndicatorFields}
          steps={customIndicatorSteps}
          onSubmit={onSubmit}
          renderStepIndicator={renderCustomIndicator}
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 6.5 Custom Navigation Buttons
// ═══════════════════════════════════════════════════════════════

const customNavSchema = z.object({
  field1: z.string().min(1, 'Required'),
  field2: z.string().min(1, 'Required'),
});

type CustomNavData = z.infer<typeof customNavSchema>;

const customNavFields: FormField<CustomNavData>[] = [
  { name: 'field1', label: 'First Field', component: 'input', cy_id: 'f1' },
  { name: 'field2', label: 'Second Field', component: 'input', cy_id: 'f2' },
];

const customNavSteps: StepConfig<CustomNavData>[] = [
  { id: 's1', title: 'Step 1', fields: ['field1'], validationFields: ['field1'] },
  { id: 's2', title: 'Step 2', fields: ['field2'], validationFields: ['field2'] },
];

export const CustomNavigationButtons = () => {
  const form = useForm<CustomNavData>({
    resolver: zodResolver(customNavSchema),
    defaultValues: { field1: '', field2: '' },
  });

  const onSubmit = (data: CustomNavData) => {
    console.log('Data:', data);
    alert('Done!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">6.5 Custom Navigation Buttons</h2>
      <p className="text-gray-600">renderActions prop — custom styled navigation buttons</p>
      
      <div className="bg-white p-6 rounded-lg shadow max-w-2xl mx-auto">
        <StepFormBuilder
          form={form}
          fields={customNavFields}
          steps={customNavSteps}
          onSubmit={onSubmit}
          renderActions={({ isFirstStep, isLastStep, next, prev, isSubmitting }) => (
            <div className="flex justify-center gap-4 pt-6 border-t mt-6">
              {!isFirstStep && (
                <Button 
                  variant="outline" 
                  onClick={prev}
                  className="px-8"
                >
                  ← Go Back
                </Button>
              )}
              <Button 
                onClick={async () => {
                  const valid = await next();
                  if (valid && isLastStep) {
                    form.handleSubmit(onSubmit)();
                  }
                }}
                disabled={isSubmitting}
                className="px-8 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                {isSubmitting ? 'Submitting...' : isLastStep ? '✓ Complete' : 'Continue →'}
              </Button>
            </div>
          )}
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 6.7 Step Form in Modal
// ═══════════════════════════════════════════════════════════════

const modalStepSchema = z.object({
  name: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  plan: z.string().min(1, 'Required'),
});

type ModalStepData = z.infer<typeof modalStepSchema>;

const modalStepFields: FormField<ModalStepData>[] = [
  { name: 'name', label: 'Name', component: 'input', cy_id: 'name' },
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', cy_id: 'email' },
  { name: 'plan', label: 'Plan', component: 'select', options: [
    { value: 'free', label: 'Free' },
    { value: 'pro', label: 'Pro ($9/mo)' },
    { value: 'enterprise', label: 'Enterprise' },
  ], cy_id: 'plan' },
];

const modalSteps: StepConfig<ModalStepData>[] = [
  { id: 'info', title: 'Info', fields: ['name', 'email'], validationFields: ['name', 'email'] },
  { id: 'plan', title: 'Plan', fields: ['plan'], validationFields: ['plan'] },
];

export const StepFormInModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const form = useForm<ModalStepData>({
    resolver: zodResolver(modalStepSchema),
    defaultValues: { name: '', email: '', plan: '' },
  });

  const onSubmit = (data: ModalStepData) => {
    console.log('Signup Data:', data);
    alert(`Welcome ${data.name}! You selected the ${data.plan} plan.`);
    setIsOpen(false);
    form.reset();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">6.7 Step Form in Modal</h2>
      <p className="text-gray-600">Multi-step form rendered inside a modal dialog</p>
      
      <Button onClick={() => setIsOpen(true)}>Open Signup Wizard</Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Sign Up</DialogTitle>
          </DialogHeader>
          
          <StepFormBuilder
            form={form}
            fields={modalStepFields}
            steps={modalSteps}
            onSubmit={onSubmit}
            submitButtonText="Sign Up"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
};
