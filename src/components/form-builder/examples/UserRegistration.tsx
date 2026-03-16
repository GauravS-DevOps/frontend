// Example 10.1: User Registration Page
// Real-world flat form with validation

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FormBuilder, FormField } from 'src/components/form-builder';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const schema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  agreeToTerms: z.boolean().refine((val) => val === true, 'You must agree to terms'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type FormData = z.infer<typeof schema>;

const fields: FormField<FormData>[] = [
  {
    name: 'fullName',
    label: 'Full Name',
    component: 'input',
    placeholder: 'John Doe',
    required: true,
    description: 'Your full legal name',
  },
  {
    name: 'email',
    label: 'Email Address',
    component: 'input',
    inputType: 'email',
    placeholder: 'you@example.com',
    required: true,
  },
  {
    name: 'password',
    label: 'Password',
    component: 'password-input',
    placeholder: 'Create a strong password',
    required: true,
    description: 'Must be at least 8 characters',
  },
  {
    name: 'confirmPassword',
    label: 'Confirm Password',
    component: 'password-input',
    placeholder: 'Confirm your password',
    required: true,
  },
  {
    name: 'agreeToTerms',
    label: 'Terms',
    component: 'checkbox',
    checkboxLabel: 'I agree to the Terms of Service and Privacy Policy',
    required: true,
  },
];

export const UserRegistration = () => {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      confirmPassword: '',
      agreeToTerms: false,
    },
  });

  const onSubmit = async (data: FormData) => {
    console.log('Registration submitted:', data);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    alert('Registration successful! Check your email for verification.');
  };

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Create an Account</CardTitle>
          <CardDescription>
            Join thousands of users managing their projects
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FormBuilder
            form={form}
            fields={fields}
            onSubmit={onSubmit}
            submitButtonText="Create Account"
          />
          <p className="text-center text-sm text-gray-500 mt-4">
            Already have an account?{' '}
            <a href="#" className="text-orange-500 hover:underline">
              Sign in
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
