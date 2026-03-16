// Example 3.1-3.3: Child Form Examples
// isChildForm={true} — form renders without <form> tag, parent handles submission

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder, FormField } from 'src/components/form-builder';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';
import { Save, Check } from 'lucide-react';

// ═══════════════════════════════════════════════════════════════════
// SCHEMAS
// ═══════════════════════════════════════════════════════════════════

const profileSchema = z.object({
  displayName: z.string().min(2, 'Name is required'),
  bio: z.string().max(160).optional(),
  website: z.string().url().optional().or(z.literal('')),
});

const notificationsSchema = z.object({
  emailNotifications: z.boolean(),
  pushNotifications: z.boolean(),
  marketingEmails: z.boolean(),
  weeklyDigest: z.boolean(),
});

const securitySchema = z.object({
  currentPassword: z.string().optional(),
  newPassword: z.string().min(8).optional().or(z.literal('')),
  confirmPassword: z.string().optional(),
});

type ProfileData = z.infer<typeof profileSchema>;
type NotificationsData = z.infer<typeof notificationsSchema>;
type SecurityData = z.infer<typeof securitySchema>;

// ═══════════════════════════════════════════════════════════════════
// FIELD CONFIGS
// ═══════════════════════════════════════════════════════════════════

const profileFields: FormField<ProfileData>[] = [
  {
    name: 'displayName',
    label: 'Display Name',
    component: 'input',
    placeholder: 'Your name',
    required: true,
  },
  {
    name: 'bio',
    label: 'Bio',
    component: 'textarea',
    placeholder: 'A short bio about yourself...',
    rows: 3,
    maxLength: 160,
  },
  {
    name: 'website',
    label: 'Website',
    component: 'input',
    inputType: 'url',
    placeholder: 'https://yourwebsite.com',
  },
];

const notificationFields: FormField<NotificationsData>[] = [
  {
    name: 'emailNotifications',
    label: 'Email Notifications',
    component: 'switch',
    switchLabel: 'Receive notifications via email',
  },
  {
    name: 'pushNotifications',
    label: 'Push Notifications',
    component: 'switch',
    switchLabel: 'Receive browser push notifications',
  },
  {
    name: 'marketingEmails',
    label: 'Marketing Emails',
    component: 'switch',
    switchLabel: 'Receive product updates and offers',
  },
  {
    name: 'weeklyDigest',
    label: 'Weekly Digest',
    component: 'switch',
    switchLabel: 'Get a weekly summary email',
  },
];

const securityFields: FormField<SecurityData>[] = [
  {
    name: 'currentPassword',
    label: 'Current Password',
    component: 'password-input',
    placeholder: 'Enter current password',
  },
  {
    name: 'newPassword',
    label: 'New Password',
    component: 'password-input',
    placeholder: 'Enter new password',
    description: 'Minimum 8 characters',
  },
  {
    name: 'confirmPassword',
    label: 'Confirm Password',
    component: 'password-input',
    placeholder: 'Confirm new password',
  },
];

// ═══════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════

export const ChildFormExample = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [savedTabs, setSavedTabs] = useState<Set<string>>(new Set());

  // Three independent forms
  const profileForm = useForm<ProfileData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: 'John Doe',
      bio: 'Software developer passionate about React',
      website: 'https://johndoe.dev',
    },
  });

  const notificationsForm = useForm<NotificationsData>({
    resolver: zodResolver(notificationsSchema),
    defaultValues: {
      emailNotifications: true,
      pushNotifications: false,
      marketingEmails: false,
      weeklyDigest: true,
    },
  });

  const securityForm = useForm<SecurityData>({
    resolver: zodResolver(securitySchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  // Generic save handler
  const handleSave = async (tab: string, data: unknown) => {
    console.log(`Saving ${tab}:`, data);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSavedTabs((prev) => new Set(prev).add(tab));
    setTimeout(() => {
      setSavedTabs((prev) => {
        const next = new Set(prev);
        next.delete(tab);
        return next;
      });
    }, 2000);
  };

  const isSaved = savedTabs.has(activeTab);

  const handleCurrentSave = () => {
    switch (activeTab) {
      case 'profile':
        profileForm.handleSubmit((data) => handleSave('profile', data))();
        break;
      case 'notifications':
        notificationsForm.handleSubmit((data) => handleSave('notifications', data))();
        break;
      case 'security':
        securityForm.handleSubmit((data) => handleSave('security', data))();
        break;
    }
  };

  const isSubmitting =
    profileForm.formState.isSubmitting ||
    notificationsForm.formState.isSubmitting ||
    securityForm.formState.isSubmitting;

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-4">Child Form Example</h2>
      <p className="text-gray-600 mb-6 text-sm">
        Multiple independent forms in tabs, each as a child form. The Save button is outside
        the form and calls form.handleSubmit() directly.
      </p>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Settings</CardTitle>
          <Button
            onClick={handleCurrentSave}
            disabled={isSubmitting}
            className="gap-2"
          >
            {isSubmitting ? (
              'Saving...'
            ) : isSaved ? (
              <>
                <Check size={16} />
                Saved!
              </>
            ) : (
              <>
                <Save size={16} />
                Save Changes
              </>
            )}
          </Button>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="profile">Profile</TabsTrigger>
              <TabsTrigger value="notifications">Notifications</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
            </TabsList>

            <div className="mt-6">
              <TabsContent value="profile">
                <FormBuilder
                  form={profileForm}
                  fields={profileFields}
                  onSubmit={(data: ProfileData) => handleSave('profile', data)}
                  isChildForm
                  hideSubmitButton
                />
              </TabsContent>

              <TabsContent value="notifications">
                <FormBuilder
                  form={notificationsForm}
                  fields={notificationFields}
                  onSubmit={(data: NotificationsData) => handleSave('notifications', data)}
                  isChildForm
                  hideSubmitButton
                />
              </TabsContent>

              <TabsContent value="security">
                <FormBuilder
                  form={securityForm}
                  fields={securityFields}
                  onSubmit={(data: SecurityData) => handleSave('security', data)}
                  isChildForm
                  hideSubmitButton
                />
              </TabsContent>
            </div>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
