import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { format } from "date-fns";
import { getAllServiceRequests, deleteServiceRequest } from "@/api/adminService";
import { ServiceRequestDetail } from "./ServiceRequestDetail";

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function ServiceRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const loadRequests = async () => {
    try {
      setIsLoading(true);
      const data = await getAllServiceRequests();
      setRequests(data);
    } catch (error) {
      console.error("Failed to load service requests:", error);
      toast.error("Failed to load service requests.");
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
  
  const handleDelete = async (id) => {
     if (window.confirm("Are you sure you want to permanently delete this service request?")) {
      try {
        await deleteServiceRequest(id);
        toast.success("Service request deleted.");
        loadRequests(); // Refresh list
      } catch (error) {
        console.error("Failed to delete service request:", error);
        toast.error("Failed to delete service request.");
      }
    }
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
      <h1 className="text-2xl font-bold">Service Requests</h1>
      
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Technician</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Date</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 7 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-28" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                </TableRow>
              ))
            ) : (
              requests.map((req) => (
                <TableRow key={req._id}>
                  <TableCell className="font-medium">{req.title}</TableCell>
                  <TableCell>{req.user?.name || "N/A"}</TableCell>
                  <TableCell>{req.assignedTechnician?.user?.name || "Unassigned"}</TableCell>
                  <TableCell><Badge variant={getStatusBadgeVariant(req.status)}>{req.status}</Badge></TableCell>
                  <TableCell>{req.aiAnalysis?.category || "N/A"}</TableCell>
                  <TableCell>{format(new Date(req.createdAt), 'P')}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal className="h-4 w-4" /></Button></DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewDetails(req)}>View Details</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(req._id)}>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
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