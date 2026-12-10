import { NavLink } from "react-router-dom"
import { ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"
import { navByRole, roleHome, roleLabels } from "@/lib/roles"
import type { Role } from "@/lib/roles"

interface Props {
  role: Role
  onNavigate?: () => void
}

export default function Sidebar({ role, onNavigate }: Props) {
  return (
    <div className="flex h-full flex-col bg-card">
      <div className="flex items-center gap-2 px-5 py-5">
        <div className="grid size-9 place-items-center rounded-xl bg-linear-to-br from-[#2F7BFF] to-[#8B5CF6]">
          <ShieldCheck className="size-5 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold leading-none">Ghost Paper</p>
          <p className="text-xs text-muted-foreground">ExamShield</p>
        </div>
      </div>
      <p className="px-5 pb-2 text-xs uppercase tracking-wider text-muted-foreground">{roleLabels[role]}</p>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3">
        {navByRole[role].map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === roleHome[role]}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                isActive ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )
            }
          >
            <item.icon className="size-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="m-3 rounded-xl border border-border bg-muted/50 p-3 text-xs text-muted-foreground">
        <span className="font-medium text-foreground">Prototype mode</span>
        <br />
        Mock data until the backend is connected.
      </div>
    </div>
  )
}