import { Outlet } from "react-router-dom";
import Footer from "../components/public/Footer";
import UserNavbar from "../components/user/UserNavbar";
import { useAuthUser } from "../hook/useAuthUser";

export default function PrivateLayout() { 
    const {data:user} = useAuthUser()
  return (
    <div>  
        <UserNavbar userName={user.userName} />
        <Outlet />
        <Footer />
    </div>
  );
}
