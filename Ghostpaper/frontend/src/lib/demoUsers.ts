import type { Role } from "@/lib/roles"

export interface DemoUser {
  username: string
  password: string
  fullName: string
  role: Role
}

export const DEMO_USERS: DemoUser[] = [
  { username: "admin", password: "admin123", fullName: "Asha Admin", role: "admin" },
  { username: "setter1", password: "setter123", fullName: "Sam Setter", role: "setter" },
  { username: "trustee1", password: "trustee123", fullName: "Tara Trustee", role: "trustee" },
  { username: "centre1", password: "centre123", fullName: "Centre C001", role: "centre" },
  { username: "investigator1", password: "invest123", fullName: "Ivan Investigator", role: "investigator" },
]