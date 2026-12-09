import React from "react";
import { useSelector } from "react-redux";
import { Outlet, Navigate } from "react-router";
import { toast } from "react-toastify";

const ProtectedRoutes = () => {
  const { isLoggedIn } = useSelector((store) => store.user);

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
