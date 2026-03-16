// Example 10.6: Hook-Separated Pattern
// Custom hook owns all logic/state/fields, separate UI component only renders

import { z } from 'zod';
import { useModalForm, FormBuilder, FormField, SectionConfig } from 'src/components/form-builder';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, Plus, FolderPlus } from 'lucide-react';
import { useState } from 'react';

// ═══════════════════════════════════════════════════════════════════
// PROJECT SCHEMA & CONFIG
// ═══════════════════════════════════════════════════════════════════

const projectSchema = z.object({
  name: z.string().min(2, 'Project name is required'),
  description: z.string().max(500).optional(),
  type: z.string().min(1, 'Please select a type'),
  priority: z.string().min(1, 'Please select priority'),
  startDate: z.string().min(1, 'Start date is required'),
  budget: z.number().min(0, 'Budget must be positive'),
  isPublic: z.boolean(),
});

type ProjectFormData = z.infer<typeof projectSchema>;

const projectFields: FormField<ProjectFormData>[] = [
  {
    name: 'name',
    label: 'Project Name',
    component: 'input',
    placeholder: 'My Awesome Project',
    required: true,
  },
  {
    name: 'description',
    label: 'Description',
    component: 'textarea',
    placeholder: 'Brief description of the project...',
    rows: 3,
    maxLength: 500,
  },
  {
    name: 'type',
    label: 'Project Type',
    component: 'select',
    placeholder: 'Select type',
    required: true,
    options: [
      { label: 'Web Application', value: 'web' },
      { label: 'Mobile App', value: 'mobile' },
      { label: 'API Service', value: 'api' },
      { label: 'Data Pipeline', value: 'data' },
    ],
  },
  {
    name: 'priority',
    label: 'Priority',
    component: 'tabs',
    options: [
      { label: 'Low', value: 'low' },
      { label: 'Medium', value: 'medium' },
      { label: 'High', value: 'high' },
    ],
  },
  {
    name: 'startDate',
    label: 'Start Date',
    component: 'date-picker',
    required: true,
  },
  {
    name: 'budget',
    label: 'Budget',
    component: 'input',
    inputType: 'number',
    prefix: '$',
    placeholder: '10000',
  },
  {
    name: 'isPublic',
    label: 'Visibility',
    component: 'switch',
    switchLabel: 'Make project visible to team members',
  },
];

const projectSections: SectionConfig<ProjectFormData>[] = [
  {
    id: 'basic',
    title: 'Basic Information',
    fields: ['name', 'description', 'type'],
    layout: { classNames: 'grid grid-cols-1' },
  },
  {
    id: 'details',
    title: 'Project Details',
    fields: ['priority', 'startDate', 'budget', 'isPublic'],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-2' },
  },
];

// ═══════════════════════════════════════════════════════════════════
// CUSTOM HOOK: useCreateProject
// All logic, state, and configuration lives here
// ═══════════════════════════════════════════════════════════════════

interface Project extends ProjectFormData {
  id: number;
  createdAt: string;
}

interface UseCreateProjectReturn {
  // Modal state
  isOpen: boolean;
  open: () => void;
  close: () => void;
  // Form
  form: ReturnType<typeof useModalForm<ProjectFormData>>['form'];
  handleSubmit: () => Promise<void>;
  isSubmitting: boolean;
  serverError: string | null;
  // Config
  fields: FormField<ProjectFormData>[];
  sections: SectionConfig<ProjectFormData>[];
  // Data
  projects: Project[];
}

const useCreateProject = (): UseCreateProjectReturn => {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      name: 'Dashboard Redesign',
      description: 'Modernize the admin dashboard',
      type: 'web',
      priority: 'high',
      startDate: '2024-01-15',
      budget: 50000,
      isPublic: true,
      createdAt: '2024-01-10',
    },
    {
      id: 2,
      name: 'Mobile App v2',
      description: 'React Native rewrite',
      type: 'mobile',
      priority: 'medium',
      startDate: '2024-02-01',
      budget: 75000,
      isPublic: false,
      createdAt: '2024-01-12',
    },
  ]);

  const modal = useModalForm<ProjectFormData>({
    schema: projectSchema,
    defaultValues: {
      name: '',
      description: '',
      type: '',
      priority: 'medium',
      startDate: '',
      budget: 0,
      isPublic: false,
    },
    onSubmit: async (data) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simulate server validation
      if (projects.some((p) => p.name.toLowerCase() === data.name.toLowerCase())) {
        throw {
          fieldErrors: {
            name: 'A project with this name already exists',
          },
          message: 'Validation failed',
        };
      }

      // Create new project
      const newProject: Project = {
        ...data,
        id: Date.now(),
        createdAt: new Date().toISOString().split('T')[0],
      };

      setProjects((prev) => [newProject, ...prev]);
    },
    onSuccess: () => {
      console.log('Project created successfully!');
    },
  });

  return {
    ...modal,
    fields: projectFields,
    sections: projectSections,
    projects,
  };
};

// ═══════════════════════════════════════════════════════════════════
// UI COMPONENT: CreateProjectModal
// Pure presentation — no business logic
// ═══════════════════════════════════════════════════════════════════

const CreateProjectModal = ({
  project,
}: {
  project: UseCreateProjectReturn;
}) => {
  return (
    <Dialog open={project.isOpen} onOpenChange={(open) => !open && project.close()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FolderPlus className="h-5 w-5 text-orange-500" />
            Create New Project
          </DialogTitle>
          <DialogDescription>
            Fill in the details to create a new project.
          </DialogDescription>
        </DialogHeader>

        {project.serverError && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{project.serverError}</AlertDescription>
          </Alert>
        )}

        <FormBuilder
          form={project.form}
          fields={project.fields}
          sections={project.sections}
          onSubmit={() => project.handleSubmit()}
          isChildForm
          hideSubmitButton
        />

        <DialogFooter>
          <Button
            variant="outline"
            onClick={project.close}
            disabled={project.isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={() => project.handleSubmit()}
            disabled={project.isSubmitting}
          >
            {project.isSubmitting ? 'Creating...' : 'Create Project'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// ═══════════════════════════════════════════════════════════════════
// PAGE COMPONENT: ProjectsPage
// Uses the hook and renders the UI
// ═══════════════════════════════════════════════════════════════════

export const HookSeparatedPattern = () => {
  const project = useCreateProject();

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Hook-Separated Pattern</h2>
      <p className="text-gray-600 mb-6 text-sm">
        The <code className="bg-gray-100 px-1 rounded">useCreateProject</code> hook owns all logic, state, and config.
        The UI component is pure presentation.
      </p>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-medium">Projects</h3>
          <p className="text-sm text-gray-500">{project.projects.length} total projects</p>
        </div>
        <Button onClick={project.open} className="gap-2">
          <Plus size={16} />
          New Project
        </Button>
      </div>

      {/* Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {project.projects.map((p) => (
          <Card key={p.id}>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-base">{p.name}</CardTitle>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    p.priority === 'high'
                      ? 'bg-red-100 text-red-700'
                      : p.priority === 'medium'
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-green-100 text-green-700'
                  }`}
                >
                  {p.priority}
                </span>
              </div>
              <CardDescription>{p.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Budget: ${p.budget.toLocaleString()}</span>
                <span>{p.isPublic ? 'Public' : 'Private'}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal */}
      <CreateProjectModal project={project} />
    </div>
  );
};
