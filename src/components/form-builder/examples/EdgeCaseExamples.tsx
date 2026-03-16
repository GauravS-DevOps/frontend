import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder } from 'src/components/form-builder';
import type { FormField } from 'src/components/form-builder';
import { Button } from 'src/components/ui/button';
import { RefreshCw, Eye } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════
// 11.1 Empty Form
// ═══════════════════════════════════════════════════════════════

const emptySchema = z.object({});
type EmptyData = z.infer<typeof emptySchema>;

export const EmptyForm = () => {
  const form = useForm<EmptyData>({
    resolver: zodResolver(emptySchema),
    defaultValues: {},
  });

  const onSubmit = () => {
    alert('Empty form submitted!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">11.1 Empty Form</h2>
      <p className="text-gray-600">Form with 0 fields — should render just the submit button</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <FormBuilder
          form={form}
          fields={[]}
          onSubmit={onSubmit}
          submitButtonText="Submit Empty Form"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 11.2 Single Field Form
// ═══════════════════════════════════════════════════════════════

const singleSchema = z.object({
  search: z.string().min(1, 'Enter a search term'),
});

type SingleData = z.infer<typeof singleSchema>;

const singleFields: FormField<SingleData>[] = [
  { name: 'search', label: 'Search', component: 'input', placeholder: 'Type to search...', cy_id: 'search' },
];

export const SingleFieldForm = () => {
  const form = useForm<SingleData>({
    resolver: zodResolver(singleSchema),
    defaultValues: { search: '' },
  });

  const onSubmit = (data: SingleData) => {
    alert(`Searching for: ${data.search}`);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">11.2 Single Field Form</h2>
      <p className="text-gray-600">Form with just 1 input field</p>
      
      <div className="bg-white p-6 rounded-lg shadow max-w-md">
        <FormBuilder
          form={form}
          fields={singleFields}
          onSubmit={onSubmit}
          submitButtonText="Search"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 11.3 Form Reset
// ═══════════════════════════════════════════════════════════════

const resetSchema = z.object({
  name: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  notes: z.string().optional(),
});

type ResetData = z.infer<typeof resetSchema>;

const resetFields: FormField<ResetData>[] = [
  { name: 'name', label: 'Name', component: 'input', cy_id: 'name' },
  { name: 'email', label: 'Email', component: 'input', inputType: 'email', cy_id: 'email' },
  { name: 'notes', label: 'Notes', component: 'textarea', rows: 2, cy_id: 'notes' },
];

export const FormReset = () => {
  const form = useForm<ResetData>({
    resolver: zodResolver(resetSchema),
    defaultValues: { name: 'John Doe', email: 'john@example.com', notes: 'Some notes' },
  });

  const onSubmit = (data: ResetData) => {
    console.log('Data:', data);
    alert('Saved!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">11.3 Form Reset</h2>
      <p className="text-gray-600">Button that calls form.reset() — all fields clear to defaults</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="mb-4 flex gap-3">
          <Button variant="outline" onClick={() => form.reset()}>
            <RefreshCw className="w-4 h-4 mr-2" /> Reset to Defaults
          </Button>
          <Button variant="outline" onClick={() => form.reset({ name: '', email: '', notes: '' })}>
            Clear All
          </Button>
        </div>
        
        <FormBuilder
          form={form}
          fields={resetFields}
          onSubmit={onSubmit}
          submitButtonText="Save"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 11.4 Disabled Form (during submission)
// ═══════════════════════════════════════════════════════════════

const disabledSchema = z.object({
  title: z.string().min(1, 'Required'),
  content: z.string().min(10, 'At least 10 characters'),
});

type DisabledData = z.infer<typeof disabledSchema>;

const disabledFields: FormField<DisabledData>[] = [
  { name: 'title', label: 'Title', component: 'input', cy_id: 'title' },
  { name: 'content', label: 'Content', component: 'textarea', rows: 4, cy_id: 'content' },
];

export const DisabledForm = () => {
  const form = useForm<DisabledData>({
    resolver: zodResolver(disabledSchema),
    defaultValues: { title: '', content: '' },
  });

  const onSubmit = async (data: DisabledData) => {
    // Simulate slow API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    console.log('Data:', data);
    alert('Saved after 3 seconds!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">11.4 Disabled Form (Submitting)</h2>
      <p className="text-gray-600">Submit button is disabled during API call (3 second delay)</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        {form.formState.isSubmitting && (
          <div className="mb-4 p-3 bg-blue-50 text-blue-700 rounded flex items-center gap-2">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span>Submitting... (3 second delay)</span>
          </div>
        )}
        
        <FormBuilder
          form={form}
          fields={disabledFields}
          onSubmit={onSubmit}
          submitButtonText="Save"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 11.5 Pre-filled Form (Edit Mode)
// ═══════════════════════════════════════════════════════════════

const prefillSchema = z.object({
  productName: z.string().min(1, 'Required'),
  sku: z.string().min(1, 'Required'),
  price: z.number().min(0, 'Must be positive'),
  description: z.string().optional(),
  inStock: z.boolean(),
});

type PrefillData = z.infer<typeof prefillSchema>;

const prefillFields: FormField<PrefillData>[] = [
  { name: 'productName', label: 'Product Name', component: 'input', cy_id: 'name' },
  { name: 'sku', label: 'SKU', component: 'input', cy_id: 'sku' },
  { name: 'price', label: 'Price ($)', component: 'input', inputType: 'number', cy_id: 'price' },
  { name: 'description', label: 'Description', component: 'textarea', rows: 2, cy_id: 'desc' },
  { name: 'inStock', label: 'In Stock', component: 'switch', cy_id: 'stock' },
];

// Simulated data from API
const existingProduct: PrefillData = {
  productName: 'Wireless Keyboard',
  sku: 'KB-2024-001',
  price: 79.99,
  description: 'Ergonomic wireless keyboard with backlight',
  inStock: true,
};

export const PrefilledForm = () => {
  const form = useForm<PrefillData>({
    resolver: zodResolver(prefillSchema),
    defaultValues: existingProduct, // ← Pre-filled from API
  });

  const onSubmit = (data: PrefillData) => {
    console.log('Updated:', data);
    alert('Product updated!');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">11.5 Pre-filled Form (Edit Mode)</h2>
      <p className="text-gray-600">Form initialized with defaultValues from API response</p>
      
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="mb-4 p-3 bg-amber-50 text-amber-700 rounded text-sm">
          Editing existing product: <strong>{existingProduct.productName}</strong>
        </div>
        
        <FormBuilder
          form={form}
          fields={prefillFields}
          onSubmit={onSubmit}
          gridClassName="grid grid-cols-2"
          submitButtonText="Update Product"
        />
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════
// 11.6 Form with Watch
// ═══════════════════════════════════════════════════════════════

const watchSchema = z.object({
  title: z.string().min(1, 'Required'),
  slug: z.string().optional(),
  author: z.string().min(1, 'Required'),
  category: z.string().min(1, 'Required'),
  content: z.string().min(10, 'At least 10 characters'),
  publishDate: z.string().optional(),
});

type WatchData = z.infer<typeof watchSchema>;

const watchFields: FormField<WatchData>[] = [
  { name: 'title', label: 'Title', component: 'input', cy_id: 'title' },
  { name: 'slug', label: 'Slug (auto-generated)', component: 'input', disabled: true, cy_id: 'slug' },
  { name: 'author', label: 'Author', component: 'input', cy_id: 'author' },
  { name: 'category', label: 'Category', component: 'select', options: [
    { value: 'tech', label: 'Technology' },
    { value: 'news', label: 'News' },
    { value: 'lifestyle', label: 'Lifestyle' },
  ], cy_id: 'category' },
  { name: 'content', label: 'Content', component: 'textarea', rows: 4, cy_id: 'content' },
  { name: 'publishDate', label: 'Publish Date', component: 'date-picker', cy_id: 'date' },
];

export const FormWithWatch = () => {
  const form = useForm<WatchData>({
    resolver: zodResolver(watchSchema),
    defaultValues: { 
      title: '', 
      slug: '', 
      author: '', 
      category: '', 
      content: '',
      publishDate: '',
    },
  });

  // Watch all fields for live preview
  const watchedValues = form.watch();
  
  // Auto-generate slug from title
  const title = form.watch('title');
  const generateSlug = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  // Update slug when title changes
  if (generateSlug(title) !== watchedValues.slug) {
    form.setValue('slug', generateSlug(title));
  }

  const onSubmit = (data: WatchData) => {
    console.log('Article:', data);
    alert('Article saved!');
  };

  const wordCount = watchedValues.content?.split(/\s+/).filter(Boolean).length || 0;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">11.6 Form with Watch</h2>
      <p className="text-gray-600">A summary card that live-updates as user types (using form.watch())</p>
      
      <div className="grid grid-cols-2 gap-6">
        {/* Form */}
        <div className="bg-white p-6 rounded-lg shadow">
          <FormBuilder
            form={form}
            fields={watchFields}
            onSubmit={onSubmit}
            submitButtonText="Save Article"
          />
        </div>
        
        {/* Live Preview */}
        <div className="bg-white p-6 rounded-lg shadow border-2 border-dashed border-gray-200">
          <div className="flex items-center gap-2 mb-4 text-gray-500">
            <Eye className="w-4 h-4" />
            <span className="text-sm font-medium">Live Preview</span>
          </div>
          
          <article className="space-y-3">
            <h1 className="text-2xl font-bold">
              {watchedValues.title || <span className="text-gray-300">Untitled</span>}
            </h1>
            
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>By {watchedValues.author || 'Unknown Author'}</span>
              <span>•</span>
              <span className="capitalize">{watchedValues.category || 'Uncategorized'}</span>
              {watchedValues.publishDate && (
                <>
                  <span>•</span>
                  <span>{watchedValues.publishDate}</span>
                </>
              )}
            </div>
            
            <div className="text-xs text-gray-400">
              Slug: /{watchedValues.slug || 'untitled'}
            </div>
            
            <div className="border-t pt-3 mt-3">
              <p className="text-gray-700 whitespace-pre-wrap">
                {watchedValues.content || <span className="text-gray-300 italic">Start writing your content...</span>}
              </p>
            </div>
            
            <div className="text-xs text-gray-400 pt-2 border-t">
              Word count: {wordCount}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};
