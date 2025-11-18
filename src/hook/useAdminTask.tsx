import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ITask } from "../types";
import axiosClient from "../api/axiosClient";

// Fetch tasks of a specific user (Admin)
export const useAdminTasks = (userId: string) => {
  return useQuery<ITask[], Error>({
    queryKey: ["adminTasks", userId],
    queryFn: async () => {
      const { data } = await axiosClient.get(`/admin/users/${userId}/tasks`);
      return data.tasks || [];
    },
  });
};


// Edit task
export const useAdminEditTask = (userId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (task: Partial<ITask> & { _id: string }) => {
      const { data } = await axiosClient.put(`/admin/tasks/${task._id}`, task);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminTasks", userId] });
    },
  });
};

// Delete task
export const useAdminDeleteTask = (userId: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (taskId: string) => {
      await axiosClient.delete(`/admin/tasks/${taskId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminTasks", userId] });
    },
  });
};
