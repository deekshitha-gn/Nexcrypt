import { Copy } from "lucide-react"
import { toast } from "sonner"

export default function HashChip({ value }: { value: string }) {
  const short = value.length > 16 ? `${value.slice(0, 8)}…${value.slice(-6)}` : value

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      toast.success("Hash copied")
    } catch {
      toast.error("Copy failed")
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      title={value}
      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-muted px-2 py-1 font-mono text-xs text-muted-foreground hover:text-foreground"
    >
      {short}
      <Copy className="size-3" />
    </button>
  )
}