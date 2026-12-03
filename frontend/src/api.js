
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const API_BASE_URL = `${API_URL.replace(/\/+$/, "").replace(/\/api$/, "")}/api`;

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("careerpilot_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export const analyzer = axios.create({
  baseURL: import.meta.env.VITE_ANALYZER_URL || "http://localhost:8000"
});
