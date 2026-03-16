import { useState } from 'react';
import { z } from 'zod';
import { FormBuilder, useModalForm } from 'src/components/form-builder';
import type { FormField } from 'src/components/form-builder/types/field.types';
import { Button } from 'src/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from 'src/components/ui/dialog';
import { AlertCircle, CheckCircle, Plus, Edit, Trash2 } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// 4.1 Basic Modal Create Form
// ═══════════════════════════════════════════════════════════════

const userSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  role: z.string().min(1, 'Role is required'),
});

type UserData = z.infer<typeof userSchema>;

const userFields: FormField<UserData>[] = [
  { name: 'name', label: 'Full Name', component: 'input', placeholder: 'John Doe', cy_id: 'name' },
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', placeholder: 'john@example.com', cy_id: 'email' },
  { name: 'role', label: 'Role', component: 'select', options: [
    { value: 'admin', label: 'Admin' },
    { value: 'editor', label: 'Editor' },
    { value: 'viewer', label: 'Viewer' },
  ], cy_id: 'role' },
];

export const BasicModalCreateForm = () => {
  const [users, setUsers] = useState<UserData[]>([]);

  const modal = useModalForm<UserData>({
    schema: userSchema,
    defaultValues: { name: '', email: '', role: '' },
    onSubmit: async (data) => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setUsers(prev => [...prev, data]);
    },
    onSuccess: () => {
      console.log('User created!');
    },
  });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">4.1 Basic Modal Create Form</h2>
      <p className="text-gray-600">useModalForm + Dialog — open modal, fill form, submit, auto-closes on success</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-medium">Users ({users.length})</h3>
          <Button onClick={() => modal.open()}>
            <Plus className="w-4 h-4 mr-2" /> Add User
          </Button>
        </div>
        
        {users.length > 0 ? (
          <div className="divide-y">
            {users.map((user, i) => (
              <div key={i} className="py-3 flex justify-between items-center">
                <div>
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-gray-500">{user.email} • {user.role}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-8">No users yet. Add one!</p>
        )}
      </div>

      <Dialog open={modal.isOpen} onOpenChange={(open) => !open && modal.close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New User</DialogTitle>
          </DialogHeader>
          
          <FormBuilder
            form={modal.form}
            fields={userFields}
            onSubmit={modal.handleSubmit}
            isChildForm
            hideSubmitButton
          />
          
          <DialogFooter>
            <Button variant="outline" onClick={modal.close} disabled={modal.isSubmitting}>
              Cancel
            </Button>
            <Button onClick={modal.handleSubmit} disabled={modal.isSubmitting}>
              {modal.isSubmitting ? 'Creating...' : 'Create User'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 4.2 Modal Edit Form
// ═══════════════════════════════════════════════════════════════

const productSchema = z.object({
  name: z.string().min(1, 'Required'),
  price: z.number().min(0, 'Must be positive'),
  category: z.string().min(1, 'Required'),
  inStock: z.boolean(),
});

type ProductData = z.infer<typeof productSchema>;

const productFields: FormField<ProductData>[] = [
  { name: 'name', label: 'Product Name', component: 'input', cy_id: 'name' },
  { name: 'price', label: 'Price ($)', component: 'input', inputType: 'number', cy_id: 'price' },
  { name: 'category', label: 'Category', component: 'select', options: [
    { value: 'electronics', label: 'Electronics' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'food', label: 'Food' },
  ], cy_id: 'category' },
  { name: 'inStock', label: 'In Stock', component: 'switch', cy_id: 'stock' },
];

const initialProducts: ProductData[] = [
  { name: 'Laptop', price: 999, category: 'electronics', inStock: true },
  { name: 'T-Shirt', price: 29, category: 'clothing', inStock: true },
  { name: 'Coffee', price: 12, category: 'food', inStock: false },
];

export const ModalEditForm = () => {
  const [products, setProducts] = useState<ProductData[]>(initialProducts);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  const modal = useModalForm<ProductData>({
    schema: productSchema,
    defaultValues: { name: '', price: 0, category: '', inStock: false },
    onSubmit: async (data) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      if (editingIndex !== null) {
        setProducts(prev => prev.map((p, i) => i === editingIndex ? data : p));
      }
    },
    onSuccess: () => {
      setEditingIndex(null);
    },
  });

  const handleEdit = (product: ProductData, index: number) => {
    setEditingIndex(index);
    modal.open(product); // Pre-fill with existing data
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">4.2 Modal Edit Form</h2>
      <p className="text-gray-600">useModalForm with open(existingData) — pre-fill form for editing</p>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Product</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Price</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Category</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Stock</th>
              <th className="px-4 py-3 text-right text-sm font-medium">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.map((product, i) => (
              <tr key={i} className="hover:bg-gray-50">
                <td className="px-4 py-3 font-medium">{product.name}</td>
                <td className="px-4 py-3">${product.price}</td>
                <td className="px-4 py-3 capitalize">{product.category}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <Button size="sm" variant="ghost" onClick={() => handleEdit(product, i)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={modal.isOpen} onOpenChange={(open) => !open && modal.close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Product</DialogTitle>
          </DialogHeader>
          
          <FormBuilder
            form={modal.form}
            fields={productFields}
            onSubmit={modal.handleSubmit}
            isChildForm
            hideSubmitButton
          />
          
          <DialogFooter>
            <Button variant="outline" onClick={modal.close}>Cancel</Button>
            <Button onClick={modal.handleSubmit} disabled={modal.isSubmitting}>
              {modal.isSubmitting ? 'Saving...' : 'Save Changes'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 4.3 Modal with Server Error
// ═══════════════════════════════════════════════════════════════

const accountSchema = z.object({
  username: z.string().min(3, 'Min 3 characters'),
  email: z.string().email('Invalid email'),
});

type AccountData = z.infer<typeof accountSchema>;

const accountFields: FormField<AccountData>[] = [
  { name: 'username', label: 'Username', component: 'input', cy_id: 'username' },
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', cy_id: 'email' },
];

export const ModalWithServerError = () => {
  const modal = useModalForm<AccountData>({
    schema: accountSchema,
    defaultValues: { username: '', email: '' },
    onSubmit: async (data) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      // Simulate server error
      if (data.username === 'admin') {
        throw new Error('Username "admin" is reserved. Please choose another.');
      }
      console.log('Account created:', data);
    },
  });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">4.3 Modal with Server Error</h2>
      <p className="text-gray-600">Try username "admin" to see server error banner</p>
      
      <Button onClick={() => modal.open()}>
        <Plus className="w-4 h-4 mr-2" /> Create Account
      </Button>

      <Dialog open={modal.isOpen} onOpenChange={(open) => !open && modal.close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Account</DialogTitle>
          </DialogHeader>
          
          {modal.serverError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex items-start gap-3">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <p>{modal.serverError}</p>
            </div>
          )}
          
          <FormBuilder
            form={modal.form}
            fields={accountFields}
            onSubmit={modal.handleSubmit}
            isChildForm
            hideSubmitButton
          />
          
          <DialogFooter>
            <Button variant="outline" onClick={modal.close}>Cancel</Button>
            <Button onClick={modal.handleSubmit} disabled={modal.isSubmitting}>
              {modal.isSubmitting ? 'Creating...' : 'Create Account'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 4.4 Modal with Field-Level Server Errors
// ═══════════════════════════════════════════════════════════════

const registrationSchema = z.object({
  email: z.string().email('Invalid email'),
  username: z.string().min(3, 'Min 3 characters'),
  password: z.string().min(8, 'Min 8 characters'),
});

type RegistrationData = z.infer<typeof registrationSchema>;

const registrationFields: FormField<RegistrationData>[] = [
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', cy_id: 'email' },
  { name: 'username', label: 'Username', component: 'input', cy_id: 'username' },
  { name: 'password', label: 'Password', component: 'password-input', cy_id: 'password' },
];

export const ModalWithFieldLevelErrors = () => {
  const modal = useModalForm<RegistrationData>({
    schema: registrationSchema,
    defaultValues: { email: '', username: '', password: '' },
    onSubmit: async (data) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Simulate field-level server errors
      const fieldErrors: Record<string, string> = {};
      
      if (data.email === 'taken@example.com') {
        fieldErrors.email = 'This email is already registered';
      }
      if (data.username === 'admin' || data.username === 'test') {
        fieldErrors.username = `Username "${data.username}" is not available`;
      }
      
      if (Object.keys(fieldErrors).length > 0) {
        throw { fieldErrors, message: 'Validation failed' };
      }
      
      console.log('Registration successful:', data);
    },
  });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">4.4 Modal with Field-Level Server Errors</h2>
      <p className="text-gray-600">Try email "taken@example.com" or username "admin" to see field errors</p>
      
      <Button onClick={() => modal.open()}>
        <Plus className="w-4 h-4 mr-2" /> Register
      </Button>

      <Dialog open={modal.isOpen} onOpenChange={(open) => !open && modal.close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Register</DialogTitle>
          </DialogHeader>
          
          {modal.serverError && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded flex items-start gap-3">
              <AlertCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <p>{modal.serverError}</p>
            </div>
          )}
          
          <FormBuilder
            form={modal.form}
            fields={registrationFields}
            onSubmit={modal.handleSubmit}
            isChildForm
            hideSubmitButton
          />
          
          <DialogFooter>
            <Button variant="outline" onClick={modal.close}>Cancel</Button>
            <Button onClick={modal.handleSubmit} disabled={modal.isSubmitting}>
              {modal.isSubmitting ? 'Registering...' : 'Register'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 4.5 Modal Stay Open on Success (Create Another pattern)
// ═══════════════════════════════════════════════════════════════

const todoSchema = z.object({
  title: z.string().min(1, 'Required'),
  priority: z.string().min(1, 'Required'),
});

type TodoData = z.infer<typeof todoSchema>;

const todoFields: FormField<TodoData>[] = [
  { name: 'title', label: 'Task Title', component: 'input', placeholder: 'What needs to be done?', cy_id: 'title' },
  { name: 'priority', label: 'Priority', component: 'select', options: [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
  ], cy_id: 'priority' },
];

export const ModalStayOpenOnSuccess = () => {
  const [todos, setTodos] = useState<TodoData[]>([]);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const modal = useModalForm<TodoData>({
    schema: todoSchema,
    defaultValues: { title: '', priority: 'medium' },
    onSubmit: async (data) => {
      await new Promise(resolve => setTimeout(resolve, 300));
      setTodos(prev => [...prev, data]);
      setLastAdded(data.title);
    },
    closeOnSuccess: false, // ← Key prop: stay open
  });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">4.5 Modal Stay Open on Success</h2>
      <p className="text-gray-600">closeOnSuccess: false — modal stays open for "create another" pattern</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-medium">Tasks ({todos.length})</h3>
          <Button onClick={() => { setLastAdded(null); modal.open(); }}>
            <Plus className="w-4 h-4 mr-2" /> Add Tasks
          </Button>
        </div>
        
        {todos.length > 0 ? (
          <ul className="space-y-2">
            {todos.map((todo, i) => (
              <li key={i} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                <span className={`w-2 h-2 rounded-full ${
                  todo.priority === 'high' ? 'bg-red-500' : 
                  todo.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                }`} />
                <span>{todo.title}</span>
                <span className="text-xs text-gray-500 ml-auto">{todo.priority}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-center py-4">No tasks yet</p>
        )}
      </div>

      <Dialog open={modal.isOpen} onOpenChange={(open) => !open && modal.close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Tasks</DialogTitle>
          </DialogHeader>
          
          {lastAdded && (
            <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded flex items-center gap-2">
              <CheckCircle className="w-5 h-5" />
              <p>Added: {lastAdded}</p>
            </div>
          )}
          
          <FormBuilder
            form={modal.form}
            fields={todoFields}
            onSubmit={modal.handleSubmit}
            isChildForm
            hideSubmitButton
          />
          
          <DialogFooter>
            <Button variant="outline" onClick={modal.close}>Done</Button>
            <Button onClick={modal.handleSubmit} disabled={modal.isSubmitting}>
              {modal.isSubmitting ? 'Adding...' : 'Add & Create Another'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 4.6 Modal with Confirmation
// ═══════════════════════════════════════════════════════════════

const deleteSchema = z.object({
  confirmText: z.string().refine(val => val === 'DELETE', {
    message: 'Type DELETE to confirm',
  }),
});

type DeleteData = { confirmText: string };

const deleteFields: FormField<DeleteData>[] = [
  { name: 'confirmText', label: 'Type "DELETE" to confirm', component: 'input', placeholder: 'DELETE', cy_id: 'confirm' },
];

export const ModalWithConfirmation = () => {
  const [items, setItems] = useState(['Project Alpha', 'Project Beta', 'Project Gamma']);
  const [itemToDelete, setItemToDelete] = useState<string | null>(null);

  const modal = useModalForm<DeleteData>({
    schema: deleteSchema as z.ZodSchema<DeleteData>,
    defaultValues: { confirmText: '' },
    onSubmit: async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      if (itemToDelete) {
        setItems(prev => prev.filter(item => item !== itemToDelete));
      }
    },
    onSuccess: () => {
      setItemToDelete(null);
    },
  });

  const handleDeleteClick = (item: string) => {
    setItemToDelete(item);
    modal.open();
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">4.6 Modal with Confirmation</h2>
      <p className="text-gray-600">Modal form with confirm dialog before final submit</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="font-medium mb-4">Projects</h3>
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item} className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <span>{item}</span>
              <Button size="sm" variant="ghost" className="text-red-500 hover:text-red-700" onClick={() => handleDeleteClick(item)}>
                <Trash2 className="w-4 h-4" />
              </Button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={modal.isOpen} onOpenChange={(open) => !open && modal.close()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-600">Delete {itemToDelete}?</DialogTitle>
          </DialogHeader>
          
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            <p>This action cannot be undone. This will permanently delete <strong>{itemToDelete}</strong>.</p>
          </div>
          
          <FormBuilder
            form={modal.form}
            fields={deleteFields}
            onSubmit={modal.handleSubmit}
            isChildForm
            hideSubmitButton
          />
          
          <DialogFooter>
            <Button variant="outline" onClick={modal.close}>Cancel</Button>
            <Button 
              variant="destructive"
              onClick={modal.handleSubmit} 
              disabled={modal.isSubmitting}
            >
              {modal.isSubmitting ? 'Deleting...' : 'Delete Project'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 4.7 Modal No Reset on Close
// ═══════════════════════════════════════════════════════════════

const draftSchema = z.object({
  title: z.string().min(1, 'Required'),
  content: z.string().min(10, 'Min 10 characters'),
});

type DraftData = z.infer<typeof draftSchema>;

const draftFields: FormField<DraftData>[] = [
  { name: 'title', label: 'Title', component: 'input', cy_id: 'title' },
  { name: 'content', label: 'Content', component: 'textarea', rows: 5, cy_id: 'content' },
];

export const ModalNoResetOnClose = () => {
  const modal = useModalForm<DraftData>({
    schema: draftSchema,
    defaultValues: { title: '', content: '' },
    onSubmit: async (data) => {
      await new Promise(resolve => setTimeout(resolve, 500));
      console.log('Published:', data);
      alert('Draft published!');
    },
    resetOnClose: false, // ← Key prop: keep data on close
  });

  const { title, content } = modal.form.watch();
  const hasDraft = title || content;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">4.7 Modal No Reset on Close</h2>
      <p className="text-gray-600">resetOnClose: false — user closes modal, reopens, data is still there</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-center gap-4">
          <Button onClick={() => modal.open()}>
            {hasDraft ? 'Continue Draft' : 'Write New Post'}
          </Button>
          
          {hasDraft && (
            <div className="flex items-center gap-2 text-amber-600">
              <span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
              <span className="text-sm">Draft in progress: "{title || 'Untitled'}"</span>
            </div>
          )}
        </div>
      </div>

      <Dialog open={modal.isOpen} onOpenChange={(open) => !open && modal.close()}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Write Post</DialogTitle>
          </DialogHeader>
          
          <div className="bg-amber-50 border border-amber-200 text-amber-700 px-4 py-2 rounded text-sm">
            Your draft is automatically saved when you close this dialog.
          </div>
          
          <FormBuilder
            form={modal.form}
            fields={draftFields}
            onSubmit={modal.handleSubmit}
            isChildForm
            hideSubmitButton
          />
          
          <DialogFooter>
            <Button variant="outline" onClick={modal.close}>Save Draft</Button>
            <Button 
              variant="ghost" 
              className="text-red-500"
              onClick={() => { modal.form.reset(); modal.close(); }}
            >
              Discard
            </Button>
            <Button onClick={modal.handleSubmit} disabled={modal.isSubmitting}>
              {modal.isSubmitting ? 'Publishing...' : 'Publish'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
