import { Navigate, Outlet } from "react-router-dom";
import { useAuthUser } from "../hook/useAuthUser";
import LoadingSkeleton from "../components/UI/UX/LoadingSkelton";

const AdminRoute = () => {
  const token = localStorage.getItem("token");

  const { data: user, isLoading, isError } = useAuthUser();

  if (!token) return <Navigate to="/login" />;

  if (isLoading) return <LoadingSkeleton />;

  if (isError || !user.isAdmin) return <Navigate to="/" />;

  return <Outlet />;
};

export default AdminRoute;
