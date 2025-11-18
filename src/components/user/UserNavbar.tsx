// src/components/user/UserNavbar.tsx
import { useQueryClient } from "@tanstack/react-query";
import React from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

interface UserNavbarProps {
  userName: string;
}

const UserNavbar: React.FC<UserNavbarProps> = ({ userName }) => {
  const navigate = useNavigate();
 const queryClient = useQueryClient();
  const handleLogout = () => {
    localStorage.removeItem("token"); // remove JWT
    queryClient.removeQueries({ queryKey: ["authUser"] });
    toast.success("your successfully logout")
    navigate("/login");               // redirect to login page
  };

  return (
    <nav className="bg-gray-800 p-4 flex justify-between items-center">
      <h1 className="text-white text-xl font-bold">Task Manager</h1>
      <div className="flex items-center gap-4">
        <span className="text-gray-200">Hello, {userName}</span>
        <button
          onClick={handleLogout}
          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default UserNavbar;
