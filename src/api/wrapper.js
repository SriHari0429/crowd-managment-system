// src/api/wrapper.js
import { getToken } from "./authService";

/**
 * callApi(domain, path, method, body)
 * returns: { ok: boolean, status: number, data: any, error?: string }
 */
export async function callApi(domain, path, method = "GET", body = undefined) {
  const base = (domain || "").replace(/\/+$/, "");
  const url = base + path;
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined
    });

    const text = await res.text();
    let parsed;
    try { parsed = JSON.parse(text); } catch { parsed = text; }

    if (res.status === 401) {
      return { ok: false, status: 401, data: parsed };
    }
    if (!res.ok) {
      return { ok: false, status: res.status, data: parsed };
    }
    return { ok: true, status: res.status, data: parsed };
  } catch (err) {
    return { ok: false, status: 0, error: err.message };
  }
}
