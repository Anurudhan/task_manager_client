import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { ITask } from "../types";
import axiosClient from "../api/axiosClient";

// Fetch user tasks
export const useTasks = () => {
  return useQuery<ITask[], Error>({
    queryKey: ["tasks"], // <-- must be inside an object
    queryFn: async () => {
      const { data } = await axiosClient.get("/tasks");
      return data.tasks || [];
    },
  });
};

// Add task
export const useAddTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (task: Partial<ITask>) => {
      const { data } = await axiosClient.post("/tasks", task);
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
};

// Edit task
export const useEditTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (task: Partial<ITask> & { _id: string }) => {
      const { data } = await axiosClient.put(`/tasks/${task._id}`, task);
      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
};

// Delete task
export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (taskId: string) => {
      await axiosClient.delete(`/tasks/${taskId}`);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  });
};
