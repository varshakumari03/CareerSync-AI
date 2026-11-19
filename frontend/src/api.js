import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api"
});
api.interceptors.request.use(config => {
  const token = localStorage.getItem("careerpilot_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const analyzer = axios.create({
  baseURL: import.meta.env.VITE_ANALYZER_URL || "http://localhost:8000"
});
