import { Outlet, Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import type { UserRole } from "../types/authTypes";

interface PrivateRouteProps {
  requiredRole: UserRole;
}

export default function PrivateRoute({ requiredRole }: PrivateRouteProps) {
  const { currentUser, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (currentUser?.role !== requiredRole) {
    return <Navigate to="/not-authorized" />;
  }

  return <Outlet />;
}
