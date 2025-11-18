import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import type { ITask } from "../../types";

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Partial<ITask> & { _id?: string }) => void;
  task?: ITask; // edit mode
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave, task }) => {
  const validationSchema = Yup.object({
    title: Yup.string()
      .min(3, "Title must be at least 3 characters")
      .required("Title is required"),
    description: Yup.string()
      .min(10, "Description must be at least 10 characters")
      .required("Description is required"),
    status: Yup.string()
      .oneOf(["pending", "in-progress", "completed"])
      .required(),
    priority: Yup.string()
      .oneOf(["low", "medium", "high"])
      .required("Priority is required"),
    dueDate: Yup.date()
      .required("Due date is required")
      .min(
        new Date(new Date().setDate(new Date().getDate() + 1)),
        "Due date must be in the future"
      ),
  });

  const formik = useFormik({
    initialValues: {
      title: task?.title || "",
      description: task?.description || "",
      status: task?.status || "pending",
      priority: task?.priority || "low",
      dueDate: task?.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : "",
    },
    validationSchema,
    onSubmit: (values) => {
      onSave({
        _id: task?._id,
        title: values.title,
        description: values.description,
        status: values.status as "pending" | "in-progress" | "completed",
        priority: values.priority as "low" | "medium" | "high",
        dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : undefined,
      });
      formik.resetForm();
      onClose();
    },
    enableReinitialize: true,
  });

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <div className="bg-gray-900 rounded-lg w-full max-w-md p-6 shadow-lg">
        <h2 className="text-xl font-bold mb-4">{task ? "Edit Task" : "Add Task"}</h2>
        <form onSubmit={formik.handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-1">Title</label>
            <input
              type="text"
              {...formik.getFieldProps("title")}
              className="w-full px-3 py-2 rounded bg-gray-800 text-white"
            />
            {formik.touched.title && formik.errors.title && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.title}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 mb-1">Description</label>
            <textarea
              {...formik.getFieldProps("description")}
              className="w-full px-3 py-2 rounded bg-gray-800 text-white"
              rows={3}
            />
            {formik.touched.description && formik.errors.description && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.description}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 mb-1">Status</label>
            <select
              {...formik.getFieldProps("status")}
              className="w-full px-3 py-2 rounded bg-gray-800 text-white"
              disabled={!task} // only editable in edit mode
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-300 mb-1">Priority</label>
            <select
              {...formik.getFieldProps("priority")}
              className="w-full px-3 py-2 rounded bg-gray-800 text-white"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            {formik.touched.priority && formik.errors.priority && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.priority}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-300 mb-1">Due Date</label>
            <input
              type="date"
              {...formik.getFieldProps("dueDate")}
              className="w-full px-3 py-2 rounded bg-gray-800 text-white"
            />
            {formik.touched.dueDate && formik.errors.dueDate && (
              <p className="text-red-500 text-sm mt-1">{formik.errors.dueDate}</p>
            )}
          </div>

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={() => {
                formik.resetForm(); // <-- RESET FORM WHEN CANCEL
                onClose();
            }}
              className="px-4 py-2 rounded bg-gray-700 hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700"
            >
              {task ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
