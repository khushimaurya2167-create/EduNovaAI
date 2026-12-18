
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Common API request
const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("edunova_token");

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
};

// Student Login
export const loginUser = async (email, password) => {
  const data = await apiRequest("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

  if (data.token) {
    localStorage.setItem("edunova_token", data.token);
    localStorage.setItem("edunova_user", JSON.stringify(data.user));
  }

  return data;
};

// Student Registration
export const registerUser = async (name, email, password) => {
  const data = await apiRequest("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });

  if (data.token) {
    localStorage.setItem("edunova_token", data.token);
    localStorage.setItem("edunova_user", JSON.stringify(data.user));
  }

  return data;
};

// Gemini AI Chat
export const chatWithAI = async (message, history = []) => {
  return apiRequest("/ai/chat", {
    method: "POST",
    body: JSON.stringify({ message, history }),
  });
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem("edunova_token");
  localStorage.removeItem("edunova_user");
};

// Current logged-in student
export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("edunova_user"));
  } catch {
    return null;
  }
};

// Check login
export const isLoggedIn = () => {
  return Boolean(localStorage.getItem("edunova_token"));
};
