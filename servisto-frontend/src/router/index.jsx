import { createBrowserRouter } from 'react-router-dom';

// Page & Layout Imports
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';
import { MainLayout } from '@/components/layout/MainLayout';
import { TechniciansPage } from '@/pages/technician/TechniciansPage';
import { UsersPage } from '@/pages/users/UsersPage';
import { ServiceRequestsPage } from '@/pages/service-requests/ServiceRequestsPage';
import { RoleBasedDashboard } from './RoleBasedDashboard';
import { ChatPage } from '@/pages/chat/ChatPage';
import { ProfilePage } from '@/pages/profile/ProfilePage';
import { SettingsPage } from '@/pages/settings/SettingsPage';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <MainLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <RoleBasedDashboard /> },
      { path: 'service-requests', element: <ServiceRequestsPage /> },
      { path: 'technicians', element: <TechniciansPage /> },
      { path: 'users', element: <UsersPage /> },
      { path: 'chat/:conversationId?', element: <ChatPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'settings', element: <SettingsPage /> },
    ],
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
]);