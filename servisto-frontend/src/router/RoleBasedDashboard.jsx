import { useAuthStore } from "@/store/authStore";
import { DashboardPage } from "@/pages/dashboard/DashboardPage";
import { MyRequestsPage } from "@/pages/service-requests/MyRequestsPage";
import { TechnicianJobsPage } from "@/pages/technician/TechnicianJobsPage"; // <-- IMPORT THE NEW PAGE

export function RoleBasedDashboard() {
  const { user } = useAuthStore();

  if (user?.role === 'Administrator') {
    return <DashboardPage />;
  }

  if (user?.role === 'Technician') {
    return <TechnicianJobsPage />; // <-- ADD TECHNICIAN CONDITION
  }

  // Default to the user dashboard for 'User' role
  return <MyRequestsPage />;
}