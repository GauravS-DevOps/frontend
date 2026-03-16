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
import { Division, Discom, Circle, DivisionFormData } from '@/types/hierarchy.types';

// Schema
const divisionSchema = yup.object({
  name: yup.string().required('Division name is required'),
  code: yup.string().nullable().default(null),
  systemCode: yup.string().required('System code is required'),
  discomId: yup.string().required('Discom is required'),
  circleId: yup.string().required('Circle is required'),
});

interface DivisionFormProps {
  initialData?: Division | null;
  discoms: Discom[];
  circles: Circle[];
  onSubmit: (data: DivisionFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function DivisionForm({
  initialData,
  discoms,
  circles,
  onSubmit,
  onCancel,
  isLoading = false,
}: DivisionFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<DivisionFormData>({
    resolver: yupResolver(divisionSchema),
    defaultValues: {
      name: initialData?.name || '',
      code: initialData?.code || '',
      systemCode: initialData?.systemCode || '',
      discomId: initialData?.discomId || '',
      circleId: initialData?.circleId || '',
    },
  });

  const selectedDiscomId = watch('discomId');
  const selectedCircleId = watch('circleId');

  // Filter circles based on selected discom
  const filteredCircles = circles.filter((c) => c.discomId === selectedDiscomId);

  // Reset circle when discom changes
  useEffect(() => {
    if (selectedDiscomId && !filteredCircles.find((c) => c.id === selectedCircleId)) {
      setValue('circleId', '');
    }
  }, [selectedDiscomId, filteredCircles, selectedCircleId, setValue]);

  const handleFormSubmit = async (data: DivisionFormData) => {
    await onSubmit(data);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-4"
      data-testid="division-form"
    >
      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="division-name">
          Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="division-name"
          data-testid="division-name-input"
          {...register('name')}
          placeholder="Enter division name"
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && (
          <p className="text-sm text-red-500" data-testid="division-name-error">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* System Code */}
      <div className="space-y-2">
        <Label htmlFor="division-systemCode">
          System Code <span className="text-red-500">*</span>
        </Label>
        <Input
          id="division-systemCode"
          data-testid="division-systemcode-input"
          {...register('systemCode')}
          placeholder="Enter unique system code"
          className={errors.systemCode ? 'border-red-500' : ''}
        />
        {errors.systemCode && (
          <p className="text-sm text-red-500" data-testid="division-systemcode-error">
            {errors.systemCode.message}
          </p>
        )}
      </div>

      {/* Code */}
      <div className="space-y-2">
        <Label htmlFor="division-code">Code</Label>
        <Input
          id="division-code"
          data-testid="division-code-input"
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
            data-testid="division-discom-select"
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
                  data-testid={`division-discom-option-${discom.id}`}
                >
                  {discom.name} ({discom.code || discom.systemCode})
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        {errors.discomId && (
          <p className="text-sm text-red-500" data-testid="division-discom-error">
            {errors.discomId.message}
          </p>
        )}
      </div>

      {/* Circle */}
      <div className="space-y-2">
        <Label>
          Circle <span className="text-red-500">*</span>
        </Label>
        <Select
          value={selectedCircleId}
          onValueChange={(value) => setValue('circleId', value)}
          disabled={!selectedDiscomId}
        >
          <SelectTrigger
            className={errors.circleId ? 'border-red-500' : ''}
            data-testid="division-circle-select"
          >
            <SelectValue
              placeholder={selectedDiscomId ? 'Select circle' : 'Select discom first'}
            />
          </SelectTrigger>
          <SelectContent>
            {filteredCircles.map((circle) => (
              <SelectItem
                key={circle.id}
                value={circle.id}
                data-testid={`division-circle-option-${circle.id}`}
              >
                {circle.name} ({circle.code || circle.systemCode})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.circleId && (
          <p className="text-sm text-red-500" data-testid="division-circle-error">
            {errors.circleId.message}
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
          data-testid="division-cancel-btn"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} data-testid="division-submit-btn">
          {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {initialData ? 'Update' : 'Create'} Division
        </Button>
      </div>
    </motion.form>
  );
}

export default DivisionForm;