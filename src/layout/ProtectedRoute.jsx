import React from "react";
import { Navigate } from "react-router-dom";

// A minimal ProtectedRoute wrapper that uses localStorage token as auth.
// Returns children when authenticated, otherwise redirects to login (/).
const ProtectedRoute = ({ children }) => {
  const isAuth = localStorage.getItem("token") !== null;

  if (!isAuth) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;