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
import { Feeder, Discom, SubDivision, FeederFormData } from '@/types/hierarchy.types';
import { voltageLevels } from '@/mocks/hierarchy.mock.service';

// Schema
const feederSchema = yup.object({
  name: yup.string().required('Feeder name is required'),
  code: yup.string().nullable().default(null),
  voltageLevel: yup.string().nullable().default(null),
  systemCode: yup.string().required('System code is required'),
  discomId: yup.string().required('Discom is required'),
  subDivisionId: yup.string().required('Sub-Division is required'),
});

interface FeederFormProps {
  initialData?: Feeder | null;
  discoms: Discom[];
  subDivisions: SubDivision[];
  onSubmit: (data: FeederFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function FeederForm({
  initialData,
  discoms,
  subDivisions,
  onSubmit,
  onCancel,
  isLoading = false,
}: FeederFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FeederFormData>({
    resolver: yupResolver(feederSchema),
    defaultValues: {
      name: initialData?.name || '',
      code: initialData?.code || '',
      systemCode: initialData?.systemCode || '',
      voltageLevel: initialData?.voltageLevel || '',
      discomId: initialData?.discomId || '',
      subDivisionId: initialData?.subDivisionId || '',
    },
  });

  const selectedDiscomId = watch('discomId');
  const selectedSubDivisionId = watch('subDivisionId');
  const selectedVoltageLevel = watch('voltageLevel');

  // Filter sub-divisions based on selected discom
  const filteredSubDivisions = subDivisions.filter((sd) => sd.discomId === selectedDiscomId);

  // Reset sub-division when discom changes
  useEffect(() => {
    if (selectedDiscomId && !filteredSubDivisions.find((sd) => sd.id === selectedSubDivisionId)) {
      setValue('subDivisionId', '');
    }
  }, [selectedDiscomId, filteredSubDivisions, selectedSubDivisionId, setValue]);

  const handleFormSubmit = async (data: FeederFormData) => {
    await onSubmit(data);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-4"
      data-testid="feeder-form"
    >
      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="feeder-name">
          Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="feeder-name"
          data-testid="feeder-name-input"
          {...register('name')}
          placeholder="Enter feeder name"
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && (
          <p className="text-sm text-red-500" data-testid="feeder-name-error">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* System Code */}
      <div className="space-y-2">
        <Label htmlFor="feeder-systemCode">
          System Code <span className="text-red-500">*</span>
        </Label>
        <Input
          id="feeder-systemCode"
          data-testid="feeder-systemcode-input"
          {...register('systemCode')}
          placeholder="Enter unique system code"
          className={errors.systemCode ? 'border-red-500' : ''}
        />
        {errors.systemCode && (
          <p className="text-sm text-red-500" data-testid="feeder-systemcode-error">
            {errors.systemCode.message}
          </p>
        )}
      </div>

      {/* Code */}
      <div className="space-y-2">
        <Label htmlFor="feeder-code">Code</Label>
        <Input
          id="feeder-code"
          data-testid="feeder-code-input"
          {...register('code')}
          placeholder="Enter code (optional)"
        />
      </div>

      {/* Voltage Level */}
      <div className="space-y-2">
        <Label>Voltage Level</Label>
        <Select
          value={selectedVoltageLevel || ''}
          onValueChange={(value) => setValue('voltageLevel', value)}
        >
          <SelectTrigger data-testid="feeder-voltage-select">
            <SelectValue placeholder="Select voltage level (optional)" />
          </SelectTrigger>
          <SelectContent>
            {voltageLevels.map((level) => (
              <SelectItem
                key={level}
                value={level}
                data-testid={`feeder-voltage-option-${level}`}
              >
                {level}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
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
            data-testid="feeder-discom-select"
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
                  data-testid={`feeder-discom-option-${discom.id}`}
                >
                  {discom.name} ({discom.code || discom.systemCode})
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        {errors.discomId && (
          <p className="text-sm text-red-500" data-testid="feeder-discom-error">
            {errors.discomId.message}
          </p>
        )}
      </div>

      {/* Sub-Division */}
      <div className="space-y-2">
        <Label>
          Sub-Division <span className="text-red-500">*</span>
        </Label>
        <Select
          value={selectedSubDivisionId}
          onValueChange={(value) => setValue('subDivisionId', value)}
          disabled={!selectedDiscomId}
        >
          <SelectTrigger
            className={errors.subDivisionId ? 'border-red-500' : ''}
            data-testid="feeder-subdivision-select"
          >
            <SelectValue
              placeholder={selectedDiscomId ? 'Select sub-division' : 'Select discom first'}
            />
          </SelectTrigger>
          <SelectContent>
            {filteredSubDivisions.map((subDivision) => (
              <SelectItem
                key={subDivision.id}
                value={subDivision.id}
                data-testid={`feeder-subdivision-option-${subDivision.id}`}
              >
                {subDivision.name} ({subDivision.code || subDivision.systemCode})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.subDivisionId && (
          <p className="text-sm text-red-500" data-testid="feeder-subdivision-error">
            {errors.subDivisionId.message}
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
          data-testid="feeder-cancel-btn"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} data-testid="feeder-submit-btn">
          {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {initialData ? 'Update' : 'Create'} Feeder
        </Button>
      </div>
    </motion.form>
  );
}

export default FeederForm;