// src/pages/user/UserDashboard.tsx
import React, {  useState } from "react";
import type { ITask } from "../../types";
import TaskTable from "../../components/common/TaskTable";
import TaskModal from "../../components/common/TaskModal";
import TaskViewModal from "../../components/common/TaskViewModal";
import ConfirmModal from "../../components/common/ConfirmModal";
import { useAddTask, useDeleteTask, useEditTask, useTasks } from "../../hook/useTask";
import LoadingSkeleton from "../../components/UI/UX/LoadingSkelton";
import toast from "react-hot-toast";

const UserDashboard: React.FC = () => {
  const [viewTask, setViewTask] = useState<ITask | undefined>();
  const [isViewOpen, setIsViewOpen] = useState(false);

  const [taskToDelete, setTaskToDelete] = useState<string | undefined>();
  const [isDeleteConfirmOpen, setIsDeleteConfirmOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<ITask | undefined>();

  const { data: tasks = [], isLoading } = useTasks();
  const addTaskMutation = useAddTask();
  const editTaskMutation = useEditTask();
  const deleteTaskMutation = useDeleteTask();


  
  const handleAddTask = () => {
    setSelectedTask(undefined);
    setIsModalOpen(true);
  };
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
  const handleSaveTask = async (taskData: Partial<ITask> & { _id?: string }) => {
    try {
      if (taskData._id) {
        await editTaskMutation.mutateAsync(taskData as Required<Pick<ITask, "_id">> & Partial<ITask>);
        toast.success("Task updated successfully!");
      } else {
        await addTaskMutation.mutateAsync(taskData);
        toast.success("Task created successfully!");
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
      toast.success("Task deleted successfully!");
      setIsDeleteConfirmOpen(false);
      setTaskToDelete(undefined);
    } catch (err) {
      toast.error("Something went wrong");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 text-white px-6 py-8">
      <div className="px-6 py-8">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-3xl font-bold drop-shadow-lg">Your Tasks</h1>
          <button
            onClick={handleAddTask}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white font-semibold shadow-md"
          >
            + Add Task
          </button>
        </div>

        {isLoading ? (
        <LoadingSkeleton />
        ) :tasks.length === 0 ? (
          <div className="mt-10 text-center text-gray-400 text-lg">
            You have no tasks right now.
          </div>
        ) : (
          <TaskTable
            tasks={tasks}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
          />
        )}
      </div>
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
        message="Do you really want to delete this task?"
      />
    </div>
  );
};

export default UserDashboard;
