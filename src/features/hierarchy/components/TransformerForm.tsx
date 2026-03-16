import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import dayjs from 'dayjs';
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
import { Transformer, Discom, Feeder, TransformerFormData } from '@/types/hierarchy.types';
import { Store } from '@/types/store.types';
import {
  coolingTypes,
  insulationClasses,
  vectorGroups,
} from '@/mocks/hierarchy.mock.service';

// Schema
const transformerSchema = yup.object({
  name: yup.string().required('Transformer name is required'),
  code: yup.string().nullable().default(null),
  systemCode: yup.string().required('System code is required'),
  discomId: yup.string().required('Discom is required'),
  feederId: yup.string().required('Feeder is required'),
  capacity: yup.string().nullable().default(null),
  serialNumber: yup.string().nullable().default(null),
  modelNumber: yup.string().nullable().default(null),
  health: yup.number().nullable().min(0).max(100).default(null),
  warrantyExpiry: yup.string().nullable().default(null),
  ratedCapacity: yup.string().nullable().default(null),
  primaryVoltage: yup.string().nullable().default(null),
  secondaryVoltage: yup.string().nullable().default(null),
  frequency: yup.string().nullable().default(null),
  coolingType: yup.string().nullable().default(null),
  insulationClass: yup.string().nullable().default(null),
  vectorGroup: yup.string().nullable().default(null),
  blockchainId: yup.string().nullable().default(null),
  warehouseId: yup.string().nullable().default(null),
});

