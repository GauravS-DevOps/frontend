import React, { useState } from 'react';
import { Shield, Key, Eye, EyeOff, Lock, Smartphone, History, Save, Loader2, AlertTriangle } from 'lucide-react';

export const SecuritySettings: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);

  const togglePassword = (field: 'current' | 'new' | 'confirm') => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPasswords((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors({});
    setSaved(false);
  };

  const validatePassword = (password: string): string[] => {
    const issues: string[] = [];
    if (password.length < 8) issues.push('At least 8 characters');
    if (!/[A-Z]/.test(password)) issues.push('One uppercase letter');
    if (!/[a-z]/.test(password)) issues.push('One lowercase letter');
    if (!/[0-9]/.test(password)) issues.push('One number');
    if (!/[!@#$%^&*]/.test(password)) issues.push('One special character (!@#$%^&*)');
    return issues;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!passwords.current) {
      newErrors.current = 'Current password is required';
    }

    const passwordIssues = validatePassword(passwords.new);
    if (passwordIssues.length > 0) {
      newErrors.new = `Password must have: ${passwordIssues.join(', ')}`;
    }

    if (passwords.new !== passwords.confirm) {
      newErrors.confirm = 'Passwords do not match';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsLoading(false);
    setSaved(true);
    setPasswords({ current: '', new: '', confirm: '' });
    setTimeout(() => setSaved(false), 3000);
  };

  const passwordStrength = (password: string): { strength: number; label: string; color: string } => {
    const issues = validatePassword(password);
    const strength = Math.max(0, 5 - issues.length);
    if (strength <= 1) return { strength, label: 'Weak', color: 'bg-red-500' };
    if (strength <= 2) return { strength, label: 'Fair', color: 'bg-orange-500' };
    if (strength <= 3) return { strength, label: 'Good', color: 'bg-yellow-500' };
    if (strength <= 4) return { strength, label: 'Strong', color: 'bg-green-500' };
    return { strength, label: 'Very Strong', color: 'bg-green-600' };
  };

  const strength = passwordStrength(passwords.new);

  // Mock session data
  const sessions = [
    { device: 'Chrome on Windows', location: 'New York, US', lastActive: 'Current session', current: true },
    { device: 'Safari on iPhone', location: 'New York, US', lastActive: '2 hours ago', current: false },
    { device: 'Firefox on MacOS', location: 'San Francisco, US', lastActive: '3 days ago', current: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Security Settings</h2>
        <p className="text-muted-foreground">
          Manage your password and security preferences
        </p>
      </div>

      {/* Change Password */}
      <form onSubmit={handleSubmit} className="p-6 bg-card border rounded-lg space-y-4">
        <div className="flex items-center gap-2 border-b pb-3">
          <Key className="w-5 h-5 text-primary" />
          <h3 className="font-medium">Change Password</h3>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Current Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type={showPasswords.current ? 'text' : 'password'}
              name="current"
              value={passwords.current}
              onChange={handleChange}
              className={`w-full pl-10 pr-12 py-2 bg-input-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${
                errors.current ? 'border-red-500' : ''
              }`}
              placeholder="Enter current password"
            />
            <button
              type="button"
              onClick={() => togglePassword('current')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPasswords.current ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.current && (
            <p className="text-sm text-red-500 mt-1">{errors.current}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">New Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type={showPasswords.new ? 'text' : 'password'}
              name="new"
              value={passwords.new}
              onChange={handleChange}
              className={`w-full pl-10 pr-12 py-2 bg-input-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${
                errors.new ? 'border-red-500' : ''
              }`}
              placeholder="Enter new password"
            />
            <button
              type="button"
              onClick={() => togglePassword('new')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPasswords.new ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {passwords.new && (
            <div className="mt-2">
              <div className="flex items-center gap-2 mb-1">
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all ${strength.color}`}
                    style={{ width: `${(strength.strength / 5) * 100}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">{strength.label}</span>
              </div>
            </div>
          )}
          {errors.new && (
            <p className="text-sm text-red-500 mt-1">{errors.new}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Confirm New Password</label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type={showPasswords.confirm ? 'text' : 'password'}
              name="confirm"
              value={passwords.confirm}
              onChange={handleChange}
              className={`w-full pl-10 pr-12 py-2 bg-input-background border rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all ${
                errors.confirm ? 'border-red-500' : ''
              }`}
              placeholder="Confirm new password"
            />
            <button
              type="button"
              onClick={() => togglePassword('confirm')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPasswords.confirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.confirm && (
            <p className="text-sm text-red-500 mt-1">{errors.confirm}</p>
          )}
        </div>

        <div className="flex items-center justify-end pt-4">
          {saved && (
            <span className="text-sm text-green-600 dark:text-green-400 mr-4">
              ✓ Password updated successfully
            </span>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            {isLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Update Password
          </button>
        </div>
      </form>

      {/* Two-Factor Authentication */}
      <div className="p-6 bg-card border rounded-lg space-y-4">
        <div className="flex items-center gap-2 border-b pb-3">
          <Smartphone className="w-5 h-5 text-primary" />
          <h3 className="font-medium">Two-Factor Authentication</h3>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Authenticator App</p>
            <p className="text-sm text-muted-foreground">
              Use an authenticator app to generate verification codes
            </p>
          </div>
          <button className="px-4 py-2 border rounded-lg hover:bg-muted transition-colors">
            Enable
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">SMS Authentication</p>
            <p className="text-sm text-muted-foreground">
              Receive verification codes via SMS
            </p>
          </div>
          <button className="px-4 py-2 border rounded-lg hover:bg-muted transition-colors">
            Enable
          </button>
        </div>
      </div>

      {/* Active Sessions */}
      <div className="p-6 bg-card border rounded-lg space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-primary" />
            <h3 className="font-medium">Active Sessions</h3>
          </div>
          <button className="text-sm text-destructive hover:underline">
            Sign out all other sessions
          </button>
        </div>

        <div className="space-y-3">
          {sessions.map((session, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium flex items-center gap-2">
                    {session.device}
                    {session.current && (
                      <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 rounded">
                        Current
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {session.location} • {session.lastActive}
                  </p>
                </div>
              </div>
              {!session.current && (
                <button className="text-sm text-destructive hover:underline">
                  Revoke
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Danger Zone */}
      <div className="p-6 bg-card border border-destructive/30 rounded-lg space-y-4">
        <div className="flex items-center gap-2 border-b border-destructive/30 pb-3">
          <AlertTriangle className="w-5 h-5 text-destructive" />
          <h3 className="font-medium text-destructive">Danger Zone</h3>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Delete Account</p>
            <p className="text-sm text-muted-foreground">
              Permanently delete your account and all associated data
            </p>
          </div>
          <button className="px-4 py-2 bg-destructive text-destructive-foreground rounded-lg hover:bg-destructive/90 transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};
