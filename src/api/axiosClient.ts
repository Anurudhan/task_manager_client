import axios from "axios";

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API,
  withCredentials: true,
});

// Attach token to every request
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Global Error Handler
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = "Something went wrong";

    // Backend sent message
    if (error.response?.data?.message) {
      message = error.response.data.message;
    }

    // Validation error array (Yup / JOI)
    if (Array.isArray(error.response?.data?.errors)) {
      message = error.response.data.errors.map((e: any) => e.msg).join(", ");
    }

    // Network / CORS error
    if (error.message === "Network Error") {
      message = "Cannot connect to server. Please try again later.";
    }

    // Unauthorized → Logout
    if (error.response?.status === 401) {
      message = "Session expired. Please login again.";
      localStorage.removeItem("token");
    }

    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
