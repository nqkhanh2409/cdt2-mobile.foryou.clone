import axios from "axios";
import { useAuthStore } from "@/stores/auth";
import { getDeviceInfo } from "./device";

// Tạo instance
const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  // timeout: 10000,
  headers: {
    // "ngrok-skip-browser-warning": "true",
    Accept: "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  async (config) => {
    // Thêm thông tin thiết bị vào headers
    const deviceInfo = await getDeviceInfo();
    if (deviceInfo) {
      const dataDeviceInfo = {
        uuid: deviceInfo.id.identifier,
        platform: deviceInfo.info.platform,
        osVersion: deviceInfo.info.osVersion,
      };
      config.headers["X-Device-Info"] = JSON.stringify(dataDeviceInfo);
    }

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
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default api;
