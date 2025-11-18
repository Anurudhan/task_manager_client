// src/pages/admin/AdminUsersPage.tsx
import React, { useEffect, useState } from "react";
import type { IUser } from "../../types";
import UserTable from "../../components/common/userTable";
import axiosClient from "../../api/axiosClient";
import { useNavigate } from "react-router-dom";
import LoadingSkeleton from "../../components/UI/UX/LoadingSkelton";

const AdminDashboard: React.FC = () => {
  const [users, setUsers] = useState<IUser[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axiosClient.get("/admin/users");
      setUsers(res.data.users || []);
    } catch (err: any) {
      setError(err.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const handleView = (user: IUser) => {
    navigate("/admin/user-tasks", { state: { userId: user._id, user } });
    };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white px-6 py-8">
      <h1 className="text-3xl font-bold mb-4 drop-shadow-lg">All Users</h1>

      <p className="text-gray-400 mb-6">
        Below is a list of all registered users in the system.
      </p>

      {/* Loading State */}
      {loading && (
        <LoadingSkeleton />
      )}

      {/* Error State */}
      {error && (
        <p className="text-red-400 text-lg font-semibold">{error}</p>
      )}

      {/* Table */}
      {!loading && !error && <UserTable users={users} onView={handleView} />}
    </div>
  );
};

export default AdminDashboard;
