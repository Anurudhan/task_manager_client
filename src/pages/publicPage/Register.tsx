import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import toast from "react-hot-toast";
import axiosClient from "../../api/axiosClient";
import { signupValidation } from "../../util/userValidation";


export const RegisterPage = () => {
  const navigate = useNavigate();
  const formik = useFormik({
    initialValues: {
      userName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },

    validationSchema: signupValidation,

    onSubmit: async (values) => {
      try {
        const res = await axiosClient.post("/auth/register", {
          userName: values.userName,
          email: values.email,
          password: values.password,
        });

        toast.success("Registration successful!");
        navigate("/login")

        console.log(res.data);
      } catch (err: any) {
        toast.error(err.message);
      }
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md">
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          Register
        </h2>

        <form className="space-y-5" onSubmit={formik.handleSubmit}>
          {/* Username */}
          <div>
            <label className="text-gray-300">Username</label>
            <input
              name="userName"
              type="text"
              value={formik.values.userName}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full mt-2 px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none"
            />
            {formik.touched.userName && formik.errors.userName && (
              <span className="text-red-400 text-sm">
                {formik.errors.userName}
              </span>
            )}
          </div>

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

          {/* Confirm Password */}
          <div>
            <label className="text-gray-300">Confirm Password</label>
            <input
              name="confirmPassword"
              type="password"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="w-full mt-2 px-4 py-2 bg-gray-700 text-white rounded-md focus:outline-none"
            />
            {formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (
                <span className="text-red-400 text-sm">
                  {formik.errors.confirmPassword}
                </span>
              )}
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 py-2 rounded-md hover:bg-green-700 text-lg transition"
          >
            Register
          </button>
        </form>

        <p className="text-gray-400 text-center mt-4">
          Already have an account?
          <Link to="/login" className="text-blue-400 ml-1 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};
