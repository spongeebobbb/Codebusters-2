import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { format } from "date-fns";
import { getMyServiceRequests } from "@/api/userService";
import { ServiceRequestDetail } from "./ServiceRequestDetail";
import { CreateServiceRequestForm } from "./CreateServiceRequestForm"; // Import the new form

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export function MyRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isCreateFormOpen, setIsCreateFormOpen] = useState(false); // State to control the form dialog

  const loadRequests = async () => {
    try {
      setIsLoading(true);
      const data = await getMyServiceRequests();
      setRequests(data);
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Failed to load your service requests.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setIsDetailOpen(true);
  };
  
  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'Complete': return 'success';
      case 'Assigned': return 'default';
      case 'In Progress': return 'secondary';
      case 'Dispatch Failed': return 'destructive';
      case 'Pending':
      default: return 'outline';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Service Requests</h1>
        {/* This button now opens the form */}
        <Button onClick={() => setIsCreateFormOpen(true)}>Create New Request</Button>
      </div>
      
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Technician</TableHead>
              <TableHead>Date Created</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-28" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                </TableRow>
              ))
            ) : requests.length > 0 ? (
              requests.map((req) => (
                <TableRow key={req._id} onClick={() => handleViewDetails(req)} className="cursor-pointer">
                  <TableCell className="font-medium">{req.title}</TableCell>
                  <TableCell><Badge variant={getStatusBadgeVariant(req.status)}>{req.status}</Badge></TableCell>
                  <TableCell>{req.aiAnalysis?.category || "N/A"}</TableCell>
                  <TableCell>{req.assignedTechnician?.user?.name || "Unassigned"}</TableCell>
                  <TableCell>{format(new Date(req.createdAt), 'P')}</TableCell>
                </TableRow>
              ))
            ) : (
                <TableRow>
                    <TableCell colSpan="5" className="h-24 text-center">
                        No service requests found.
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
      
      {/* The form is now conditionally rendered */}
      {isCreateFormOpen && <CreateServiceRequestForm onSave={loadRequests} onCancel={() => setIsCreateFormOpen(false)} />}
    </div>
  );
}