import { create } from 'zustand';
import { io } from 'socket.io-client';
import { useAuthStore } from './authStore';

export const useSocketStore = create((set, get) => ({
  socket: null,

  connect: () => {
    // Prevent multiple connections
    if (get().socket) {
      return;
    }

    const token = useAuthStore.getState().token;
    if (!token) {
      console.error("Socket.IO: No auth token found, cannot connect.");
      return;
    }

    // Connect to the backend socket server
    // Your server expects the token in handshake.auth
    const newSocket = io(import.meta.env.VITE_API_BASE_URL.replace('/api', ''), {
      auth: {
        token,
      },
    });

    newSocket.on('connect', () => {
      console.log('Socket.IO connected:', newSocket.id);
      set({ socket: newSocket });
    });

    newSocket.on('disconnect', () => {
      console.log('Socket.IO disconnected.');
      set({ socket: null });
    });

    newSocket.on('connect_error', (err) => {
        console.error('Socket.IO connection error:', err.message);
    });
  },

  disconnect: () => {
    get().socket?.disconnect();
    set({ socket: null });
  },
}));