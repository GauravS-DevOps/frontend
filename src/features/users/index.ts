// features/users/index.ts

// Types
export * from './users.types';

// Config
export * from './users.config';

// Utils
export * from './users.utils';

// Hooks
export { useUsers } from './hooks/useUsers';
export { useUserModals } from './hooks/useUserModals';

// Components
export { UserTable } from './components/UserTable';
export { UserStatsCards } from './components/UserStatsCards';
export { UserFilters } from './components/UserFilters';
export { UserAvatar } from './components/UserAvatar';

// Modals
export { CreateEditUserModal } from './components/modals/CreateEditUserModal';
export { DeleteUserModal } from './components/modals/DeleteUserModal';
export { ResetPasswordModal } from './components/modals/ResetPasswordModal';

// Mock Service (will be replaced with real service)
export { mockUserService } from './mocks/services/user.service';