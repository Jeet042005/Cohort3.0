import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router";
import { toast } from "react-toastify";

const ProtectedRoutes = () => {
  const { user, isLoading } = useSelector((store) => store.user);

  const location = useLocation();

  if (isLoading) return <div>Checking authentication...</div>;

  if (!user) {
    toast.error("Unauthorized User");
    return <Navigate to={"/login"} state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;
