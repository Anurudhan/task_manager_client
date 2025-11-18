import { Navigate, Outlet } from "react-router-dom";
import Navbar from "../components/public/Navbar";
import Footer from "../components/public/Footer";
import { useAuthUser } from "../hook/useAuthUser";

const PublicLayout = () => {
    const { data: user  } = useAuthUser();
     if (user) {
        return <Navigate to="/dashboard" replace />;
    }

  return (
    <>
      <div className="min-h-screen bg-gray-900 text-white">
        {/* Navbar here */}
        <Navbar />

        {/* Page content */}
        <div className="pt-4">
          <Outlet />
        </div>
        <Footer />
      </div>
    </>
  );
};

export default PublicLayout;
