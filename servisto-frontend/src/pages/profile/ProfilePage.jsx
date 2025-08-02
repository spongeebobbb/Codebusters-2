import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { useAuthStore } from '@/store/authStore';
import { updateMyProfile } from '@/api/userService';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';

const profileSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address.").readonly(), // Email cannot be changed
  phoneNumber: z.string().optional(),
});

export function ProfilePage() {
  const { user, setUser } = useAuthStore(); // Get user and setUser action from Zustand

  const form = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phoneNumber: user?.phoneNumber || '',
    },
  });

  const { formState: { isSubmitting, isDirty } } = form; // isDirty checks if any field has changed

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      // Your backend only allows updating 'name' and 'phoneNumber' on this route
      const dataToUpdate = {
        name: values.name,
        phoneNumber: values.phoneNumber,
      };
      
      const updatedUser = await updateMyProfile(dataToUpdate);
      
      // Update the global Zustand store so the new name appears everywhere (e.g., in the header)
      setUser(updatedUser);
      
      toast.success("Profile updated successfully!");
      form.reset(updatedUser); // Reset form to new values to clear 'isDirty' state

    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update profile.");
    }
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My Profile</h1>
      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>Update your personal details here. Email cannot be changed.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
              <FormField name="name" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl><Input {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              
              <FormField name="email" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl><Input readOnly disabled {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <FormField name="phoneNumber" control={form.control} render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone Number</FormLabel>
                  <FormControl><Input placeholder="e.g., +1 555-123-4567" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <Button type="submit" disabled={isSubmitting || !isDirty}>
                {isSubmitting ? 'Saving...' : 'Save Changes'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}