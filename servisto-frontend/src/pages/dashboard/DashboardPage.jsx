import { useEffect, useState } from "react";
import { getDashboardStats } from "@/api/adminService";
import { StatCard } from "./StatCard";
import { Users, Wrench, List, CheckCircle, Clock } from "lucide-react";
import toast from 'react-hot-toast';

export function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setIsLoading(true);
        const statsData = await getDashboardStats();
        setStats(statsData);
      } catch (error) {
        toast.error("Failed to load dashboard data.");
        console.error("Dashboard Error:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold tracking-tight">Admin Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Users"
          value={stats?.userCounts?.totalUsers ?? '...'}
          icon={Users}
          isLoading={isLoading}
        />
        <StatCard
          title="Total Technicians"
          value={stats?.userCounts?.totalTechnicians ?? '...'}
          icon={Wrench}
          isLoading={isLoading}
        />
        <StatCard
          title="Total Service Requests"
          value={stats?.serviceRequests?.total ?? '...'}
          icon={List}
          isLoading={isLoading}
        />
        <StatCard
          title="Completed Requests"
          value={stats?.serviceRequests?.completed ?? '...'}
          icon={CheckCircle}
          isLoading={isLoading}
        />
      </div>
      
      {/* We can add charts and more detailed tables here later */}
      <div className="grid grid-cols-1 gap-4">
          <StatCard
            title="Recent Requests (Last 7 Days)"
            value={stats?.recentActivity?.newRequestsLast7Days ?? '...'}
            icon={Clock}
            isLoading={isLoading}
          />
      </div>
    </div>
  );
}