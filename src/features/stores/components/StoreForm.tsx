import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { StoreFormData, STORE_TYPES } from '@/types/store.types';
import {
  mockManagers,
  mockSubStations,
} from '@/mocks/store.mock.service';
import {
  mockZones,
  mockCircles,
  mockDivisions,
  mockSubDivisions,
} from '@/mocks/hierarchy.mock.service';

// Schema
const storeSchema = yup.object({
  name: yup
    .string()
    .required('Store name is required')
    .min(3, 'Store name must be at least 3 characters')
    .max(255, 'Store name must not exceed 255 characters'),
  code: yup
    .string()
    .required('Store code is required')
    .max(50, 'Store code must not exceed 50 characters')
    .matches(
      /^[A-Za-z0-9-_]+$/,
      'Store code can only contain letters, numbers, hyphens and underscores'
    ),
  location: yup.string().optional(),
  latitude: yup
    .number()
    .transform((value, originalValue) => (originalValue === '' ? undefined : value))
    .nullable()
    .optional()
    .min(-90, 'Latitude must be between -90 and 90')
    .max(90, 'Latitude must be between -90 and 90'),
  longitude: yup
    .number()
    .transform((value, originalValue) => (originalValue === '' ? undefined : value))
    .nullable()
    .optional()
    .min(-180, 'Longitude must be between -180 and 180')
    .max(180, 'Longitude must be between -180 and 180'),
  manager_id: yup.string().optional(),
  zone_id: yup.string().optional(),
  circle_id: yup.string().optional(),
  division_id: yup.string().optional(),
  sub_division_id: yup.string().optional(),
  sub_station_id: yup.string().optional(),
  store_type: yup.string().optional(),
  capacity_units: yup
    .number()
    .transform((value, originalValue) => (originalValue === '' ? undefined : value))
    .nullable()
    .optional()
    .min(0, 'Capacity must be a positive number')
    .integer('Capacity must be a whole number'),
  is_active: yup.boolean().default(true),
});

