import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import TaskModal from "../../components/common/TaskModal";
import TaskViewModal from "../../components/common/TaskViewModal";
import ConfirmModal from "../../components/common/ConfirmModal";
import TaskTable from "../../components/common/TaskTable";

import {
  useAdminTasks,
  useAdminEditTask,
  useAdminDeleteTask,
} from "../../hook/useAdminTask";
import type { ITask } from "../../types";
import LoadingSkeleton from "../../components/UI/UX/LoadingSkelton";
import toast from "react-hot-toast";

const AdminTaskPage: React.FC = () => {
  const { state } = useLocation();
  const { userId, user } = state;
  const navigate = useNavigate();
  const [selectedTask, setSelectedTask] = useState<ITask | undefined>();
  const [viewTask, setViewTask] = useState<ITask | undefined>();
  const [taskToDelete, setTaskToDelete] = useState<string | undefined>();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);

  const { data: tasks = [], isLoading } = useAdminTasks(userId);
  const editTaskMutation = useAdminEditTask(userId);
  const deleteTaskMutation = useAdminDeleteTask(userId);

  const handleView = (task: ITask) => {
    setViewTask(task);
    setIsViewOpen(true);
  };

  const handleEdit = (task: ITask) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setTaskToDelete(id);
    setIsDeleteConfirmOpen(true);
  };

  const handleSaveTask = async (
    taskData: Partial<ITask> & { _id?: string }
  ) => {
    try {
      if (taskData._id) {
        await editTaskMutation.mutateAsync({
          ...taskData,
          _id: taskData._id!, // assert non-null
        });
        toast.success("Task updated successfully!");
      }
      setIsModalOpen(false);
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    }
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    try {
      await deleteTaskMutation.mutateAsync(taskToDelete);
      setIsDeleteConfirmOpen(false);
      toast.success("Task delete successfully!");
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <button
          onClick={() => navigate("/admin")}
          className="flex items-center text-white bg-gray-700 px-3 py-2 rounded-lg hover:bg-gray-600 transition"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>

        <h1 className="text-3xl font-bold">{user?.userName}'s Tasks</h1>
      </div>

      {isLoading ? (
        <LoadingSkeleton />
      ) : (
        <TaskTable
          tasks={tasks}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />
      )}

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        task={selectedTask}
      />

      <TaskViewModal
        isOpen={isViewOpen}
        onClose={() => setIsViewOpen(false)}
        task={viewTask}
      />

      <ConfirmModal
        isOpen={isDeleteConfirmOpen}
        onClose={() => setIsDeleteConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
        message="Delete this task?"
      />
    </div>
  );
};

export default AdminTaskPage;
