import { Navigate, useLocation } from 'react-router-dom';
import { ReactNode } from 'react';
import { useAuth } from '@/context';

interface GuestGuardProps {
  children: ReactNode;
}

/**
 * GuestGuard Component
 * Prevents authenticated users from accessing auth pages (login, register, etc.)
 * Redirects to dashboard if already authenticated
 */
export function GuestGuard({ children }: GuestGuardProps) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  // Get the intended destination from state, or default to dashboard
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/dashboard';

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  return <>{children}</>;
}
