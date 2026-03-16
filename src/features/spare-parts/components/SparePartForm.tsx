// features/spare-parts/components/SparePartForm.tsx

import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { sparePartSchema } from '@/lib/zod-schemas/spare-part.schema';
import {
  SparePart,
  SparePartFormData,
  SPARE_PART_CATEGORIES,
  SPARE_PART_UNITS,
} from '@/types/spare-parts.types';

interface SparePartFormProps {
  initialData?: SparePart | null;
  onSubmit: (data: SparePartFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function SparePartForm({ 
  initialData, 
  onSubmit, 
  onCancel, 
  isLoading 
}: SparePartFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<SparePartFormData>({
    resolver: yupResolver(sparePartSchema) as any,
    defaultValues: {
      part_name: initialData?.part_name || '',
      part_code: initialData?.part_code || '',
      category: initialData?.category || 'electrical',
      unit: initialData?.unit || 'pieces',
      unit_price: initialData?.unit_price || undefined,
      min_stock_level: initialData?.min_stock_level || 0,
      description: initialData?.description || '',
      is_active: initialData?.is_active ?? true,
      supplier_name: initialData?.supplier_name || '',
      supplier_contact: initialData?.supplier_contact || '',
    },
  });

  const handleFormSubmit = (data: SparePartFormData) => {
    onSubmit(data);
  };

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-6"
      data-testid="spare-part-form"
    >
      {/* Basic Information */}
      <div className="space-y-4">
        <h3 
          className="text-sm font-medium text-muted-foreground border-b pb-2"
          data-testid="form-section-basic"
        >
          Basic Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="part_name">
              Part Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="part_name"
              {...register('part_name')}
              placeholder="Enter part name"
              className={errors.part_name ? 'border-red-500' : ''}
              data-testid="input-part-name"
            />
            {errors.part_name && (
              <p 
                className="text-xs text-red-500"
                data-testid="error-part-name"
              >
                {errors.part_name.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="part_code">
              Part Code <span className="text-red-500">*</span>
            </Label>
            <Input
              id="part_code"
              {...register('part_code')}
              placeholder="e.g., SP-CWW-10"
              className={errors.part_code ? 'border-red-500' : ''}
              data-testid="input-part-code"
            />
            {errors.part_code && (
              <p 
                className="text-xs text-red-500"
                data-testid="error-part-code"
              >
                {errors.part_code.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="category">
              Category <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <Select 
                  value={field.value} 
                  onValueChange={field.onChange}
                >
                  <SelectTrigger 
                    className={errors.category ? 'border-red-500' : ''}
                    data-testid="select-category"
                  >
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent data-testid="select-category-options">
                    {SPARE_PART_CATEGORIES.map((cat) => (
                      <SelectItem 
                        key={cat.value} 
                        value={cat.value}
                        data-testid={`category-option-${cat.value}`}
                      >
                        {cat.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.category && (
              <p 
                className="text-xs text-red-500"
                data-testid="error-category"
              >
                {errors.category.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="unit">
              Unit <span className="text-red-500">*</span>
            </Label>
            <Controller
              name="unit"
              control={control}
              render={({ field }) => (
                <Select 
                  value={field.value} 
                  onValueChange={field.onChange}
                >
                  <SelectTrigger 
                    className={errors.unit ? 'border-red-500' : ''}
                    data-testid="select-unit"
                  >
                    <SelectValue placeholder="Select unit" />
                  </SelectTrigger>
                  <SelectContent data-testid="select-unit-options">
                    {SPARE_PART_UNITS.map((unit) => (
                      <SelectItem 
                        key={unit.value} 
                        value={unit.value}
                        data-testid={`unit-option-${unit.value}`}
                      >
                        {unit.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.unit && (
              <p 
                className="text-xs text-red-500"
                data-testid="error-unit"
              >
                {errors.unit.message}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            {...register('description')}
            placeholder="Enter part description"
            rows={3}
            className={errors.description ? 'border-red-500' : ''}
            data-testid="input-description"
          />
          {errors.description && (
            <p 
              className="text-xs text-red-500"
              data-testid="error-description"
            >
              {errors.description.message}
            </p>
          )}
        </div>
      </div>

      {/* Pricing & Stock */}
      <div className="space-y-4">
        <h3 
          className="text-sm font-medium text-muted-foreground border-b pb-2"
          data-testid="form-section-pricing"
        >
          Pricing & Stock
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="unit_price">Unit Price (₹)</Label>
            <Input
              id="unit_price"
              type="number"
              step="0.01"
              {...register('unit_price')}
              placeholder="0.00"
              className={errors.unit_price ? 'border-red-500' : ''}
              data-testid="input-unit-price"
            />
            {errors.unit_price && (
              <p 
                className="text-xs text-red-500"
                data-testid="error-unit-price"
              >
                {errors.unit_price.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="min_stock_level">
              Minimum Stock Level <span className="text-red-500">*</span>
            </Label>
            <Input
              id="min_stock_level"
              type="number"
              {...register('min_stock_level')}
              placeholder="0"
              className={errors.min_stock_level ? 'border-red-500' : ''}
              data-testid="input-min-stock"
            />
            {errors.min_stock_level && (
              <p 
                className="text-xs text-red-500"
                data-testid="error-min-stock"
              >
                {errors.min_stock_level.message}
              </p>
            )}
            <p className="text-xs text-muted-foreground">
              Alert will be triggered when stock falls below this level
            </p>
          </div>
        </div>
      </div>

      {/* Supplier Information */}
      <div className="space-y-4">
        <h3 
          className="text-sm font-medium text-muted-foreground border-b pb-2"
          data-testid="form-section-supplier"
        >
          Supplier Information
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="supplier_name">Supplier Name</Label>
            <Input
              id="supplier_name"
              {...register('supplier_name')}
              placeholder="Enter supplier name"
              className={errors.supplier_name ? 'border-red-500' : ''}
              data-testid="input-supplier-name"
            />
            {errors.supplier_name && (
              <p 
                className="text-xs text-red-500"
                data-testid="error-supplier-name"
              >
                {errors.supplier_name.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="supplier_contact">Supplier Contact</Label>
            <Input
              id="supplier_contact"
              {...register('supplier_contact')}
              placeholder="Phone or email"
              className={errors.supplier_contact ? 'border-red-500' : ''}
              data-testid="input-supplier-contact"
            />
            {errors.supplier_contact && (
              <p 
                className="text-xs text-red-500"
                data-testid="error-supplier-contact"
              >
                {errors.supplier_contact.message}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Status */}
      <div 
        className="flex items-center justify-between p-4 bg-muted/50 rounded-lg"
        data-testid="form-section-status"
      >
        <div className="space-y-0.5">
          <Label htmlFor="is_active">Active Status</Label>
          <p className="text-sm text-muted-foreground">
            Inactive parts won't appear in inventory selections
          </p>
        </div>
        <Controller
          name="is_active"
          control={control}
          render={({ field }) => (
            <Switch
              id="is_active"
              checked={field.value}
              onCheckedChange={field.onChange}
              data-testid="switch-is-active"
            />
          )}
        />
      </div>

      {/* Actions */}
      <div 
        className="flex justify-end gap-3 pt-4 border-t"
        data-testid="form-actions"
      >
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel}
          data-testid="btn-cancel"
        >
          Cancel
        </Button>
        <Button 
          type="submit" 
          disabled={isLoading}
          data-testid="btn-submit"
        >
          {isLoading ? 'Saving...' : initialData ? 'Update Spare Part' : 'Create Spare Part'}
        </Button>
      </div>
    </motion.form>
  );
}

export default SparePartForm;