import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

// Validation schema based on your backend
const technicianSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  password: z.string().min(8, "Password must be at least 8 characters.").optional(),
  skills: z.string().min(1, "Skills are required (comma-separated)."),
});

export function TechnicianForm({ technician, onSave, onCancel }) {
  const form = useForm({
    resolver: zodResolver(technicianSchema),
    defaultValues: {
      name: technician?.user?.name || '',
      email: technician?.user?.email || '',
      skills: technician?.skills?.join(', ') || '',
      password: '',
    },
  });

  const isEditing = !!technician;

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      const dataToSave = {
        ...values,
        skills: values.skills.split(',').map(s => s.trim()).filter(Boolean),
      };
      
      // Password is only required when creating a new technician
      if (!isEditing && !values.password) {
        toast.error("Password is required for new technicians.");
        return;
      }
      if (!values.password) {
        delete dataToSave.password; // Don't send empty password on update
      }

      await onSave(dataToSave);
      toast.success(`Technician ${isEditing ? 'updated' : 'created'} successfully!`);
      onCancel(); // Close the dialog
    } catch (error) {
      toast.error(error.response?.data?.message || "An error occurred.");
    }
  });

  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Technician' : 'Add New Technician'}</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField name="name" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name</FormLabel>
                <FormControl><Input placeholder="John Doe" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField name="email" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl><Input type="email" placeholder="tech@example.com" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField name="password" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Password {isEditing && '(Leave blank to keep current)'}</FormLabel>
                <FormControl><Input type="password" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField name="skills" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Skills (comma-separated)</FormLabel>
                <FormControl><Input placeholder="Plumbing, Electrical, HVAC" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <DialogFooter>
              <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting ? 'Saving...' : 'Save'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}