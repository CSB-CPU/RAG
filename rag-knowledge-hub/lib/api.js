const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export function getAccessToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("knowledge_hub_token");
}

export function saveAuth(auth) {
  window.localStorage.setItem("knowledge_hub_token", auth.access_token);
  window.localStorage.setItem("knowledge_hub_user", JSON.stringify(auth.user));
}

export function clearAuth() {
  window.localStorage.removeItem("knowledge_hub_token");
  window.localStorage.removeItem("knowledge_hub_user");
}

export async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  if (options.body && !(options.body instanceof FormData)) headers.set("Content-Type", "application/json");
  const token = getAccessToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers });
  if (!response.ok) {
    let detail = "请求失败";
    try { detail = (await response.json()).detail || detail; } catch {}
    if (response.status === 401 && typeof window !== "undefined") clearAuth();
    throw new Error(detail);
  }
  if (response.status === 204) return null;
  return response.json();
}

export const authApi = {
  login: (payload) => apiRequest("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  register: (payload) => apiRequest("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  me: () => apiRequest("/users/me"),
};

export const documentsApi = {
  list: () => apiRequest("/documents"),
  summary: () => apiRequest("/documents/summary"),
  remove: (id) => apiRequest(`/documents/${id}`, { method: "DELETE" }),
};
