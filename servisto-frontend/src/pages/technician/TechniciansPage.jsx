import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAllTechnicians, createTechnician, updateTechnician, deleteTechnician } from "@/api/adminService";
import { TechnicianForm } from "./TechnicianForm";

import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function TechniciansPage() {
  const [technicians, setTechnicians] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedTechnician, setSelectedTechnician] = useState(null);

  const loadTechnicians = async () => {
    try {
      setIsLoading(true);
      const data = await getAllTechnicians();
      setTechnicians(data);
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      toast.error("Failed to load technicians.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTechnicians();
  }, []);
  
  const handleSave = async (data) => {
    if (selectedTechnician?._id) {
      // Update existing technician
      await updateTechnician(selectedTechnician._id, data);
    } else {
      // Create new technician
      await createTechnician(data);
    }
    loadTechnicians(); // Refresh the list
    handleCancel();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this technician? This action is irreversible.")) {
      try {
        await deleteTechnician(id);
        toast.success("Technician deleted successfully.");
        loadTechnicians();
      // eslint-disable-next-line no-unused-vars
      } catch (error) {
        toast.error("Failed to delete technician.");
      }
    }
  };
  
  const handleAddNew = () => {
    setSelectedTechnician(null);
    setIsFormOpen(true);
  };

  const handleEdit = (technician) => {
    setSelectedTechnician(technician);
    setIsFormOpen(true);
  };
  
  const handleCancel = () => {
    setIsFormOpen(false);
    setSelectedTechnician(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Technician Management</h1>
        <Button onClick={handleAddNew}>Add New Technician</Button>
      </div>

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Skills</TableHead>
              <TableHead>Status</TableHead>
              <TableHead><span className="sr-only">Actions</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-48" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-8 w-8" /></TableCell>
                </TableRow>
              ))
            ) : (
              technicians.map((tech) => (
                <TableRow key={tech._id}>
                  <TableCell className="font-medium">{tech.user.name}</TableCell>
                  <TableCell>{tech.user.email}</TableCell>
                  <TableCell>{tech.skills.join(', ')}</TableCell>
                  <TableCell>{tech.status}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0"><MoreHorizontal className="h-4 w-4" /></Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleEdit(tech)}>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive" onClick={() => handleDelete(tech._id)}>Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {isFormOpen && <TechnicianForm technician={selectedTechnician} onSave={handleSave} onCancel={handleCancel} />}
    </div>
  );
}