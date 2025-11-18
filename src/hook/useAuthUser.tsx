import { useQuery } from "@tanstack/react-query";
import axios from "axios";

export const useAuthUser = () => {
  const token = localStorage.getItem("token");
  const backendUrl = import.meta.env.VITE_BACKEND_API
  return useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      const res = await axios.get(`${backendUrl}/auth/`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return res.data.user;
    },
    enabled: !!token, // only call if token exists
    retry: false,
  });
};
