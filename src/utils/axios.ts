import axios from "axios";
import { useAuthStore } from "@/stores/auth";

// Tạo instance
const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  // timeout: 10000,
  // headers: {
  //   "ngrok-skip-browser-warning": "true",
  //   "Content-Type": "application/json",
  // },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // const auth = useAuthStore();
    // if (auth.user?.token) {
    //   config.headers["Authorization"] = `Bearer ${auth.user.token}`;
    // }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const auth = useAuthStore();

    if (error.response?.status === 401) {
      auth.logout();
      window.location.href = "/login"; // ép về login
    }

    return Promise.reject(error);
  }
);

export default api;
