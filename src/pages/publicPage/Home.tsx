import { Link } from "react-router-dom";

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl md:text-6xl font-bold mb-6 text-center">
        Welcome to Task Manager
      </h1>
      <p className="text-lg text-gray-300 text-center max-w-xl mb-10">
        Organize your daily tasks, track progress, and stay productive with a
        simple and clean interface.
      </p>

      <div className="flex flex-col md:flex-row gap-4">
        <Link
          to="/login"
          className="px-6 py-3 bg-blue-600 rounded-md text-lg hover:bg-blue-700 text-center"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="px-6 py-3 bg-green-600 rounded-md text-lg hover:bg-green-700 text-center"
        >
          Register
        </Link>
      </div>
    </div>
  );
};
