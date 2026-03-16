import { useEffect } from 'react';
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
import { Circle, Discom, Zone, CircleFormData } from '@/types/hierarchy.types';

// Schema
const circleSchema:any = yup.object({
  name: yup.string().required('Circle name is required'),
  code: yup.string().nullable().default(null),
  systemCode: yup.string().required('System code is required'),
  discomId: yup.string().required('Discom is required'),
  zoneId: yup.string().required('Zone is required'),
});

interface CircleFormProps {
  initialData?: Circle | null;
  discoms: Discom[];
  zones: Zone[];
  onSubmit: (data: CircleFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function CircleForm({
  initialData,
  discoms,
  zones,
  onSubmit,
  onCancel,
  isLoading = false,
}: CircleFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CircleFormData>({
    resolver: yupResolver(circleSchema),
    defaultValues: {
      name: initialData?.name || '',
      code: initialData?.code || '',
      systemCode: initialData?.systemCode || '',
      discomId: initialData?.discomId || '',
      zoneId: initialData?.zoneId || '',
    },
  });

  const selectedDiscomId = watch('discomId');
  const selectedZoneId = watch('zoneId');

  // Filter zones based on selected discom
  const filteredZones = zones.filter((z) => z.discomId === selectedDiscomId);

  // Reset zone when discom changes
  useEffect(() => {
    if (selectedDiscomId && !filteredZones.find((z) => z.id === selectedZoneId)) {
      setValue('zoneId', '');
    }
  }, [selectedDiscomId, filteredZones, selectedZoneId, setValue]);

  const handleFormSubmit = async (data: CircleFormData) => {
    await onSubmit(data);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-4"
      data-testid="circle-form"
    >
      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="circle-name">
          Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="circle-name"
          data-testid="circle-name-input"
          {...register('name')}
          placeholder="Enter circle name"
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && (
          <p className="text-sm text-red-500" data-testid="circle-name-error">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* System Code */}
      <div className="space-y-2">
        <Label htmlFor="circle-systemCode">
          System Code <span className="text-red-500">*</span>
        </Label>
        <Input
          id="circle-systemCode"
          data-testid="circle-systemcode-input"
          {...register('systemCode')}
          placeholder="Enter unique system code"
          className={errors.systemCode ? 'border-red-500' : ''}
        />
        {errors.systemCode && (
          <p className="text-sm text-red-500" data-testid="circle-systemcode-error">
            {errors.systemCode.message}
          </p>
        )}
      </div>

      {/* Code */}
      <div className="space-y-2">
        <Label htmlFor="circle-code">Code</Label>
        <Input
          id="circle-code"
          data-testid="circle-code-input"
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
            data-testid="circle-discom-select"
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
                  data-testid={`circle-discom-option-${discom.id}`}
                >
                  {discom.name} ({discom.code || discom.systemCode})
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        {errors.discomId && (
          <p className="text-sm text-red-500" data-testid="circle-discom-error">
            {errors.discomId.message}
          </p>
        )}
      </div>

      {/* Zone */}
      <div className="space-y-2">
        <Label>
          Zone <span className="text-red-500">*</span>
        </Label>
        <Select
          value={selectedZoneId}
          onValueChange={(value) => setValue('zoneId', value)}
          disabled={!selectedDiscomId}
        >
          <SelectTrigger
            className={errors.zoneId ? 'border-red-500' : ''}
            data-testid="circle-zone-select"
          >
            <SelectValue
              placeholder={selectedDiscomId ? 'Select zone' : 'Select discom first'}
            />
          </SelectTrigger>
          <SelectContent>
            {filteredZones.map((zone) => (
              <SelectItem
                key={zone.id}
                value={zone.id}
                data-testid={`circle-zone-option-${zone.id}`}
              >
                {zone.name} ({zone.code || zone.systemCode})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.zoneId && (
          <p className="text-sm text-red-500" data-testid="circle-zone-error">
            {errors.zoneId.message}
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
          data-testid="circle-cancel-btn"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} data-testid="circle-submit-btn">
          {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {initialData ? 'Update' : 'Create'} Circle
        </Button>
      </div>
    </motion.form>
  );
}

export default CircleForm;