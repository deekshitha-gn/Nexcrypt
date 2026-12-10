import { createContext, useContext, useState } from "react"
import type { ReactNode } from "react"
import { DEMO_USERS } from "@/lib/demoUsers"
import type { Role } from "@/lib/roles"

export interface User {
  username: string
  fullName: string
  role: Role
}

interface AuthContextValue {
  user: User | null
  login: (username: string, password: string) => Promise<User>
  logout: () => void
}

const STORAGE_KEY = "gp_user"
const AuthContext = createContext<AuthContextValue | null>(null)

function readStoredUser(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(readStoredUser)

  async function login(username: string, password: string): Promise<User> {
    await new Promise((resolve) => setTimeout(resolve, 400)) // pretend network delay
    const found = DEMO_USERS.find((u) => u.username === username && u.password === password)
    if (!found) throw new Error("Invalid username or password")
    const next: User = { username: found.username, fullName: found.fullName, role: found.role }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    setUser(next)
    return next
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider")
  return ctx
}