interface StoreFormProps {
  initialData?: StoreFormData | null;
  onSubmit: (data: StoreFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

export function StoreForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading,
}: StoreFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<StoreFormData>({
    resolver: yupResolver(storeSchema) as any,
    defaultValues: {
      name: initialData?.name || '',
      code: initialData?.code || '',
      location: initialData?.location || '',
      latitude: initialData?.latitude,
      longitude: initialData?.longitude,
      manager_id: initialData?.manager_id || '',
      zone_id: initialData?.zone_id || '',
      circle_id: initialData?.circle_id || '',
      division_id: initialData?.division_id || '',
      sub_division_id: initialData?.sub_division_id || '',
      sub_station_id: initialData?.sub_station_id || '',
      store_type: initialData?.store_type || '',
      capacity_units: initialData?.capacity_units,
      is_active: initialData?.is_active ?? true,
    },
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
      data-testid="store-form"
    >
      {/* Basic Information */}
      <motion.div variants={itemVariants} className="space-y-4">
        <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] border-b border-[hsl(var(--border))] pb-2">
          Basic Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="store-name">Store Name *</Label>
            <Input
              id="store-name"
              data-testid="store-name-input"
              placeholder="Enter store name"
              {...register('name')}
              className={errors.name ? 'border-red-500' : ''}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="store-code">Store Code *</Label>
            <Input
              id="store-code"
              data-testid="store-code-input"
              placeholder="e.g., WH-001"
              {...register('code')}
              className={errors.code ? 'border-red-500' : ''}
            />
            {errors.code && (
              <p className="text-sm text-red-500">{errors.code.message}</p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Location Information */}
      <motion.div variants={itemVariants} className="space-y-4">
        <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] border-b border-[hsl(var(--border))] pb-2">
          Location Details
        </h3>
        <div className="space-y-2">
          <Label htmlFor="store-location">Address</Label>
          <Input
            id="store-location"
            data-testid="store-location-input"
            placeholder="Enter full address"
            {...register('location')}
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="store-latitude">Latitude</Label>
            <Input
              id="store-latitude"
              data-testid="store-latitude-input"
              type="number"
              step="any"
              placeholder="-90 to 90"
              {...register('latitude')}
              className={errors.latitude ? 'border-red-500' : ''}
            />
            {errors.latitude && (
              <p className="text-sm text-red-500">{errors.latitude.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="store-longitude">Longitude</Label>
            <Input
              id="store-longitude"
              data-testid="store-longitude-input"
              type="number"
              step="any"
              placeholder="-180 to 180"
              {...register('longitude')}
              className={errors.longitude ? 'border-red-500' : ''}
            />
            {errors.longitude && (
              <p className="text-sm text-red-500">{errors.longitude.message}</p>
            )}
          </div>
        </div>
      </motion.div>

      {/* Organization Hierarchy */}
      <motion.div variants={itemVariants} className="space-y-4">
        <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] border-b border-[hsl(var(--border))] pb-2">
          Organization Hierarchy
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Manager</Label>
            <Controller
              name="manager_id"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger data-testid="store-manager-select">
                    <SelectValue placeholder="Select manager" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockManagers.map((manager) => (
                      <SelectItem key={manager.id} value={manager.id}>
                        {manager.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-2">
            <Label>Zone</Label>
            <Controller
              name="zone_id"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger data-testid="store-zone-select">
                    <SelectValue placeholder="Select zone" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockZones.map((zone) => (
                      <SelectItem key={zone.id} value={zone.id}>
                        {zone.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-2">
            <Label>Circle</Label>
            <Controller
              name="circle_id"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger data-testid="store-circle-select">
                    <SelectValue placeholder="Select circle" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockCircles.map((circle) => (
                      <SelectItem key={circle.id} value={circle.id}>
                        {circle.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-2">
            <Label>Division</Label>
            <Controller
              name="division_id"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger data-testid="store-division-select">
                    <SelectValue placeholder="Select division" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockDivisions.map((division) => (
                      <SelectItem key={division.id} value={division.id}>
                        {division.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-2">
            <Label>Sub-Division</Label>
            <Controller
              name="sub_division_id"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger data-testid="store-subdivision-select">
                    <SelectValue placeholder="Select sub-division" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockSubDivisions.map((subDivision) => (
                      <SelectItem key={subDivision.id} value={subDivision.id}>
                        {subDivision.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-2">
            <Label>Sub-Station</Label>
            <Controller
              name="sub_station_id"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger data-testid="store-substation-select">
                    <SelectValue placeholder="Select sub-station" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockSubStations.map((subStation) => (
                      <SelectItem key={subStation.id} value={subStation.id}>
                        {subStation.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        </div>
      </motion.div>

      {/* Store Configuration */}
      <motion.div variants={itemVariants} className="space-y-4">
        <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] border-b border-[hsl(var(--border))] pb-2">
          Store Configuration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Store Type</Label>
            <Controller
              name="store_type"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger data-testid="store-type-select">
                    <SelectValue placeholder="Select store type" />
                  </SelectTrigger>
                  <SelectContent>
                    {STORE_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="store-capacity">Capacity (Units)</Label>
            <Input
              id="store-capacity"
              data-testid="store-capacity-input"
              type="number"
              placeholder="Max transformers storable"
              {...register('capacity_units')}
              className={errors.capacity_units ? 'border-red-500' : ''}
            />
            {errors.capacity_units && (
              <p className="text-sm text-red-500">{errors.capacity_units.message}</p>
            )}
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <Controller
            name="is_active"
            control={control}
            render={({ field }) => (
              <Switch
                id="store-is_active"
                data-testid="store-active-switch"
                checked={field.value}
                onCheckedChange={field.onChange}
              />
            )}
          />
          <Label htmlFor="store-is_active" className="cursor-pointer">
            Active Store
          </Label>
        </div>
      </motion.div>

      {/* Form Actions */}
      <motion.div
        variants={itemVariants}
        className="flex justify-end space-x-3 pt-4 border-t border-[hsl(var(--border))]"
      >
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-testid="store-cancel-btn"
        >
          Cancel
        </Button>
        <Button type="submit" disabled={isLoading} data-testid="store-submit-btn">
          {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {initialData ? 'Update Store' : 'Create Store'}
        </Button>
      </motion.div>
    </motion.form>
  );
}

export default StoreForm;