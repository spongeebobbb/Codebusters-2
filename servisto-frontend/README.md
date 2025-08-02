# Servisto Frontend

A modern React application for the Servisto maintenance management platform.

## Setup Instructions

### Prerequisites

- Node.js (v20.19.0 or >=22.12.0)
- npm

### Installation

1. **Clone the repository and navigate to the frontend directory:**

   ```bash
   cd servisto-frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**

   ```bash
   cp .env.example .env
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5173`

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```bash
VITE_API_BASE_URL=http://localhost:5000/api
```

## Backend Connection

This frontend is designed to work with the Servisto Backend running on port 5000. Make sure the backend server is running before starting the frontend.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the application for production
- `npm run preview` - Preview the built application

## Features

- User authentication (login/register)
- Role-based dashboards (User, Technician, Administrator)
- Service request management
- Real-time chat functionality
- User profile management
- Admin panel for user and technician management

## Tech Stack

- **Framework:** React 18 with Vite
- **State Management:** Zustand
- **Routing:** React Router v6
- **UI Components:** Shadcn/ui with Radix UI
- **Styling:** Tailwind CSS
- **Real-time:** Socket.IO
- **HTTP Client:** Axios
- **Form Handling:** React Hook Form with Zod validation

## Troubleshooting

1. **Port conflicts:** If port 5173 is in use, Vite will automatically find the next available port.

2. **Backend connection issues:** Ensure the backend is running on port 5000 and the `VITE_API_BASE_URL` environment variable is correctly set.

3. **Build warnings:** The warnings about "use client" directives and chunk size are normal and won't affect functionality.
