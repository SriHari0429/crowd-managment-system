// src/api/authService.js
import api from "./api";

// token helpers
export function saveToken(token) {
  localStorage.setItem("ks_jwt", token);
}
export function getToken() {
  return localStorage.getItem("ks_jwt");
}
export function removeToken() {
  localStorage.removeItem("ks_jwt");
}

// "raw" login that accepts domain + credentials and returns structured result
export async function loginRequest(domain, credentials) {
  try {
    const url = (domain || "").replace(/\/+$/, "") + "/api/auth/login";
    const res = await api.post(url, credentials, { headers: { "Content-Type": "application/json" }});
    // axios resolves non-2xx as throw, but keep structure:
    return { ok: true, status: res.status, data: res.data };
  } catch (err) {
    if (err.response) {
      return { ok: false, status: err.response.status, data: err.response.data };
    }
    return { ok: false, status: 0, error: err.message };
  }
}
