import type { ReactNode } from "react"

interface Props {
    title: string
    description?: string
    action?: ReactNode
}

export default function PageHeader({ title, description, action }: Props) {
    return (
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
                <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
                {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
            </div>
            {action}
        </div>
    )
}