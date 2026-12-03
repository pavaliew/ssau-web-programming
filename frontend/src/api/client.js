const API_URL = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const tokenStorage = {
  getAccess: () => localStorage.getItem("access_token"),
  getRefresh: () => localStorage.getItem("refresh_token"),
  setTokens: (access, refresh) => {
    localStorage.setItem("access_token", access);
    localStorage.setItem("refresh_token", refresh);
  },
  clear: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
  },
};

async function tryRefreshToken() {
  const refreshToken = tokenStorage.getRefresh();
  if (!refreshToken) return false;

  const res = await fetch(`${API_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });

  if (!res.ok) {
    tokenStorage.clear();
    return false;
  }

  const data = await res.json();
  tokenStorage.setTokens(data.access_token, data.refresh_token);
  return true;
}

async function request(path, options = {}, retry = true) {
  const headers = { ...(options.headers || {}) };
  const token = tokenStorage.getAccess();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, { ...options, headers });

  if (res.status === 401 && retry && tokenStorage.getRefresh()) {
    const refreshed = await tryRefreshToken();
    if (refreshed) {
      return request(path, options, false);
    }
  }

  if (res.status === 204) return null;

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || `Ошибка запроса (${res.status})`);
  }
  return data;
}

export const api = {
  register(username, password) {
    return request("/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
  },

  async login(username, password) {
    const body = new URLSearchParams({ username, password });
    const data = await request("/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    tokenStorage.setTokens(data.access_token, data.refresh_token);
    return data;
  },

  getMe() {
    return request("/auth/me");
  },

  getMessages() {
    return request("/messages");
  },

  createMessage(content) {
    return request("/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content }),
    });
  },

  deleteMessage(id) {
    return request(`/messages/${id}`, { method: "DELETE" });
  },
};