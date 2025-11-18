import { Navigate, Outlet } from "react-router-dom";
import { useAuthUser } from "../hook/useAuthUser";
import LoadingSkeleton from "../components/UI/UX/LoadingSkelton";

const PrivateRoute = () => {
  const token = localStorage.getItem("token");
  const {  isLoading, isError } = useAuthUser();

  if (!token) return <Navigate to="/login" />;

  if (isLoading) return <LoadingSkeleton />

  if (isError) return <Navigate to="/login" />;

  return <Outlet />;
};

export default PrivateRoute;
