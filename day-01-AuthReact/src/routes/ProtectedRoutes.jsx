import React from "react";
import { Navigate, Outlet } from "react-router";
import { useContext } from "react";
import { MyStore } from "../context/MyContext";
import { toast } from "react-toastify";

const ProtectedRoutes = () => {
  const { loggedInUser } = useContext(MyStore);

  if (!loggedInUser) {
    toast.error("You need to be logged in to access this page.", {
      type: "error",
    });
    return <Navigate to="/login" />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
