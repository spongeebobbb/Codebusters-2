import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { router } from './router';
import { useSocket } from './hooks/useSocket';

function App() {
  // This custom hook will automatically manage the socket connection
  // based on the user's authentication state.
  useSocket();

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <RouterProvider router={router} />
    </>
  );
}

export default App;