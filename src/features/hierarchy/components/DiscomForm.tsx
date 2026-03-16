import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import { Discom, DiscomFormData } from '@/types/hierarchy.types';

// Schema
const discomSchema = yup.object({
  name: yup.string().required('Discom name is required'),
  code: yup.string().nullable().default(null),
  systemCode: yup.string().required('System code is required'),
  address: yup.string().nullable().default(null),
  isActive: yup.boolean().default(true),
});

interface DiscomFormProps {
  initialData?: Discom | null;
  onSubmit: (data: DiscomFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function DiscomForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}: DiscomFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<DiscomFormData>({
    resolver: yupResolver(discomSchema),
    defaultValues: {
      name: initialData?.name || '',
      code: initialData?.code || '',
      systemCode: initialData?.systemCode || '',
      address: initialData?.address || '',
      isActive: initialData?.isActive ?? true,
    },
  });

  const isActive = watch('isActive');

  const handleFormSubmit = async (data: DiscomFormData) => {
    await onSubmit(data);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-4"
      data-testid="discom-form"
    >
      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="discom-name">
          Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="discom-name"
          data-testid="discom-name-input"
          {...register('name')}
          placeholder="Enter discom name"
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && (
          <p className="text-sm text-red-500" data-testid="discom-name-error">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* System Code */}
      <div className="space-y-2">
        <Label htmlFor="discom-systemCode">
          System Code <span className="text-red-500">*</span>
        </Label>
        <Input
          id="discom-systemCode"
          data-testid="discom-systemcode-input"
          {...register('systemCode')}
          placeholder="Enter unique system code"
          className={errors.systemCode ? 'border-red-500' : ''}
        />
        {errors.systemCode && (
          <p className="text-sm text-red-500" data-testid="discom-systemcode-error">
            {errors.systemCode.message}
          </p>
        )}
      </div>

      {/* Code */}
      <div className="space-y-2">
        <Label htmlFor="discom-code">Code</Label>
        <Input
          id="discom-code"
          data-testid="discom-code-input"
          {...register('code')}
          placeholder="Enter code (optional)"
        />
      </div>

      {/* Address */}
      <div className="space-y-2">
        <Label htmlFor="discom-address">Address</Label>
        <Textarea
          id="discom-address"
          data-testid="discom-address-input"
          {...register('address')}
          placeholder="Enter address (optional)"
          rows={3}
        />
      </div>

      {/* Is Active */}
      <div className="flex items-center justify-between">
        <Label htmlFor="discom-isActive">Active Status</Label>
        <Switch
          id="discom-isActive"
          data-testid="discom-active-switch"
          checked={isActive}
          onCheckedChange={(checked) => setValue('isActive', checked)}
        />
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-4 border-t border-[hsl(var(--border))]">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          data-testid="discom-cancel-btn"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} data-testid="discom-submit-btn">
          {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {initialData ? 'Update' : 'Create'} Discom
        </Button>
      </div>
    </motion.form>
  );
}

export default DiscomForm;