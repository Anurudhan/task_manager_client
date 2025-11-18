import type { TaskTableProps } from "../../types";

const TaskTable: React.FC<TaskTableProps> = ({ tasks, onEdit, onDelete, onView }) => {
  return (
    <div className="w-full overflow-x-auto mt-6">
      <table className="w-full text-left border-separate border-spacing-y-3">
        <thead>
          <tr className="text-gray-300 uppercase text-sm tracking-wider">
            <th className="px-4 py-2">Title</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Priority</th>
            <th className="px-4 py-2">Due Date</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <tr
              key={task._id}
              className="bg-gray-800/60 backdrop-blur-md hover:bg-gray-700/60 transition-all shadow-md shadow-purple-800/20 rounded-xl"
            >
              <td className="px-4 py-3 font-semibold text-white">{task.title}</td>
              <td className="px-4 py-3 capitalize text-gray-300">{task.status}</td>
              <td className="px-4 py-3 capitalize text-gray-300">{task.priority}</td>
              <td className="px-4 py-3 text-gray-300">
                {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : "—"}
              </td>

              <td className="px-4 py-3 flex gap-2">
                <button
                  onClick={() => onView(task)}
                  className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-500 rounded-md text-white transition-transform hover:scale-105"
                >
                  View
                </button>

                <button
                  onClick={() => onEdit(task)}
                  className="px-3 py-1 text-sm bg-green-600 hover:bg-green-500 rounded-md text-white transition-transform hover:scale-105"
                >
                  Edit
                </button>

                <button
                  onClick={() => onDelete(task._id)}
                  className="px-3 py-1 text-sm bg-red-600 hover:bg-red-500 rounded-md text-white transition-transform hover:scale-105"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskTable;