const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function getToken(): string | null {
  return localStorage.getItem("thinkit_token");
}

function authHeaders(): Record<string, string> {
  const token = getToken();
  if (token) {
    return { Authorization: `Bearer ${token}` };
  }
  return {};
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...authHeaders(),
    ...(options.headers as Record<string, string> || {}),
  };
  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(err.detail || "Request failed");
  }
  return res.json();
}

export interface Product {
  id: number;
  name: string;
  price: number;
  original_price: number | null;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  in_stock: boolean;
  description: string;
  delivery_time: string;
}

export interface CartItem {
  id: number;
  product_id: number;
  quantity: number;
  name: string;
  price: number;
  original_price: number | null;
  image: string;
  category: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  address?: string;
}

export interface Order {
  id: number;
  total: number;
  subtotal: number;
  discount: number;
  delivery_charge: number;
  promo_code: string | null;
  status: string;
  address: string;
  payment_method: string;
  created_at: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: number;
  product_id: number;
  product_name: string;
  product_image: string;
  price: number;
  quantity: number;
}

export interface PromoCode {
  code: string;
  discount_percent: number;
  min_order: number;
  description: string;
}

export const api = {
  // Auth
  signup: (data: { name: string; email: string; phone: string; password: string }) =>
    request<{ token: string; user: User }>("/api/auth/signup", { method: "POST", body: JSON.stringify(data) }),

  login: (data: { email: string; password: string }) =>
    request<{ token: string; user: User }>("/api/auth/login", { method: "POST", body: JSON.stringify(data) }),

  getMe: () => request<User>("/api/auth/me"),

  updateMe: (data: { name?: string; phone?: string; address?: string }) =>
    request<User>("/api/auth/me", { method: "PUT", body: JSON.stringify(data) }),

  // Products
  getProducts: (params?: { category?: string; search?: string; sort?: string; max_price?: number }) => {
    const q = new URLSearchParams();
    if (params?.category) q.set("category", params.category);
    if (params?.search) q.set("search", params.search);
    if (params?.sort) q.set("sort", params.sort);
    if (params?.max_price) q.set("max_price", String(params.max_price));
    const qs = q.toString();
    return request<Product[]>(`/api/products${qs ? `?${qs}` : ""}`);
  },

  getProduct: (id: number) => request<Product>(`/api/products/${id}`),

  getCategories: () => request<string[]>("/api/categories"),

  // Cart
  getCart: () => request<CartItem[]>("/api/cart"),

  addToCart: (product_id: number, quantity: number = 1) =>
    request<{ message: string }>("/api/cart", { method: "POST", body: JSON.stringify({ product_id, quantity }) }),

  updateCartItem: (product_id: number, quantity: number) =>
    request<{ message: string }>(`/api/cart/${product_id}`, { method: "PUT", body: JSON.stringify({ quantity }) }),

  removeFromCart: (product_id: number) =>
    request<{ message: string }>(`/api/cart/${product_id}`, { method: "DELETE" }),

  clearCart: () => request<{ message: string }>("/api/cart", { method: "DELETE" }),

  // Promos
  validatePromo: (code: string, subtotal: number) =>
    request<{ valid: boolean; code: string; discount_percent: number; discount_amount: number; description: string }>(
      "/api/promo/validate", { method: "POST", body: JSON.stringify({ code, subtotal }) }
    ),

  getPromos: () => request<PromoCode[]>("/api/promos"),

  // Orders
  createOrder: (data: { address: string; payment_method: string; promo_code?: string }) =>
    request<{ order_id: number; total: number; subtotal: number; discount: number; delivery_charge: number; status: string; message: string }>(
      "/api/orders", { method: "POST", body: JSON.stringify(data) }
    ),

  getOrders: () => request<Order[]>("/api/orders"),

  getOrder: (id: number) => request<Order>(`/api/orders/${id}`),
};

export function setToken(token: string) {
  localStorage.setItem("thinkit_token", token);
}

export function clearToken() {
  localStorage.removeItem("thinkit_token");
}

export function isLoggedIn(): boolean {
  return !!getToken();
}
