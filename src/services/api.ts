import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5001";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth
export const authAPI = {
  register: (data: { name: string; email: string; password: string; role: string }) =>
    api.post("/api/auth/register", data),
  login: (data: { email: string; password: string }) =>
    api.post("/api/auth/login", data),
};

// Products
export const productsAPI = {
  getAll: () => api.get("/api/products"),
  getMy: () => api.get("/api/products/my"),
  create: (data: FormData | Record<string, unknown>) => api.post("/api/products", data),
  delete: (productId: string) => api.delete(`/api/products/${productId}`),
};

// Cart
export const cartAPI = {
  get: () => api.get("/api/cart"),
  add: (data: { productId: string; quantity: number }) => api.post("/api/cart", data),
  remove: (id: string) => api.delete(`/api/cart/${id}`),
};

// Orders
export const ordersAPI = {
  checkout: (data: { paymentConfirmed: boolean; address: string }) =>
    api.post("/api/orders/checkout", data),
  updateStatus: (id: string, status: string) =>
    api.put(`/api/orders/${id}/status`, { status }),
  getAll: () => api.get("/api/orders"),
};

// Users
export const usersAPI = {
  getMe: () => api.get("/api/users/me"),
  updateMe: (data: Record<string, unknown>) => api.put("/api/users/me", data),
};

// ─── NEW: Disease Detection ─────────────────────────────────────────────────
export const diseaseAPI = {
  predict: (formData: FormData, lang = "en") =>
    api.post(`/api/disease/predict?lang=${lang}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
      timeout: 60000,
    }),
  getByName: (name: string, lang = "en") =>
    api.get(`/api/disease/${encodeURIComponent(name)}?lang=${lang}`),
  getAll: (lang = "en") => api.get(`/api/diseases?lang=${lang}`),
};

// ─── NEW: Education ─────────────────────────────────────────────────────────
export const educationAPI = {
  getAll: (params?: { disease?: string; type?: string; search?: string }) =>
    api.get("/api/education", { params }),
  getByDisease: (disease: string) =>
    api.get(`/api/education/disease/${encodeURIComponent(disease)}`),
};

// ─── NEW: Chatbot ───────────────────────────────────────────────────────────
export const chatbotAPI = {
  send: (message: string) => api.post("/api/chatbot", { message }),
};

// ─── NEW: Crop Recommendation ───────────────────────────────────────────────
export const cropAPI = {
  recommend: (data: { soil_type?: string; season?: string; region?: string; lang?: string }) =>
    api.post("/api/crop-recommendation", data),
  getOptions: () => api.get("/api/crop-recommendation/options"),
};

// ─── NEW: Translations ─────────────────────────────────────────────────────
export const translationsAPI = {
  get: (lang: string) => api.get(`/api/translations/${lang}`),
  getAll: () => api.get("/api/translations"),
};

export default api;
