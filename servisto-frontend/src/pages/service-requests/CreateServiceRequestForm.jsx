import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { createServiceRequest } from '@/api/userService';

import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea'; // Add this component
import { FileInput } from '@/components/ui/file-input';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

const requestSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters."),
  userText: z.string().optional(),
  image: z
    .any()
    .refine((files) => files?.length === 1, "An image is required.")
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 10MB.`)
    .refine(
      (files) => ALLOWED_IMAGE_TYPES.includes(files?.[0]?.type),
      "Only .jpg, .jpeg, .png, .gif and .webp formats are supported."
    ),
});

export function CreateServiceRequestForm({ onSave, onCancel }) {
  const form = useForm({
    resolver: zodResolver(requestSchema),
    defaultValues: {
      title: '',
      userText: '',
      image: undefined,
    },
  });

  const { formState: { isSubmitting }, register } = form;
  const imageField = register('image');

  const handleSubmit = form.handleSubmit(async (values) => {
    const formData = new FormData();
    formData.append('title', values.title);
    formData.append('userText', values.userText);
    formData.append('image', values.image[0]);

    try {
      await createServiceRequest(formData);
      toast.success("Service request created successfully! We'll find a technician for you shortly.");
      onSave(); // This will refresh the list on the parent page
      onCancel(); // Close the dialog
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create service request.");
    }
  });

  return (
    <Dialog open={true} onOpenChange={onCancel}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Service Request</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormField name="image" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Image of the Issue</FormLabel>
                <FormControl>
                  <FileInput 
                    {...imageField}
                    onChange={(e) => field.onChange(e.target.files)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField name="title" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl><Input placeholder="e.g., Leaky pipe under kitchen sink" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <FormField name="userText" control={form.control} render={({ field }) => (
              <FormItem>
                <FormLabel>Description (Optional)</FormLabel>
                <FormControl>
                  <Textarea placeholder="Provide any additional details about the issue." {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
            
            <DialogFooter>
              <DialogClose asChild><Button type="button" variant="secondary">Cancel</Button></DialogClose>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}