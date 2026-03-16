// features/stores/components/forms/StoreForm.tsx

import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Form components
import { FormSection } from './FormSection';
import {
  TextField,
  SelectField,
  SwitchField,
  NumberField,
} from './FormFields';

// Hook & Types
import { useStoreForm } from '@/features/store-managment/hooks/useStoreForm';
import { Store, StoreFormValues } from '@/features/store-managment/stores.types';
import { STATUS_OPTIONS } from '@/features/store-managment/stores.config';

// ============================================
// Types
// ============================================
interface StoreFormProps {
  /** Initial store data for edit mode */
  initialData?: Store | null;
  /** Submit handler */
  onSubmit: (data: StoreFormValues) => Promise<void>;
  /** Cancel handler */
  onCancel: () => void;
  /** External loading state */
  isLoading?: boolean;
}

// ============================================
// Animation Variants
// ============================================
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

// ============================================
// Component
// ============================================
export function StoreForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}: StoreFormProps) {
  // ============================================
  // Form Hook
  // ============================================
  const {
    register,
    handleSubmit,
    control,
    errors,
    isSubmitting,
    isEditMode,
    lookupData,
    lookupLoading,
  } = useStoreForm({
    initialData,
    fetchLookupsOnMount: true,
  });

  // ============================================
  // Submit Handler
  // ============================================
  const handleFormSubmit = async (data: StoreFormValues) => {
    await onSubmit(data);
  };

  // ============================================
  // Computed
  // ============================================
  const isFormLoading = isLoading || isSubmitting;

  // ============================================
  // Render
  // ============================================
  return (
    <motion.form
      onSubmit={handleSubmit(handleFormSubmit)}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
      data-testid="store-form"
    >
      {/* ==================== Basic Information ==================== */}
      <FormSection title="Basic Information" variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <TextField
            id="name"
            label="Store Name"
            placeholder="Enter store name"
            required
            register={register}
            error={errors.name}
          />
          
          {/* <TextField
            id="code"
            label="Store Code"
            placeholder="e.g., WH-001"
            required
            register={register}
            error={errors.code}
            disabled={false}
          /> */}
          
          <TextField
            id="contactNumber"
            label="Contact Number"
            placeholder="+1-555-0100"
            type="tel"
            register={register}
            error={errors.contactNumber}
          />
          
          <TextField
            id="address"
            label="Address"
            placeholder="Enter address"
            register={register}
            error={errors.address}
          />
        </div>
      </FormSection>

      {/* ==================== Location Details ==================== */}
      <FormSection title="Location Details" variants={itemVariants}>
        <TextField
          id="location"
          label="Full Address / Description"
          placeholder="Enter full address or location description"
          register={register}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <NumberField
            id="latitude"
            label="Latitude"
            placeholder="-90 to 90"
            min={-90}
            max={90}
            register={register}
            error={errors.latitude}
          />
          
          <NumberField
            id="longitude"
            label="Longitude"
            placeholder="-180 to 180"
            min={-180}
            max={180}
            register={register}
            error={errors.longitude}
          />
        </div>
      </FormSection>

      {/* ==================== Organization Hierarchy ==================== */}
      <FormSection title="Organization Hierarchy" variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectField
            id="manager_id"
            label="Manager"
            placeholder="Select manager"
            options={lookupData.managers}
            control={control}
            loading={lookupLoading.managers}
            error={errors.manager_id}
          />
          
          <SelectField
            id="zone_id"
            label="Zone"
            placeholder="Select zone"
            options={lookupData.zones}
            control={control}
            loading={lookupLoading.zones}
            error={errors.zone_id}
          />
          
          <SelectField
            id="circle_id"
            label="Circle"
            placeholder="Select circle"
            options={lookupData.circles}
            control={control}
            loading={lookupLoading.circles}
            error={errors.circle_id}
          />
          
          <SelectField
            id="division_id"
            label="Division"
            placeholder="Select division"
            options={lookupData.divisions}
            control={control}
            loading={lookupLoading.divisions}
            error={errors.division_id}
          />
          
          <SelectField
            id="sub_division_id"
            label="Sub-Division"
            placeholder="Select sub-division"
            options={lookupData.subDivisions}
            control={control}
            loading={lookupLoading.subDivisions}
            error={errors.sub_division_id}
          />
          
          <SelectField
            id="feeder_id"
            label="Feeer"
            placeholder="Select feeder"
            options={lookupData.feeders}
            control={control}
            loading={lookupLoading.feeders}
            error={errors.feeder_id}
          />
        </div>
      </FormSection>

      {/* ==================== Store Configuration ==================== */}
      <FormSection title="Store Configuration" variants={itemVariants}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <SelectField
            id="store_type"
            label="Store Type"
            placeholder="Select store type"
            options={lookupData.storeTypes}
            control={control}
            error={errors.store_type}
          />
          
          <NumberField
            id="capacity_units"
            label="Capacity (Units)"
            placeholder="Max items storable"
            min={0}
            step={1}
            register={register}
            error={errors.capacity_units}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <SwitchField
            id="isVirtualStore"
            label="Virtual Store"
            control={control}
          />
          
        </div>

        <SelectField
          id="status"
          label="Status"
          placeholder="Select status"
          options={STATUS_OPTIONS}
          control={control}
          error={errors.status}
          className="md:w-1/2"
        />
      </FormSection>

      {/* ==================== Form Actions ==================== */}
      <motion.div
        variants={itemVariants}
        className="flex justify-end space-x-3 pt-4 border-t border-border"
      >
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isFormLoading}
        >
          Cancel
        </Button>
        
        <Button type="submit" disabled={isFormLoading}>
          {isFormLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              {isEditMode ? 'Updating...' : 'Creating...'}
            </>
          ) : isEditMode ? (
            'Update Store'
          ) : (
            'Create Store'
          )}
        </Button>
      </motion.div>
    </motion.form>
  );
}

export default StoreForm;