'use client';

import { createContext, useContext, ReactNode } from 'react';

// Define user roles and permissions
export type UserRole = 'admin' | 'editor' | 'viewer' | 'member';

export interface UserPermissions {
  canViewDashboard: boolean;
  canViewUsers: boolean;
  canViewTeams: boolean;
  canViewMessages: boolean;
  canViewTasks: boolean;
  canViewAnalytics: boolean;
  canViewContent: boolean;
  canViewSecurity: boolean;
  canViewSettings: boolean;
  canManageUsers: boolean;
  canManageContent: boolean;
  canManageSecurity: boolean;
  canManageSettings: boolean;
}

// Define role-based permissions
const rolePermissions: Record<UserRole, UserPermissions> = {
  admin: {
    canViewDashboard: true,
    canViewUsers: true,
    canViewTeams: true,
    canViewMessages: true,
    canViewTasks: true,
    canViewAnalytics: true,
    canViewContent: true,
    canViewSecurity: true,
    canViewSettings: true,
    canManageUsers: true,
    canManageContent: true,
    canManageSecurity: true,
    canManageSettings: true,
  },
  editor: {
    canViewDashboard: true,
    canViewUsers: true,
    canViewTeams: true,
    canViewMessages: true,
    canViewTasks: true,
    canViewAnalytics: true,
    canViewContent: true,
    canViewSecurity: false,
    canViewSettings: false,
    canManageUsers: false,
    canManageContent: true,
    canManageSecurity: false,
    canManageSettings: false,
  },
  member: {
    canViewDashboard: true,
    canViewUsers: true,
    canViewTeams: true,
    canViewMessages: true,
    canViewTasks: true,
    canViewAnalytics: false,
    canViewContent: false,
    canViewSecurity: false,
    canViewSettings: false,
    canManageUsers: false,
    canManageContent: false,
    canManageSecurity: false,
    canManageSettings: false,
  },
  viewer: {
    canViewDashboard: true,
    canViewUsers: true,
    canViewTeams: true,
    canViewMessages: true,
    canViewTasks: true,
    canViewAnalytics: true,
    canViewContent: true,
    canViewSecurity: false,
    canViewSettings: false,
    canManageUsers: false,
    canManageContent: false,
    canManageSecurity: false,
    canManageSettings: false,
  },
};

// Mock current user data
export interface CurrentUser {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  permissions: UserPermissions;
}

export const mockCurrentUser: CurrentUser = {
  id: 1,
  name: 'Admin User',
  email: 'admin@workconnect.app',
  role: 'admin',
  permissions: rolePermissions.admin,
};

// Context
interface PermissionsContextType {
  user: CurrentUser;
  hasPermission: (permission: keyof UserPermissions) => boolean;
}

const PermissionsContext = createContext<PermissionsContextType | undefined>(undefined);

// Provider component
export function PermissionsProvider({ children }: { children: ReactNode }) {
  const hasPermission = (permission: keyof UserPermissions) => {
    return mockCurrentUser.permissions[permission];
  };

  return (
    <PermissionsContext.Provider value={{ user: mockCurrentUser, hasPermission }}>
      {children}
    </PermissionsContext.Provider>
  );
}

// Hook to use permissions
export function usePermissions() {
  const context = useContext(PermissionsContext);
  if (!context) {
    throw new Error('usePermissions must be used within a PermissionsProvider');
  }
  return context;
}

// Higher-order component for permission-based access
export function withPermission<P extends object>(
  WrappedComponent: React.ComponentType<P>,
  permission: keyof UserPermissions
) {
  return function PermissionWrapper(props: P) {
    const { hasPermission } = usePermissions();
    
    if (!hasPermission(permission)) {
      return (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <h3 className="text-lg font-medium">Access Denied</h3>
            <p className="text-muted-foreground">You don't have permission to view this page.</p>
          </div>
        </div>
      );
    }
    
    return <WrappedComponent {...props} />;
  };
}