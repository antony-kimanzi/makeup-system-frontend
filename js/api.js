// api.js
// In development, VITE_API_BASE_URL is typically empty, using relative paths with Vite proxy
// In production, it's the complete backend URL, for example https://your-backend.onrender.com
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

let onUnauthorized;

export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}

export async function api(path, options = {}) {
  // 1. Initialize headers properly
  const headers = new Headers(options.headers || {});

  // 2. Attach JSON content type if there is a body
  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

  // 3. Make the fetch request
  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    ...options,
    headers, // 4. Pass the headers here!
    credentials: "include", // Ensure this is "include" for cross-origin
  });

  if (response.status === 204) return null;

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 401) onUnauthorized?.();
    throw new Error(body?.error || `The request failed (${response.status}).`);
  }
  return body;
}
