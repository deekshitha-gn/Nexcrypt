import { Check, Clock, FlaskConical, Lock, ShieldAlert, Wifi, WifiOff, X } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export type Status =
  | "sealed" | "locked" | "released" | "denied" | "match" | "mismatch"
  | "online" | "offline" | "pending" | "approved" | "simulated"

const green = "border-emerald-400/40 bg-emerald-500/10 text-emerald-300"
const amber = "border-amber-400/40 bg-amber-500/10 text-amber-300"
const red = "border-red-400/40 bg-red-500/10 text-red-300"
const blue = "border-blue-400/40 bg-blue-500/10 text-blue-300"
const purple = "border-dashed border-violet-400/50 bg-violet-500/10 text-violet-300"

const map: Record<Status, { label: string; className: string; icon: LucideIcon }> = {
  sealed: { label: "SEALED", className: blue, icon: Lock },
  locked: { label: "LOCKED", className: amber, icon: Lock },
  released: { label: "RELEASED", className: green, icon: Check },
  denied: { label: "DENIED", className: red, icon: ShieldAlert },
  match: { label: "MATCH", className: green, icon: Check },
  mismatch: { label: "MISMATCH", className: red, icon: X },
  online: { label: "ONLINE", className: green, icon: Wifi },
  offline: { label: "OFFLINE", className: amber, icon: WifiOff },
  pending: { label: "PENDING", className: amber, icon: Clock },
  approved: { label: "APPROVED", className: green, icon: Check },
  simulated: { label: "SIMULATED", className: purple, icon: FlaskConical },
}

export default function StatusBadge({ status }: { status: Status }) {
  const { label, className, icon: Icon } = map[status]
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium", className)}>
      <Icon className="size-3.5" />
      {label}
    </span>
  )
}