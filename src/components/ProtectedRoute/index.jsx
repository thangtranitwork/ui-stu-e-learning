import React from "react";
import { Navigate } from "react-router-dom";
import { getToken } from "../../App";

export default function ProtectedRoute({ children, requiredRole }) {
  const token = getToken();
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (requiredRole) {
    const scope = localStorage.getItem("scope") || "";
    if (!scope.includes(requiredRole)) {
      return <Navigate to="/" replace />;
    }
  }

  return children;
}
