import { adminDashboardMock } from "@/services/mock"
import type { AdminDashboard } from "@/services/types"

// Set to false in Phase 13 when the backend is ready
const USE_MOCK = true
const BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api"

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("gp_token")
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })
  const body = await res.json().catch(() => null)
  if (!res.ok) throw new Error(body?.error?.message ?? `Request failed (${res.status})`)
  return body as T
}

export async function getAdminDashboard(): Promise<AdminDashboard> {
  if (USE_MOCK) return adminDashboardMock
  return request<AdminDashboard>("/admin/dashboard")
}
