import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { useAuthStore } from "@/store/authStore";

export function MainLayout() {
  const { user } = useAuthStore(); // Get the current user

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      {/* Pass the user role to the Sidebar */}
      <Sidebar userRole={user?.role} />
      <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-64">
        <Header />
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          <Outlet /> {/* Child pages will be rendered here */}
        </main>
      </div>
    </div>
  );
}