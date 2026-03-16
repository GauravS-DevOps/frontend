// Example 4.1-4.5: Modal Form Examples
// Basic modal, edit mode, server error, field-level errors

import { z } from 'zod';
import { useModalForm, FormBuilder, FormField } from 'src/components/form-builder';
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
import { AlertCircle, Plus, Edit, Trash2 } from 'lucide-react';
import { useState } from 'react';

// Schema
const userSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  role: z.string().min(1, 'Please select a role'),
  isActive: z.boolean(),
});

type UserFormData = z.infer<typeof userSchema>;

// Field config
const userFields: FormField<UserFormData>[] = [
  {
    name: 'name',
    label: 'Full Name',
    component: 'input',
    placeholder: 'John Doe',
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
    name: 'role',
    label: 'Role',
    component: 'select',
    placeholder: 'Select role',
    required: true,
    options: [
      { label: 'Admin', value: 'admin' },
      { label: 'Editor', value: 'editor' },
      { label: 'Viewer', value: 'viewer' },
    ],
  },
  {
    name: 'isActive',
    label: 'Active',
    component: 'switch',
    switchLabel: 'User is active',
  },
];

// Mock data
interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
}

const initialUsers: User[] = [
  { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'admin', isActive: true },
  { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'editor', isActive: true },
  { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'viewer', isActive: false },
];

export const ModalFormExample = () => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [simulateError, setSimulateError] = useState(false);
  const [simulateFieldError, setSimulateFieldError] = useState(false);

  const modal = useModalForm<UserFormData>({
    schema: userSchema,
    defaultValues: {
      name: '',
      email: '',
      role: '',
      isActive: true,
    },
    onSubmit: async (data) => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Simulate server error
      if (simulateError) {
        throw new Error('Server error: Unable to save user. Please try again.');
      }

      // Simulate field-level error (e.g., email already exists)
      if (simulateFieldError && data.email === 'taken@example.com') {
        throw {
          fieldErrors: {
            email: 'This email is already registered',
          },
          message: 'Validation failed',
        };
      }

      if (editingUser) {
        // Update existing user
        setUsers((prev) =>
          prev.map((u) => (u.id === editingUser.id ? { ...u, ...data } : u))
        );
      } else {
        // Create new user
        const newUser: User = {
          id: Date.now(),
          ...data,
        };
        setUsers((prev) => [...prev, newUser]);
      }
    },
    onSuccess: () => {
      setEditingUser(null);
    },
  });

  const handleCreate = () => {
    setEditingUser(null);
    modal.open();
  };

  const handleEdit = (user: User) => {
    setEditingUser(user);
    modal.open({
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    });
  };

  const handleDelete = (id: number) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Modal Form Examples</h2>
      <p className="text-gray-600 mb-6 text-sm">
        Demonstrating modal create/edit, server errors, and field-level errors.
      </p>

      {/* Controls */}
      <div className="flex flex-wrap gap-4 mb-6">
        <Button onClick={handleCreate} className="gap-2">
          <Plus size={16} />
          Add User
        </Button>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={simulateError}
            onChange={(e) => setSimulateError(e.target.checked)}
            className="rounded"
          />
          Simulate Server Error
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={simulateFieldError}
            onChange={(e) => setSimulateFieldError(e.target.checked)}
            className="rounded"
          />
          Simulate Field Error (use taken@example.com)
        </label>
      </div>

      {/* User List */}
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left p-3 text-sm font-medium">Name</th>
              <th className="text-left p-3 text-sm font-medium">Email</th>
              <th className="text-left p-3 text-sm font-medium">Role</th>
              <th className="text-left p-3 text-sm font-medium">Status</th>
              <th className="text-right p-3 text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-t">
                <td className="p-3">{user.name}</td>
                <td className="p-3 text-gray-600">{user.email}</td>
                <td className="p-3 capitalize">{user.role}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      user.isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="p-3 text-right">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(user)}
                  >
                    <Edit size={16} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(user.id)}
                  >
                    <Trash2 size={16} className="text-red-500" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <Dialog open={modal.isOpen} onOpenChange={(open) => !open && modal.close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingUser ? 'Edit User' : 'Create User'}
            </DialogTitle>
            <DialogDescription>
              {editingUser
                ? 'Update the user information below.'
                : 'Fill in the details to create a new user.'}
            </DialogDescription>
          </DialogHeader>

          {/* Server error banner */}
          {modal.serverError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{modal.serverError}</AlertDescription>
            </Alert>
          )}

          <FormBuilder
            form={modal.form}
            fields={userFields}
            onSubmit={() => modal.handleSubmit()}
            isChildForm
            hideSubmitButton
          />

          <DialogFooter>
            <Button
              variant="outline"
              onClick={modal.close}
              disabled={modal.isSubmitting}
            >
              Cancel
            </Button>
            <Button
              onClick={() => modal.handleSubmit()}
              disabled={modal.isSubmitting}
            >
              {modal.isSubmitting
                ? 'Saving...'
                : editingUser
                ? 'Update'
                : 'Create'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