interface TransformerFormProps {
  initialData?: Transformer | null;
  discoms: Discom[];
  feeders: Feeder[];
  warehouses?: Store[];
  onSubmit: (data: TransformerFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

export function TransformerForm({
  initialData,
  discoms,
  feeders,
  warehouses = [],
  onSubmit,
  onCancel,
  isLoading = false,
}: TransformerFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<TransformerFormData>({
    resolver: yupResolver(transformerSchema),
    defaultValues: {
      name: initialData?.name || '',
      code: initialData?.code || '',
      systemCode: initialData?.systemCode || '',
      discomId: initialData?.discomId || '',
      feederId: initialData?.feederId || '',
      capacity: initialData?.capacity || '',
      serialNumber: initialData?.serialNumber || '',
      modelNumber: initialData?.modelNumber || '',
      health: initialData?.health || null,
      warrantyExpiry: initialData?.warrantyExpiry
        ? dayjs(initialData.warrantyExpiry).format('YYYY-MM-DD')
        : '',
      ratedCapacity: initialData?.ratedCapacity || '',
      primaryVoltage: initialData?.primaryVoltage || '',
      secondaryVoltage: initialData?.secondaryVoltage || '',
      frequency: initialData?.frequency || '50Hz',
      coolingType: initialData?.coolingType || '',
      insulationClass: initialData?.insulationClass || '',
      vectorGroup: initialData?.vectorGroup || '',
      blockchainId: initialData?.blockchainId || '',
      warehouseId: initialData?.warehouseId || '',
    },
  });

  const selectedDiscomId = watch('discomId');
  const selectedFeederId = watch('feederId');
  const selectedCoolingType = watch('coolingType');
  const selectedInsulationClass = watch('insulationClass');
  const selectedVectorGroup = watch('vectorGroup');
  const selectedWarehouseId = watch('warehouseId');

  // Filter feeders based on selected discom
  const filteredFeeders = feeders.filter((f) => f.discomId === selectedDiscomId);

  // Reset feeder when discom changes
  useEffect(() => {
    if (selectedDiscomId && !filteredFeeders.find((f) => f.id === selectedFeederId)) {
      setValue('feederId', '');
    }
  }, [selectedDiscomId, filteredFeeders, selectedFeederId, setValue]);

  const handleFormSubmit = async (data: TransformerFormData) => {
    await onSubmit(data);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-4 max-h-[70vh] overflow-y-auto pr-2"
      data-testid="transformer-form"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Name */}
        <div className="space-y-2">
          <Label htmlFor="transformer-name">
            Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="transformer-name"
            data-testid="transformer-name-input"
            {...register('name')}
            placeholder="Enter transformer name"
            className={errors.name ? 'border-red-500' : ''}
          />
          {errors.name && (
            <p className="text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>

        {/* System Code */}
        <div className="space-y-2">
          <Label htmlFor="transformer-systemCode">
            System Code <span className="text-red-500">*</span>
          </Label>
          <Input
            id="transformer-systemCode"
            data-testid="transformer-systemcode-input"
            {...register('systemCode')}
            placeholder="Enter unique system code"
            className={errors.systemCode ? 'border-red-500' : ''}
          />
          {errors.systemCode && (
            <p className="text-sm text-red-500">{errors.systemCode.message}</p>
          )}
        </div>

        {/* Code */}
        <div className="space-y-2">
          <Label htmlFor="transformer-code">Code</Label>
          <Input
            id="transformer-code"
            data-testid="transformer-code-input"
            {...register('code')}
            placeholder="Enter code (optional)"
          />
        </div>

        {/* Serial Number */}
        <div className="space-y-2">
          <Label htmlFor="transformer-serialNumber">Serial Number</Label>
          <Input
            id="transformer-serialNumber"
            data-testid="transformer-serial-input"
            {...register('serialNumber')}
            placeholder="Enter serial number"
          />
        </div>

        {/* Model Number */}
        <div className="space-y-2">
          <Label htmlFor="transformer-modelNumber">Model Number</Label>
          <Input
            id="transformer-modelNumber"
            data-testid="transformer-model-input"
            {...register('modelNumber')}
            placeholder="Enter model number"
          />
        </div>

        {/* Capacity */}
        <div className="space-y-2">
          <Label htmlFor="transformer-capacity">Capacity</Label>
          <Input
            id="transformer-capacity"
            data-testid="transformer-capacity-input"
            {...register('capacity')}
            placeholder="e.g., 100KVA"
          />
        </div>

        {/* Rated Capacity */}
        <div className="space-y-2">
          <Label htmlFor="transformer-ratedCapacity">Rated Capacity</Label>
          <Input
            id="transformer-ratedCapacity"
            data-testid="transformer-rated-capacity-input"
            {...register('ratedCapacity')}
            placeholder="e.g., 100KVA"
          />
        </div>

        {/* Health */}
        <div className="space-y-2">
          <Label htmlFor="transformer-health">Health Score (%)</Label>
          <Input
            id="transformer-health"
            data-testid="transformer-health-input"
            type="number"
            min={0}
            max={100}
            {...register('health')}
            placeholder="0-100"
            className={errors.health ? 'border-red-500' : ''}
          />
          {errors.health && (
            <p className="text-sm text-red-500">{errors.health.message}</p>
          )}
        </div>

        {/* Primary Voltage */}
        <div className="space-y-2">
          <Label htmlFor="transformer-primaryVoltage">Primary Voltage</Label>
          <Input
            id="transformer-primaryVoltage"
            data-testid="transformer-primary-voltage-input"
            {...register('primaryVoltage')}
            placeholder="e.g., 11KV"
          />
        </div>

        {/* Secondary Voltage */}
        <div className="space-y-2">
          <Label htmlFor="transformer-secondaryVoltage">Secondary Voltage</Label>
          <Input
            id="transformer-secondaryVoltage"
            data-testid="transformer-secondary-voltage-input"
            {...register('secondaryVoltage')}
            placeholder="e.g., 415V"
          />
        </div>

        {/* Frequency */}
        <div className="space-y-2">
          <Label htmlFor="transformer-frequency">Frequency</Label>
          <Input
            id="transformer-frequency"
            data-testid="transformer-frequency-input"
            {...register('frequency')}
            placeholder="e.g., 50Hz"
          />
        </div>

        {/* Warranty Expiry */}
        <div className="space-y-2">
          <Label htmlFor="transformer-warrantyExpiry">Warranty Expiry</Label>
          <Input
            id="transformer-warrantyExpiry"
            data-testid="transformer-warranty-input"
            type="date"
            {...register('warrantyExpiry')}
          />
        </div>

        {/* Cooling Type */}
        <div className="space-y-2">
          <Label>Cooling Type</Label>
          <Select
            value={selectedCoolingType || ''}
            onValueChange={(value) => setValue('coolingType', value)}
          >
            <SelectTrigger data-testid="transformer-cooling-select">
              <SelectValue placeholder="Select cooling type" />
            </SelectTrigger>
            <SelectContent>
              {coolingTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Insulation Class */}
        <div className="space-y-2">
          <Label>Insulation Class</Label>
          <Select
            value={selectedInsulationClass || ''}
            onValueChange={(value) => setValue('insulationClass', value)}
          >
            <SelectTrigger data-testid="transformer-insulation-select">
              <SelectValue placeholder="Select insulation class" />
            </SelectTrigger>
            <SelectContent>
              {insulationClasses.map((cls) => (
                <SelectItem key={cls} value={cls}>
                  Class {cls}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Vector Group */}
        <div className="space-y-2">
          <Label>Vector Group</Label>
          <Select
            value={selectedVectorGroup || ''}
            onValueChange={(value) => setValue('vectorGroup', value)}
          >
            <SelectTrigger data-testid="transformer-vector-select">
              <SelectValue placeholder="Select vector group" />
            </SelectTrigger>
            <SelectContent>
              {vectorGroups.map((group) => (
                <SelectItem key={group} value={group}>
                  {group}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Blockchain ID */}
        <div className="space-y-2">
          <Label htmlFor="transformer-blockchainId">Blockchain ID</Label>
          <Input
            id="transformer-blockchainId"
            data-testid="transformer-blockchain-input"
            {...register('blockchainId')}
            placeholder="Enter blockchain ID"
          />
        </div>
      </div>

      {/* Hierarchy Selection */}
      <div className="border-t pt-4 mt-4">
        <h3 className="text-sm font-medium mb-4">Hierarchy Assignment</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                data-testid="transformer-discom-select"
              >
                <SelectValue placeholder="Select discom" />
              </SelectTrigger>
              <SelectContent>
                {discoms
                  .filter((d) => d.isActive)
                  .map((discom) => (
                    <SelectItem key={discom.id} value={discom.id}>
                      {discom.name} ({discom.code || discom.systemCode})
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
            {errors.discomId && (
              <p className="text-sm text-red-500">{errors.discomId.message}</p>
            )}
          </div>

          {/* Feeder */}
          <div className="space-y-2">
            <Label>
              Feeder <span className="text-red-500">*</span>
            </Label>
            <Select
              value={selectedFeederId}
              onValueChange={(value) => setValue('feederId', value)}
              disabled={!selectedDiscomId}
            >
              <SelectTrigger
                className={errors.feederId ? 'border-red-500' : ''}
                data-testid="transformer-feeder-select"
              >
                <SelectValue
                  placeholder={selectedDiscomId ? 'Select feeder' : 'Select discom first'}
                />
              </SelectTrigger>
              <SelectContent>
                {filteredFeeders.map((feeder) => (
                  <SelectItem key={feeder.id} value={feeder.id}>
                    {feeder.name} ({feeder.voltageLevel || feeder.systemCode})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.feederId && (
              <p className="text-sm text-red-500">{errors.feederId.message}</p>
            )}
          </div>

          {/* Warehouse Assignment */}
          <div className="space-y-2 md:col-span-2">
            <Label>Store/Warehouse (Optional)</Label>
            <Select
              value={selectedWarehouseId || ''}
              onValueChange={(value) => setValue('warehouseId', value)}
            >
              <SelectTrigger data-testid="transformer-warehouse-select">
                <SelectValue placeholder="Select warehouse to assign" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">None</SelectItem>
                {warehouses
                  .filter((w) => w.is_active)
                  .map((warehouse) => (
                    <SelectItem key={warehouse.id} value={warehouse.id}>
                      {warehouse.name} ({warehouse.code})
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-2 pt-4 border-t border-[hsl(var(--border))]">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          data-testid="transformer-cancel-btn"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} data-testid="transformer-submit-btn">
          {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {initialData ? 'Update' : 'Create'} Transformer
        </Button>
      </div>
    </motion.form>
  );
}

export default TransformerForm;