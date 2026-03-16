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
import { SubDivision, Discom, Division, SubDivisionFormData } from '@/types/hierarchy.types';

// Schema
const subDivisionSchema = yup.object({
  name: yup.string().required('Sub-Division name is required'),
  code: yup.string().nullable().default(null),
  systemCode: yup.string().required('System code is required'),
  discomId: yup.string().required('Discom is required'),
  divisionId: yup.string().required('Division is required'),
});

interface SubDivisionFormProps {
  initialData?: SubDivision | null;
  discoms: Discom[];
  divisions: Division[];
  onSubmit: (data: SubDivisionFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function SubDivisionForm({
  initialData,
  discoms,
  divisions,
  onSubmit,
  onCancel,
  isLoading = false,
}: SubDivisionFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SubDivisionFormData>({
    resolver: yupResolver(subDivisionSchema),
    defaultValues: {
      name: initialData?.name || '',
      code: initialData?.code || '',
      systemCode: initialData?.systemCode || '',
      discomId: initialData?.discomId || '',
      divisionId: initialData?.divisionId || '',
    },
  });

  const selectedDiscomId = watch('discomId');
  const selectedDivisionId = watch('divisionId');

  // Filter divisions based on selected discom
  const filteredDivisions = divisions.filter((d) => d.discomId === selectedDiscomId);

  // Reset division when discom changes
  useEffect(() => {
    if (selectedDiscomId && !filteredDivisions.find((d) => d.id === selectedDivisionId)) {
      setValue('divisionId', '');
    }
  }, [selectedDiscomId, filteredDivisions, selectedDivisionId, setValue]);

  const handleFormSubmit = async (data: SubDivisionFormData) => {
    await onSubmit(data);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-4"
      data-testid="subdivision-form"
    >
      {/* Name */}
      <div className="space-y-2">
        <Label htmlFor="subdivision-name">
          Name <span className="text-red-500">*</span>
        </Label>
        <Input
          id="subdivision-name"
          data-testid="subdivision-name-input"
          {...register('name')}
          placeholder="Enter sub-division name"
          className={errors.name ? 'border-red-500' : ''}
        />
        {errors.name && (
          <p className="text-sm text-red-500" data-testid="subdivision-name-error">
            {errors.name.message}
          </p>
        )}
      </div>

      {/* System Code */}
      <div className="space-y-2">
        <Label htmlFor="subdivision-systemCode">
          System Code <span className="text-red-500">*</span>
        </Label>
        <Input
          id="subdivision-systemCode"
          data-testid="subdivision-systemcode-input"
          {...register('systemCode')}
          placeholder="Enter unique system code"
          className={errors.systemCode ? 'border-red-500' : ''}
        />
        {errors.systemCode && (
          <p className="text-sm text-red-500" data-testid="subdivision-systemcode-error">
            {errors.systemCode.message}
          </p>
        )}
      </div>

      {/* Code */}
      <div className="space-y-2">
        <Label htmlFor="subdivision-code">Code</Label>
        <Input
          id="subdivision-code"
          data-testid="subdivision-code-input"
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
            data-testid="subdivision-discom-select"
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
                  data-testid={`subdivision-discom-option-${discom.id}`}
                >
                  {discom.name} ({discom.code || discom.systemCode})
                </SelectItem>
              ))}
          </SelectContent>
        </Select>
        {errors.discomId && (
          <p className="text-sm text-red-500" data-testid="subdivision-discom-error">
            {errors.discomId.message}
          </p>
        )}
      </div>

      {/* Division */}
      <div className="space-y-2">
        <Label>
          Division <span className="text-red-500">*</span>
        </Label>
        <Select
          value={selectedDivisionId}
          onValueChange={(value) => setValue('divisionId', value)}
          disabled={!selectedDiscomId}
        >
          <SelectTrigger
            className={errors.divisionId ? 'border-red-500' : ''}
            data-testid="subdivision-division-select"
          >
            <SelectValue
              placeholder={selectedDiscomId ? 'Select division' : 'Select discom first'}
            />
          </SelectTrigger>
          <SelectContent>
            {filteredDivisions.map((division) => (
              <SelectItem
                key={division.id}
                value={division.id}
                data-testid={`subdivision-division-option-${division.id}`}
              >
                {division.name} ({division.code || division.systemCode})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.divisionId && (
          <p className="text-sm text-red-500" data-testid="subdivision-division-error">
            {errors.divisionId.message}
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
          data-testid="subdivision-cancel-btn"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} data-testid="subdivision-submit-btn">
          {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {initialData ? 'Update' : 'Create'} Sub-Division
        </Button>
      </div>
    </motion.form>
  );
}

export default SubDivisionForm;