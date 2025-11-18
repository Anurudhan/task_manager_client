import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import toast from "react-hot-toast";
import axiosClient from "../../api/axiosClient";
import { loginValidation } from "../../util/userValidation";

export const LoginPage = () => {

  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: loginValidation,

    onSubmit: async (values) => {
      try {
        const res = await axiosClient.post("/auth/login", {
          email: values.email,
          password: values.password,
        });

        toast.success("Login successful!");
        console.log(res.data);

        // STORE TOKEN IF YOUR BACKEND RETURNS TOKEN
        const token = res.data.token;
        localStorage.setItem("token", token);
        const user = res.data.user;
        if (user.isAdmin) {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }


      } catch (err: any) {
        toast.error(err.message);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Login
        </h2>

        <form className="space-y-5" onSubmit={formik.handleSubmit}>
          {/* Email */}
          <div>
            <label className="text-gray-300">Email</label>
            <input
              name="email"
              type="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full mt-2 px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none"
            />
            {formik.touched.email && formik.errors.email && (
              <span className="text-red-400 text-sm">{formik.errors.email}</span>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-gray-300">Password</label>
            <input
              name="password"
              type="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full mt-2 px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none"
            />
            {formik.touched.password && formik.errors.password && (
              <span className="text-red-400 text-sm">
                {formik.errors.password}
              </span>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 py-2 rounded-md hover:bg-blue-700 text-lg transition"
          >
            Login
          </button>
        </form>

        <p className="text-gray-400 text-center mt-4">
          Don't have an account?
          <Link to="/register" className="text-blue-400 ml-1 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};
