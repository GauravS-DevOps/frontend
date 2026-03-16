// features/stores/components/modals/CreateStoreModal.tsx

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { StoreForm } from '../StoreForm';
import { Store, StoreFormValues } from '../../stores.types';
import ComponentErrorBoundary from '@/components/ui/custom/ComponentErrorBoundary';
import { ApiError } from '@/types/api.types';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

interface CreateStoreModalProps {
  isOpen: boolean;
  store?: Store | null;
  onClose: () => void;
  onSubmit: (data: StoreFormValues) => Promise<void>;
  isLoading?: boolean;
  error?: ApiError | null;
  onRetry?: () => void;
}

export function CreateStoreModal({
  isOpen,
  store,
  onClose,
  onSubmit,
  isLoading = false,
  error = null,
  onRetry,
}: CreateStoreModalProps) {

  console.log({error});
  

  const isEditMode = !!store;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEditMode ? 'Edit Store' : 'Create New Store'}
          </DialogTitle>
          <DialogDescription>
            {isEditMode
              ? 'Update the store details below.'
              : 'Fill in the details below to add a new store to the system.'}
          </DialogDescription>
        </DialogHeader>

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              {error.message || 'Something went wrong. Please try again.'}
              {onRetry && (
                <button
                  onClick={onRetry}
                  className="ml-2 underline hover:no-underline"
                >
                  Retry
                </button>
              )}
            </AlertDescription>
          </Alert>
        )}

        <StoreForm
          initialData={store}
          onSubmit={onSubmit}
          onCancel={onClose}
        />



      </DialogContent>
    </Dialog>
  );
}

export default CreateStoreModal;