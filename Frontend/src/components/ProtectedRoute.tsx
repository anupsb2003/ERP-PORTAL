import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import {
  Navigate,
  useLocation,
} from "react-router-dom";

import {
  getCurrentUser,
  isAuthenticated,
} from "../services/authService";

import type { Role, User } from "../types/auth";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: Role[];
}

const ProtectedRoute = ({
  children,
  allowedRoles,
}: ProtectedRouteProps) => {

  const location = useLocation();

  const [user, setUser] =
    useState<User | null>(null);

  const [verifiedPath, setVerifiedPath] =
    useState<string | null>(null);

  useEffect(() => {

    let active = true;

    const verifyUser = async () => {

      try {

        if (!isAuthenticated()) {
          if (active) setUser(null);
          return;
        }

        const currentUser =
          await getCurrentUser();

        if (active) {
          setUser(currentUser);
        }

      } catch {

        if (active) {
          setUser(null);
        }

      } finally {

        if (active) {
          setVerifiedPath(location.key);
        }
      }
    };

    void verifyUser();

    return () => {
      active = false;
    };

  }, [location.key]);

  if (verifiedPath !== location.key) {
    return (
      <div className="page-loader">
        <div className="loading-spinner" />
        <p>Verifying authentication...</p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;