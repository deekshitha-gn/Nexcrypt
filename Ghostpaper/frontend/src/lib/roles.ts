import {
  Activity, BookOpen, Building2, Clock, Cpu, FileText, History, Layers,
  LayoutDashboard, Link2, ListChecks, Lock,Monitor, Plus, ScrollText, Search,
  ShieldCheck, Users,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

export type Role = "admin" | "setter" | "trustee" | "centre" | "investigator"

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
}

export const roleLabels: Record<Role, string> = {
  admin: "Admin",
  setter: "Setter",
  trustee: "Trustee",
  centre: "Examination Centre",
  investigator: "Investigator",
}

export const roleHome: Record<Role, string> = {
  admin: "/admin",
  setter: "/setter",
  trustee: "/trustee",
  centre: "/centre",
  investigator: "/investigator",
}

export const navByRole: Record<Role, NavItem[]> = {
  admin: [
    { label: "Dashboard", to: "/admin", icon: LayoutDashboard },
    { label: "Manage Setters", to: "/admin/setters", icon: Users },
    { label: "Manage Topics", to: "/admin/topics", icon: Layers },
    { label: "Manage Questions", to: "/admin/questions", icon: BookOpen },
    { label: "Generate Papers", to: "/admin/generate", icon: Cpu },
    { label: "Examination Centres", to: "/admin/centres", icon: Building2 },
    { label: "Assign Papers", to: "/admin/assign", icon: Link2 },
    { label: "Schedule Release", to: "/admin/release", icon: Clock },
    { label: "Integrity Monitoring", to: "/admin/integrity-monitoring", icon: ShieldCheck },
    {label: "ETBT Monitoring",to: "/admin/etbt-monitoring",icon: Monitor,},
    { label: "Investigation Reports", to: "/admin/investigations", icon: Search },
    { label: "Audit Logs", to: "/admin/audit", icon: ScrollText },
  ],
  setter: [
    { label: "Dashboard", to: "/setter", icon: LayoutDashboard },
    { label: "Add Question", to: "/setter/add", icon: Plus },
    { label: "My Questions", to: "/setter/questions", icon: ListChecks },
  ],
  trustee: [
    { label: "Dashboard", to: "/trustee", icon: LayoutDashboard },
    { label: "Approval Requests", to: "/trustee/approve", icon: Lock },
    { label: "Approval History", to: "/trustee/history", icon: History },
  ],
  centre: [
    { label: "Dashboard", to: "/centre", icon: LayoutDashboard },
    { label: "My Paper", to: "/centre/paper", icon: FileText },
  ],
  investigator: [
    { label: "Dashboard", to: "/investigator", icon: LayoutDashboard },
    { label: "New Investigation", to: "/investigator/new", icon: Search },
    { label: "Cases", to: "/investigator/cases", icon: Activity },
  ],
}