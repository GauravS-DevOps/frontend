import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Zone, Discom, ZoneFormData } from '@/types/hierarchy.types';

// Schema
const zoneSchema = yup.object({
  name: yup.string().required('Zone name is required'),
  code: yup.string().nullable().default(null),
  systemCode: yup.string().required('System code is required'),
  discomId: yup.string().required('Discom is required'),
});

interface ZoneFormProps {
  initialData?: Zone | null;
  discoms: Discom[];
  onSubmit: (data: ZoneFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function ZoneForm({
  initialData,
  discoms,
  onSubmit,
  onCancel,
  isLoading = false,
}: ZoneFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ZoneFormData>({
    resolver: yupResolver(zoneSchema),
    defaultValues: {
      name: initialData?.name || '',
      code: initialData?.code || '',
      systemCode: initialData?.systemCode || '',
      discomId: initialData?.discomId || '',
    },
  });

  const selectedDiscomId = watch('discomId');

  const handleFormSubmit = async (data: ZoneFormData) => {
    await onSubmit(data);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-4"
      data-testid="zone-form"
    >
      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="zone-name">
          Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="zone-name"
          data-testid="zone-name-input"
          {...register('name')}
          placeholder="Enter zone name"
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && (
          <p className="text-sm text-red-500" data-testid="zone-name-error">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* System Code */}
      <div className="space-y-2">
        <Label htmlFor="zone-systemCode">
          System Code <span className="text-red-500">*</span>
        </Label>
        <Input
          id="zone-systemCode"
          data-testid="zone-systemcode-input"
          {...register('systemCode')}
          placeholder="Enter unique system code"
          className={errors.systemCode ? 'border-red-500' : ''}
        />
        {errors.systemCode && (
          <p className="text-sm text-red-500" data-testid="zone-systemcode-error">
            {errors.systemCode.message}
          </p>
        )}
      </div>

      {/* Code */}
      <div className="space-y-2">
        <Label htmlFor="zone-code">Code</Label>
        <Input
          id="zone-code"
          data-testid="zone-code-input"
          {...register('code')}
          placeholder="Enter code (optional)"
        />
      </div>

      {/* Discom */}
      <div className="space-y-2">
        <Label>
          Discom <span className="text-red-500">*</span>
        </Label>
        <Select
          value={selectedDiscomId}
          onValueChange={(value) => setValue('discomId', value)}
        >
          <SelectTrigger
            className={errors.discomId ? 'border-red-500' : ''}
            data-testid="zone-discom-select"
          >
            <SelectValue placeholder="Select discom" />
          </SelectTrigger>
          <SelectContent>
            {discoms
              .filter((d) => d.isActive)
              .map((discom) => (
                <SelectItem
                  key={discom.id}
                  value={discom.id}
                  data-testid={`zone-discom-option-${discom.id}`}
                >
                  {discom.name} ({discom.code || discom.systemCode})
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        {errors.discomId && (
          <p className="text-sm text-red-500" data-testid="zone-discom-error">
            {errors.discomId.message}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-4 border-t border-[hsl(var(--border))]">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          data-testid="zone-cancel-btn"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} data-testid="zone-submit-btn">
          {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {initialData ? 'Update' : 'Create'} Zone
        </Button>
      </div>
    </motion.form>
  );
}

export default ZoneForm;