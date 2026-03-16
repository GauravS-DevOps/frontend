// Example 11.6: Form with Watch
// A summary card that live-updates as the user types

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder, FormField, SectionConfig } from 'src/components/form-builder';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const schema = z.object({
  productName: z.string().min(1, 'Required'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  quantity: z.number().min(1, 'Quantity must be at least 1'),
  category: z.string().min(1, 'Required'),
  inStock: z.boolean(),
  description: z.string().max(200).optional(),
});

type FormData = z.infer<typeof schema>;

const fields: FormField<FormData>[] = [
  {
    name: 'productName',
    label: 'Product Name',
    component: 'input',
    placeholder: 'e.g., Wireless Headphones',
    required: true,
  },
  {
    name: 'price',
    label: 'Price',
    component: 'input',
    inputType: 'number',
    prefix: '$',
    placeholder: '99.99',
    step: 0.01,
    required: true,
  },
  {
    name: 'quantity',
    label: 'Quantity',
    component: 'input',
    inputType: 'number',
    placeholder: '100',
    min: 1,
    required: true,
  },
  {
    name: 'category',
    label: 'Category',
    component: 'select',
    placeholder: 'Select category',
    required: true,
    options: [
      { label: 'Electronics', value: 'electronics' },
      { label: 'Clothing', value: 'clothing' },
      { label: 'Home & Garden', value: 'home' },
      { label: 'Sports', value: 'sports' },
    ],
  },
  {
    name: 'inStock',
    label: 'Availability',
    component: 'switch',
    switchLabel: 'Product is in stock',
  },
  {
    name: 'description',
    label: 'Description',
    component: 'textarea',
    placeholder: 'Brief product description...',
    rows: 3,
    maxLength: 200,
  },
];

const sections: SectionConfig<FormData>[] = [
  {
    id: 'product',
    title: 'Product Information',
    fields: ['productName', 'category', 'description'],
    layout: { classNames: 'grid grid-cols-1' },
  },
  {
    id: 'pricing',
    title: 'Pricing & Inventory',
    fields: ['price', 'quantity', 'inStock'],
    layout: { classNames: 'grid grid-cols-1 md:grid-cols-3' },
  },
];

export const FormWithWatch = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      productName: '',
      price: 0,
      quantity: 1,
      category: '',
      inStock: true,
      description: '',
    },
  });

  // Watch all form values for live preview
  const watchedValues = form.watch();

  const totalValue = (watchedValues.price || 0) * (watchedValues.quantity || 0);

  const onSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    alert(`Product Added: ${JSON.stringify(data, null, 2)}`);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Form with Watch</h2>
      <p className="text-gray-600 mb-6 text-sm">
        The preview card updates in real-time as you type using form.watch().
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2">
          <FormBuilder
            form={form}
            fields={fields}
            sections={sections}
            onSubmit={onSubmit}
            submitButtonText="Add Product"
          />
        </div>

        {/* Live Preview */}
        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle className="text-base">Live Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wide">Product</p>
                <p className="font-medium text-lg">
                  {watchedValues.productName || '—'}
                </p>
              </div>

              <div className="flex gap-2">
                {watchedValues.category && (
                  <Badge variant="secondary" className="capitalize">
                    {watchedValues.category}
                  </Badge>
                )}
                <Badge variant={watchedValues.inStock ? 'default' : 'destructive'}>
                  {watchedValues.inStock ? 'In Stock' : 'Out of Stock'}
                </Badge>
              </div>

              {watchedValues.description && (
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">Description</p>
                  <p className="text-sm text-gray-600">{watchedValues.description}</p>
                </div>
              )}

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Price</span>
                  <span>${(watchedValues.price || 0).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Quantity</span>
                  <span>{watchedValues.quantity || 0}</span>
                </div>
                <div className="flex justify-between font-semibold border-t pt-2">
                  <span>Total Value</span>
                  <span className="text-orange-500">${totalValue.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
