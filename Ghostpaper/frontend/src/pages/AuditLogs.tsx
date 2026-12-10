import { useState } from "react"
import {
    ClipboardList,
    Search,
    ShieldCheck,
    User,
    Clock,
    FileText,
} from "lucide-react"

import PageHeader from "@/components/PageHeader"

interface AuditLog {
    id: number
    user: string
    action: string
    module: string
    date: string
    time: string
    status: "Success" | "Warning"
}

const initialLogs: AuditLog[] = [
    {
        id: 1,
        user: "Admin",
        action: "Created examination paper",
        module: "Generate Papers",
        date: "11 Dec 2026",
        time: "09:30 AM",
        status: "Success",
    },
    {
        id: 2,
        user: "Admin",
        action: "Updated candidate details",
        module: "Manage Setters",
        date: "11 Dec 2026",
        time: "10:00 AM",
        status: "Success",
    },
    {
        id: 3,
        user: "Trustee",
        action: "Approval pending",
        module: "Paper Approval",
        date: "11 Dec 2026",
        time: "10:15 AM",
        status: "Warning",
    },
    {
        id: 4,
        user: "Admin",
        action: "Reviewed suspicious activity",
        module: "Investigation Reports",
        date: "11 Dec 2026",
        time: "10:45 AM",
        status: "Success",
    },
    {
        id: 5,
        user: "Admin",
        action: "Verified examination paper",
        module: "Integrity Monitoring",
        date: "11 Dec 2026",
        time: "11:00 AM",
        status: "Success",
    },
]

export default function AuditLogs() {
    const [logs] = useState<AuditLog[]>(initialLogs)
    const [search, setSearch] = useState("")
    const [filter, setFilter] = useState("All")

    const filteredLogs = logs.filter((log) => {
        const matchesSearch =
            log.user.toLowerCase().includes(search.toLowerCase()) ||
            log.action.toLowerCase().includes(search.toLowerCase()) ||
            log.module.toLowerCase().includes(search.toLowerCase())

        const matchesFilter =
            filter === "All" || log.status === filter

        return matchesSearch && matchesFilter
    })

    const successCount = logs.filter(
        (log) => log.status === "Success"
    ).length

    const warningCount = logs.filter(
        (log) => log.status === "Warning"
    ).length

    return (
        <div className="space-y-6">
            <PageHeader
                title="Audit Logs"
                description="Track and review activities performed across the examination system."
            />

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-card p-5">
                    <ClipboardList className="mb-3 size-7 text-blue-400" />
                    <p className="text-sm text-muted-foreground">Total Activities</p>
                    <h2 className="mt-1 text-2xl font-bold">{logs.length}</h2>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <ShieldCheck className="mb-3 size-7 text-green-400" />
                    <p className="text-sm text-muted-foreground">Successful Activities</p>
                    <h2 className="mt-1 text-2xl font-bold">{successCount}</h2>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <Clock className="mb-3 size-7 text-yellow-400" />
                    <p className="text-sm text-muted-foreground">Warnings</p>
                    <h2 className="mt-1 text-2xl font-bold">{warningCount}</h2>
                </div>
            </div>

            {/* Logs Table */}
            <div className="rounded-xl border border-border bg-card p-6">
                <div className="mb-5">
                    <h3 className="text-lg font-semibold">Activity History</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Search and filter recorded system activities.
                    </p>
                </div>

                <div className="mb-5 flex flex-col gap-3 sm:flex-row">
                    <div className="flex flex-1 items-center gap-2 rounded-lg border border-border bg-background px-3">
                        <Search className="size-4 text-muted-foreground" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search user, action or module..."
                            className="w-full bg-transparent py-3 text-sm outline-none"
                        />
                    </div>

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="rounded-lg border border-border bg-background px-3 py-3 text-sm"
                    >
                        <option value="All">All Activities</option>
                        <option value="Success">Success</option>
                        <option value="Warning">Warning</option>
                    </select>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-187.5 text-left text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted-foreground">
                                <th className="px-3 py-3">User</th>
                                <th className="px-3 py-3">Action</th>
                                <th className="px-3 py-3">Module</th>
                                <th className="px-3 py-3">Date</th>
                                <th className="px-3 py-3">Time</th>
                                <th className="px-3 py-3">Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredLogs.map((log) => (
                                <tr
                                    key={log.id}
                                    className="border-b border-border last:border-0"
                                >
                                    <td className="px-3 py-4">
                                        <span className="flex items-center gap-2">
                                            <User className="size-4 text-muted-foreground" />
                                            {log.user}
                                        </span>
                                    </td>

                                    <td className="px-3 py-4">{log.action}</td>

                                    <td className="px-3 py-4">
                                        <span className="flex items-center gap-2">
                                            <FileText className="size-4 text-muted-foreground" />
                                            {log.module}
                                        </span>
                                    </td>

                                    <td className="px-3 py-4">{log.date}</td>
                                    <td className="px-3 py-4">{log.time}</td>

                                    <td className="px-3 py-4">
                                        <span
                                            className={
                                                log.status === "Success"
                                                    ? "rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400"
                                                    : "rounded-full bg-yellow-500/10 px-3 py-1 text-xs text-yellow-400"
                                            }
                                        >
                                            {log.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}

                            {filteredLogs.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-3 py-8 text-center text-muted-foreground"
                                    >
                                        No matching audit records found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <p className="mt-4 text-sm text-muted-foreground">
                    Showing {filteredLogs.length} of {logs.length} records
                </p>
            </div>
        </div>
    )
}