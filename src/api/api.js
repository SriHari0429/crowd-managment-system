// src/api/api.js
import axios from "axios";
import { getToken, removeToken } from "./authService";

const api = axios.create({
  baseURL: "", // we will pass full domain in wrapper; keep blank
  headers: { "Content-Type": "application/json" },
  timeout: 15000
});

// optional: request interceptor to attach token (we also attach token in wrapper)
api.interceptors.request.use(cfg => {
  const token = getToken();
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

// central 401 handler (keeps minimal here — AuthProvider will also handle)
api.interceptors.response.use(
  r => r,
  err => {
    if (err.response && err.response.status === 401) {
      // Clear persisted token on 401
      removeToken();
      // don't attempt redirect here — pages should check token from context
    }
    return Promise.reject(err);
  }
);

export default api;
