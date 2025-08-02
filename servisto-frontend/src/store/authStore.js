import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// The 'persist' middleware automatically saves the store's data to localStorage.
// This means the user will stay logged in even after refreshing the page.

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,          // To store the JWT
      user: null,           // To store user data (name, email, role)
      isAuthenticated: false, // Simple flag to check if logged in

      // Action to set the token
      setToken: (token) => {
        set({
          token,
          isAuthenticated: !!token,
        });
      },

      // Action to set the user data
      setUser: (user) => set({ user }),

      // Action to clear everything on logout
      logout: () => {
        set({
          token: null,
          user: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: 'auth-storage', // The key to use in localStorage
    }
  )
);