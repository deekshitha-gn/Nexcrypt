import { useState } from "react"
import {
    AlertTriangle,
    ClipboardList,
    FileSearch,
    CheckCircle,
    Clock,
    Eye,
} from "lucide-react"

import PageHeader from "@/components/PageHeader"
import { useExamShield } from "@/context/ExamShieldContext"

export default function InvestigationReports() {
    const {
        investigations,
        updateInvestigationStatus,
    } = useExamShield()

    const [filter, setFilter] = useState("All")

    const filteredCases =
        filter === "All"
            ? investigations
            : investigations.filter((item) => item.status === filter)

    const openCount = investigations.filter(
        (item) => item.status === "Open"
    ).length

    const reviewCount = investigations.filter(
        (item) => item.status === "Under Review"
    ).length

    const resolvedCount = investigations.filter(
        (item) => item.status === "Resolved"
    ).length

    return (
        <div className="space-y-6">
            <PageHeader
                title="Investigation Reports"
                description="Review suspicious examination activities and manage investigation cases."
            />

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-border bg-card p-5">
                    <ClipboardList className="mb-3 size-7 text-blue-400" />
                    <p className="text-sm text-muted-foreground">Total Cases</p>
                    <h2 className="mt-1 text-2xl font-bold">
                        {investigations.length}
                    </h2>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <AlertTriangle className="mb-3 size-7 text-red-400" />
                    <p className="text-sm text-muted-foreground">Open Cases</p>
                    <h2 className="mt-1 text-2xl font-bold">{openCount}</h2>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <Clock className="mb-3 size-7 text-yellow-400" />
                    <p className="text-sm text-muted-foreground">Under Review</p>
                    <h2 className="mt-1 text-2xl font-bold">{reviewCount}</h2>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <CheckCircle className="mb-3 size-7 text-green-400" />
                    <p className="text-sm text-muted-foreground">Resolved Cases</p>
                    <h2 className="mt-1 text-2xl font-bold">{resolvedCount}</h2>
                </div>
            </div>

            {/* Investigation Table */}
            <div className="rounded-xl border border-border bg-card p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h3 className="text-lg font-semibold">
                            Investigation Cases
                        </h3>
                        <p className="text-sm text-muted-foreground">
                            Review and update investigation status.
                        </p>
                    </div>

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
                    >
                        <option value="All">All Cases</option>
                        <option value="Open">Open</option>
                        <option value="Under Review">Under Review</option>
                        <option value="Resolved">Resolved</option>
                    </select>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-212.5 text-left text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted-foreground">
                                <th className="px-3 py-3">Case ID</th>
                                <th className="px-3 py-3">Candidate</th>
                                <th className="px-3 py-3">Examination</th>
                                <th className="px-3 py-3">Reported Issue</th>
                                <th className="px-3 py-3">Date</th>
                                <th className="px-3 py-3">Status</th>
                                <th className="px-3 py-3">Update Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCases.map((item) => (
                                <tr
                                    key={item.id}
                                    className="border-b border-border last:border-0"
                                >
                                    <td className="px-3 py-4">#{item.id}</td>

                                    <td className="px-3 py-4 font-medium">
                                        {item.candidate}
                                    </td>

                                    <td className="px-3 py-4">
                                        {item.subject}
                                    </td>

                                    <td className="px-3 py-4">
                                        {item.reason}
                                    </td>

                                    <td className="px-3 py-4">
                                        {item.createdAt}
                                    </td>

                                    <td className="px-3 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs ${item.status === "Open"
                                                ? "bg-red-500/10 text-red-400"
                                                : item.status === "Under Review"
                                                    ? "bg-yellow-500/10 text-yellow-400"
                                                    : "bg-green-500/10 text-green-400"
                                                }`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>

                                    <td className="px-3 py-4">
                                        <select
                                            value={item.status}
                                            onChange={(e) =>
                                                updateInvestigationStatus(
                                                    item.id,
                                                    e.target.value as
                                                    | "Open"
                                                    | "Under Review"
                                                    | "Resolved"
                                                )
                                            }
                                            className="rounded-lg border border-border bg-background px-2 py-2 text-xs"
                                        >
                                            <option value="Open">Open</option>
                                            <option value="Under Review">
                                                Under Review
                                            </option>
                                            <option value="Resolved">Resolved</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}

                            {filteredCases.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-3 py-8 text-center text-muted-foreground"
                                    >
                                        No investigation cases found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Investigation Guidelines */}
            <div className="rounded-xl border border-border bg-card p-6">
                <div className="flex items-center gap-3">
                    <FileSearch className="size-7 text-purple-400" />
                    <h3 className="text-lg font-semibold">
                        Investigation Guidelines
                    </h3>
                </div>

                <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                    <p className="flex items-start gap-2">
                        <Eye className="mt-0.5 size-4 shrink-0" />
                        Review recorded examination activity before making decisions.
                    </p>

                    <p className="flex items-start gap-2">
                        <ClipboardList className="mt-0.5 size-4 shrink-0" />
                        Maintain proper records of investigation findings.
                    </p>

                    <p className="flex items-start gap-2">
                        <CheckCircle className="mt-0.5 size-4 shrink-0" />
                        Update the case status after reviewing available evidence.
                    </p>
                </div>
            </div>
        </div>
    )
}