// ProtectedRoute.js
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from "./provider/authProvider";
import { jwtDecode } from 'jwt-decode';

export const ProtectedRoute = () => {
  
  const { token } = useAuth();
    if(!token){
        return <Navigate to="/admin" replace />;
    }
    
  try {
    const decodedToken = jwtDecode(token);
    const currentTime = Date.now() / 1000; // in seconds

    if (decodedToken.exp < currentTime) {
      // Token expired, clear it and redirect to login
      localStorage.removeItem('token');
        return <Navigate to="/admin" replace />;
    }
  } catch (error) {
    // Invalid token format, clear it and redirect
    console.error("Invalid JWT token:", error);
    localStorage.removeItem('token');
    return <Navigate to="/admin" replace />;
  }
  // If authenticated, render the child routes
  return <Outlet />;
};