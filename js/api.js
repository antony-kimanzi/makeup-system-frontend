// api.js
// In development, VITE_API_BASE_URL is typically empty, using relative paths with Vite proxy
// In production, it's the complete backend URL, for example https://your-backend.onrender.com
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "";

export async function api(path, options = {}) {
  // ...
  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    // Concatenate with your existing /api prefix
    ...options,
    headers,
    credentials: "same-origin", // Note: If it's cross-origin, this needs to change to "include"
  });
  // ...
}

let onUnauthorized;

export function setUnauthorizedHandler(handler) {
  onUnauthorized = handler;
}
