import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VIYE_API_URL || "http://127.0.0.1:5001/api",
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token automatically to every outgoing request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Automatically clear bad/expired tokens on 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status == 401) {
      localStorage.removeItem("token");
    }
    return Promise.reject(error);
  },
);

export default api;
