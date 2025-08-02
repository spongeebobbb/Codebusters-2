import { useEffect } from 'react';
import { useAuthStore } from '@/store/authStore';
import { useSocketStore } from '@/store/socketStore';

export function useSocket() {
  const { isAuthenticated } = useAuthStore();
  const { connect, disconnect } = useSocketStore();

  useEffect(() => {
    if (isAuthenticated) {
      connect();
    } else {
      disconnect();
    }
    
    // Cleanup on component unmount
    return () => {
      disconnect();
    };
  }, [isAuthenticated, connect, disconnect]);
}