// src/api/axiosInstance.ts
import axios from "axios";

// Create axios instance with base URL
const axiosInstance = axios.create({
  baseURL: `http://localhost:8080/v1/api`,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});
axiosInstance.defaults.withCredentials = true;
// Request interceptor: log every request
axiosInstance.interceptors.request.use(
  (config) => {
    console.log("Request:", config.method?.toUpperCase(), config.url, config.data);
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: log responses and handle errors globally
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error("Global API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default axiosInstance;
