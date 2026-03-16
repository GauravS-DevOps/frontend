// features/users/components/modals/CreateEditUserModal.tsx

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Loader2, Eye, EyeOff } from 'lucide-react';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { User, UserCreateFormData, UserUpdateFormData, UserRole, UserStatus } from '../../users.types';
import { ROLE_OPTIONS } from '../../users.config';
import { isValidEmail, isValidPhone, validatePassword } from '../../users.utils';
import { cn } from '@/lib/utils';

interface CreateEditUserModalProps {
  isOpen: boolean;
  user: User | null;
  onClose: () => void;
  onSave: (data: UserCreateFormData | UserUpdateFormData) => Promise<void>;
  loading?: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  password?: string;
  role?: string;
}

const initialFormData: UserCreateFormData = {
  name: '',
  email: '',
  phone: '',
  password: '',
  role: 'field_engineer',
  status: 'active',
};

export function CreateEditUserModal({
  isOpen,
  user,
  onClose,
  onSave,
  loading = false,
}: CreateEditUserModalProps) {
  const [formData, setFormData] = useState<UserCreateFormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditMode = !!user;

  // Reset form when modal opens/closes or user changes
  useEffect(() => {
    if (isOpen) {
      if (user) {
        setFormData({
          name: user.name,
          email: user.email,
          phone: user.phone,
          password: '',
          role: user.role,
          status: user.status,
        });
      } else {
        setFormData(initialFormData);
      }
      setErrors({});
      setShowPassword(false);
    }
  }, [isOpen, user]);

  const handleChange = useCallback(
    (field: keyof UserCreateFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      // Clear error when user starts typing
      if (errors[field as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    },
    [errors]
  );

  const validate = useCallback((): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!isValidPhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    // Password validation only for create mode or if password is provided in edit mode
    if (!isEditMode && !formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password) {
      const passwordValidation = validatePassword(formData.password);
      if (!passwordValidation.isValid) {
        newErrors.password = passwordValidation.errors[0];
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, isEditMode]);

  const handleSubmit = useCallback(async () => {
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      if (isEditMode) {
        // For edit mode, only send changed fields
        const updateData: UserUpdateFormData = {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          role: formData.role,
          status: formData.status,
        };
        if (formData.password) {
          updateData.password = formData.password;
        }
        await onSave(updateData);
      } else {
        await onSave(formData);
      }
      onClose();
    } catch (error) {
      console.error('Failed to save user:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, isEditMode, validate, onSave, onClose]);

  const isLoading = loading || isSubmitting;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto"
        data-testid="create-edit-user-modal"
      >
        <DialogHeader>
          <DialogTitle data-testid="modal-title">
            {isEditMode ? '✏️ Edit User' : '➕ Create User'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Enter full name"
              disabled={isLoading}
              className={cn(errors.name && 'border-destructive')}
              data-testid="user-name-input"
            />
            {errors.name && (
              <p className="text-xs text-destructive" data-testid="name-error">
                {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="Enter email address"
              disabled={isLoading}
              className={cn(errors.email && 'border-destructive')}
              data-testid="user-email-input"
            />
            {errors.email && (
              <p className="text-xs text-destructive" data-testid="email-error">
                {errors.email}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">
              Phone <span className="text-destructive">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="Enter phone number"
              disabled={isLoading}
              className={cn(errors.phone && 'border-destructive')}
              data-testid="user-phone-input"
            />
            {errors.phone && (
              <p className="text-xs text-destructive" data-testid="phone-error">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password">
              Password{' '}
              {!isEditMode && <span className="text-destructive">*</span>}
              {isEditMode && (
                <span className="text-muted-foreground text-xs ml-1">
                  (leave blank to keep current)
                </span>
              )}
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                placeholder={
                  isEditMode ? 'Leave blank to keep current' : 'Enter password'
                }
                disabled={isLoading}
                className={cn(errors.password && 'border-destructive', 'pr-10')}
                data-testid="user-password-input"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                data-testid="toggle-password-visibility"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-xs text-destructive" data-testid="password-error">
                {errors.password}
              </p>
            )}
          </div>

          {/* Role */}
          <div className="space-y-2">
            <Label htmlFor="role">
              Role <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.role}
              onValueChange={(value) => handleChange('role', value)}
              disabled={isLoading}
            >
              <SelectTrigger data-testid="user-role-select">
                <SelectValue placeholder="Select role" />
              </SelectTrigger>
              <SelectContent>
                {ROLE_OPTIONS.map((role) => (
                  <SelectItem
                    key={role.value}
                    value={role.value}
                    data-testid={`role-select-${role.value}`}
                  >
                    {role.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Status */}
          <div className="space-y-2">
            <Label htmlFor="status">
              Status <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.status}
              onValueChange={(value) => handleChange('status', value)}
              disabled={isLoading}
            >
              <SelectTrigger data-testid="user-status-select">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active" data-testid="status-select-active">
                  Active
                </SelectItem>
                <SelectItem value="inactive" data-testid="status-select-inactive">
                  Inactive
                </SelectItem>
                <SelectItem value="suspended" data-testid="status-select-suspended">
                  Suspended
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={onClose}
            disabled={isLoading}
            data-testid="cancel-user-btn"
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isLoading}
            data-testid="save-user-btn"
          >
            {isLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {isEditMode ? 'Update' : 'Create'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default CreateEditUserModal;