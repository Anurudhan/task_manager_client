import type { UserTableProps } from "../../types";

const UserTable: React.FC<UserTableProps> = ({ users, onView }) => {
  return (
    <div className="w-full overflow-x-auto mt-6">
      <table className="w-full text-left border-separate border-spacing-y-3">
        <thead>
          <tr className="text-gray-300 uppercase text-sm tracking-wider">
            <th className="px-4 py-2">Username</th>
            <th className="px-4 py-2">Email</th>
            <th className="px-4 py-2">Role</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr
              key={user._id}
              className="bg-gray-800/60 backdrop-blur-md hover:bg-gray-700/60 transition-all shadow-md shadow-cyan-500/20 rounded-xl"
            >
              <td className="px-4 py-3 font-semibold text-white">
                {user.userName}
              </td>

              <td className="px-4 py-3 text-gray-300">{user.email}</td>

              <td className="px-4 py-3">
                {user.isAdmin ? (
                  <span className="text-cyan-400 font-semibold">Admin</span>
                ) : (
                  <span className="text-purple-400 font-semibold">User</span>
                )}
              </td>

              <td className="px-4 py-3">
                <button
                  onClick={() => onView(user)}
                  className="px-3 py-1 text-sm bg-blue-600 hover:bg-blue-500 rounded-md text-white transition-transform hover:scale-105"
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;