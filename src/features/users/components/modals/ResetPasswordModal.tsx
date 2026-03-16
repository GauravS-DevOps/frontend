// features/users/components/modals/ResetPasswordModal.tsx

import { useState, useCallback } from 'react';
import { KeyRound, Loader2, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { User } from '../../users.types';

interface ResetPasswordModalProps {
  isOpen: boolean;
  user: User | null;
  onClose: () => void;
  onConfirm: () => Promise<{ success: boolean; message?: string }>;
  loading?: boolean;
}

export function ResetPasswordModal({
  isOpen,
  user,
  onClose,
  onConfirm,
  loading = false,
}: ResetPasswordModalProps) {
  const [isResetting, setIsResetting] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message?: string } | null>(null);

  const handleConfirm = useCallback(async () => {
    setIsResetting(true);
    setResult(null);
    try {
      const response = await onConfirm();
      setResult(response);
      if (response.success) {
        // Auto close after 2 seconds on success
        setTimeout(() => {
          onClose();
          setResult(null);
        }, 2000);
      }
    } catch (error) {
      setResult({ success: false, message: 'Failed to send reset email' });
    } finally {
      setIsResetting(false);
    }
  }, [onConfirm, onClose]);

  const handleClose = useCallback(() => {
    setResult(null);
    onClose();
  }, [onClose]);

  const isLoading = loading || isResetting;

  if (!user) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent
        className="sm:max-w-[400px]"
        data-testid="reset-password-modal"
      >
        <DialogHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full">
              <KeyRound className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <DialogTitle data-testid="reset-password-modal-title">
            Reset Password?
          </DialogTitle>
          <DialogDescription
            className="text-center"
            data-testid="reset-password-modal-description"
          >
            Send a password reset email to{' '}
            <strong className="text-foreground">{user.email}</strong>?
          </DialogDescription>
        </DialogHeader>

        {/* Result message */}
        {result && (
          <div
            className={`p-3 rounded-lg text-center text-sm ${
              result.success
                ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
            }`}
            data-testid="reset-password-result"
          >
            {result.success ? (
              <div className="flex items-center justify-center gap-2">
                <Mail className="h-4 w-4" />
                <span>{result.message || 'Reset email sent successfully!'}</span>
              </div>
            ) : (
              <span>{result.message}</span>
            )}
          </div>
        )}

        {!result && (
          <DialogFooter className="sm:justify-center gap-3 mt-4">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={isLoading}
              data-testid="cancel-reset-password-btn"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirm}
              disabled={isLoading}
              data-testid="confirm-reset-password-btn"
            >
              {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              Send Reset Email
            </Button>
          </DialogFooter>
        )}

        {result?.success && (
          <DialogFooter className="sm:justify-center mt-4">
            <Button
              variant="outline"
              onClick={handleClose}
              data-testid="close-reset-password-btn"
            >
              Close
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default ResetPasswordModal;