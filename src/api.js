export const api = {
  async request(path, options = {}) {
    const response = await fetch(`/api${path}`, {
      headers: { "Content-Type": "application/json", ...options.headers },
      ...options
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: "Request failed" }));
      throw new Error(error.message || "Request failed");
    }

    if (response.status === 204) return null;
    return response.json();
  },
  login: (payload) => api.request("/auth/login", { method: "POST", body: JSON.stringify(payload) }),
  register: (payload) => api.request("/auth/register", { method: "POST", body: JSON.stringify(payload) }),
  users: () => api.request("/users"),
  reminders: (userId) => api.request(`/reminders?userId=${userId}`),
  createReminder: (payload) => api.request("/reminders", { method: "POST", body: JSON.stringify(payload) }),
  updateReminder: (id, payload) => api.request(`/reminders/${id}`, { method: "PUT", body: JSON.stringify(payload) }),
  deleteReminder: (id) => api.request(`/reminders/${id}`, { method: "DELETE" }),
  announcements: () => api.request("/announcements"),
  createAnnouncement: (payload) => api.request("/announcements", { method: "POST", body: JSON.stringify(payload) }),
  feedback: () => api.request("/feedback"),
  createFeedback: (payload) => api.request("/feedback", { method: "POST", body: JSON.stringify(payload) })
};
