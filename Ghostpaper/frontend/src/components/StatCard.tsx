import { motion } from "motion/react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

type Tone = "blue" | "purple" | "pink" | "plain"

const tones: Record<Tone, string> = {
  blue: "bg-gradient-to-br from-[#2F7BFF] to-[#1D4ED8] text-white",
  purple: "bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-white",
  pink: "bg-gradient-to-br from-[#D946EF] to-[#9333EA] text-white",
  plain: "border border-border bg-card text-card-foreground",
}

interface Props {
  label: string
  value: string | number
  hint?: string
  icon: LucideIcon
  tone?: Tone
}

export default function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "plain",
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn(
        "rounded-2xl p-5 shadow-lg",
        tones[tone]
      )}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm opacity-80">{label}</p>

          <p className="mt-2 text-3xl font-semibold tracking-tight">
            {typeof value === "number"
              ? value.toLocaleString()
              : value}
          </p>

          {hint && (
            <p className="mt-1 text-xs opacity-70">
              {hint}
            </p>
          )}
        </div>

        <div className="rounded-xl bg-white/15 p-2">
          <Icon className="size-5" />
        </div>
      </div>
    </motion.div>
  )
}