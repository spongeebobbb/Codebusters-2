import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { format } from "date-fns";
import { getMyAssignedJobs, updateJobStatus } from "@/api/technicianService";
import { ServiceRequestDetail } from "@/pages/service-requests/ServiceRequestDetail";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// These statuses are the ones a technician can set
const technicianAllowedStatuses = ['In Progress', 'Complete'];

export function TechnicianJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const loadJobs = async () => {
    try {
      setIsLoading(true);
      const data = await getMyAssignedJobs();
      setJobs(data);
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Failed to load your assigned jobs.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, []);

  const handleStatusChange = async (jobId, newStatus) => {
    // Prevent re-updating if status is already the same
    const job = jobs.find(j => j._id === jobId);
    if (job?.status === newStatus) return;

    try {
      await updateJobStatus(jobId, newStatus);
      toast.success(`Job status updated to "${newStatus}"`);
      loadJobs(); // Refresh the list to show the change
    } catch (error) {
       toast.error(error.response?.data?.message || "Failed to update job status.");
    }
  };
  
  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setIsDetailOpen(true);
  };

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'Complete': return 'success';
      case 'In Progress': return 'secondary';
      case 'Assigned':
      default: return 'default';
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My Assigned Jobs</h1>
      
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Job Title</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Date Assigned</TableHead>
              <TableHead className="w-[180px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-28" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-9 w-40" /></TableCell>
                </TableRow>
              ))
            ) : jobs.length > 0 ? (
              jobs.map((job) => (
                <TableRow key={job._id} className="group">
                  <TableCell 
                    className="font-medium cursor-pointer group-hover:text-primary"
                    onClick={() => handleViewDetails(job)}
                  >
                    {job.title}
                  </TableCell>
                  <TableCell>{job.user?.name || "N/A"}</TableCell>
                  <TableCell>{job.aiAnalysis?.category || "N/A"}</TableCell>
                  <TableCell>{format(new Date(job.assignedAt || job.createdAt), 'P')}</TableCell>
                  <TableCell>
                    {job.status === 'Complete' ? (
                       <Badge variant={getStatusBadgeVariant(job.status)}>Completed</Badge>
                    ) : (
                       <Select defaultValue={job.status} onValueChange={(newStatus) => handleStatusChange(job._id, newStatus)}>
                          <SelectTrigger className="w-full">
                              <SelectValue placeholder="Update status" />
                          </SelectTrigger>
                          <SelectContent>
                              {/* Show current status as the first, non-selectable option if it's not in the list */}
                              {!technicianAllowedStatuses.includes(job.status) && <SelectItem value={job.status} disabled>{job.status}</SelectItem>}
                              {technicianAllowedStatuses.map(status => (
                                <SelectItem key={status} value={status}>{status}</SelectItem>
                              ))}
                          </SelectContent>
                      </Select>
                    )}
                  </TableCell>
                </TableRow>
              ))
            ) : (
                <TableRow>
                    <TableCell colSpan="5" className="h-24 text-center">
                        You have no assigned jobs.
                    </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <ServiceRequestDetail 
        request={selectedRequest} 
        isOpen={isDetailOpen} 
        onOpenChange={setIsDetailOpen} 
      />
    </div>
  );
}