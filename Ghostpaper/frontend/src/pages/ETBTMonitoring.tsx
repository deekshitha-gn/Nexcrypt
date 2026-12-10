import { useNavigate } from "react-router-dom"
import { useExamShield } from "@/context/ExamShieldContext"
import { useState } from "react"
import {
    Activity,
    AlertTriangle,
    Clock,
    Monitor,
    Users,
    Eye,
    Maximize,
    CheckCircle,
} from "lucide-react"

import PageHeader from "@/components/PageHeader"

export default function ETBTMonitoring() {
    const navigate = useNavigate()

    const { candidates, createInvestigation } = useExamShield()

    const [filter, setFilter] = useState("All")

    const filteredCandidates =
        filter === "All"
            ? candidates
            : candidates.filter((candidate) => candidate.status === filter)

    const activeCount = candidates.filter(
        (candidate) => candidate.status === "Active"
    ).length

    const warningCount = candidates.filter(
        (candidate) => candidate.status === "Warning"
    ).length

    const flaggedCount = candidates.filter(
        (candidate) => candidate.status === "Flagged"
    ).length

    return (
        <div className="space-y-6">
            <PageHeader
                title="ETBT Monitoring"
                description="Exam-Time Behaviour Tracking and candidate activity monitoring."
            />

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-border bg-card p-5">
                    <Users className="mb-3 size-7 text-blue-400" />
                    <p className="text-sm text-muted-foreground">Total Candidates</p>
                    <h2 className="mt-1 text-2xl font-bold">{candidates.length}</h2>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <Activity className="mb-3 size-7 text-green-400" />
                    <p className="text-sm text-muted-foreground">Active Candidates</p>
                    <h2 className="mt-1 text-2xl font-bold">{activeCount}</h2>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <AlertTriangle className="mb-3 size-7 text-yellow-400" />
                    <p className="text-sm text-muted-foreground">Warnings</p>
                    <h2 className="mt-1 text-2xl font-bold">{warningCount}</h2>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <Eye className="mb-3 size-7 text-red-400" />
                    <p className="text-sm text-muted-foreground">Flagged Candidates</p>
                    <h2 className="mt-1 text-2xl font-bold">{flaggedCount}</h2>
                </div>
            </div>

            {/* Monitoring Overview */}
            <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-5 text-lg font-semibold">
                    Behaviour Monitoring Overview
                </h3>

                <div className="grid gap-5 sm:grid-cols-3">
                    <div className="flex items-center gap-3">
                        <Monitor className="size-8 text-blue-400" />
                        <div>
                            <p className="font-medium">Tab Switching</p>
                            <p className="text-sm text-muted-foreground">
                                Track tab changes
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Maximize className="size-8 text-purple-400" />
                        <div>
                            <p className="font-medium">Fullscreen Exit</p>
                            <p className="text-sm text-muted-foreground">
                                Track fullscreen exits
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Clock className="size-8 text-green-400" />
                        <div>
                            <p className="font-medium">Activity Time</p>
                            <p className="text-sm text-muted-foreground">
                                Track recent activity
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Candidate Table */}
            <div className="rounded-xl border border-border bg-card p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h3 className="text-lg font-semibold">
                            Candidate Monitoring
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Review candidate behaviour during examinations.
                        </p>
                    </div>

                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="rounded-lg border border-border bg-background px-3 py-2 text-sm"
                    >
                        <option value="All">All Candidates</option>
                        <option value="Active">Active</option>
                        <option value="Warning">Warning</option>
                        <option value="Flagged">Flagged</option>
                    </select>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-237.5 text-left text-sm">
                        <thead>
                            <tr className="border-b border-border text-muted-foreground">
                                <th className="px-3 py-3">Candidate</th>
                                <th className="px-3 py-3">Exam</th>
                                <th className="px-3 py-3">Tab Switches</th>
                                <th className="px-3 py-3">Fullscreen Exits</th>
                                <th className="px-3 py-3">Status</th>
                                <th className="px-3 py-3">Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCandidates.map((candidate) => (
                                <tr
                                    key={candidate.id}
                                    className="border-b border-border last:border-0"
                                >
                                    <td className="px-3 py-4 font-medium">
                                        {candidate.name}
                                    </td>

                                    <td className="px-3 py-4 text-muted-foreground">
                                        {candidate.subject}
                                    </td>

                                    <td className="px-3 py-4">
                                        {candidate.tabSwitches}
                                    </td>

                                    <td className="px-3 py-4">
                                        {candidate.fullscreenExits}
                                    </td>

                                    <td className="px-3 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${candidate.status === "Active"
                                                ? "bg-green-500/10 text-green-400"
                                                : candidate.status === "Warning"
                                                    ? "bg-yellow-500/10 text-yellow-400"
                                                    : "bg-red-500/10 text-red-400"
                                                }`}
                                        >
                                            {candidate.status}
                                        </span>
                                    </td>

                                    {/* Create Investigation Button */}
                                    <td className="px-3 py-4">
                                        <button
                                            onClick={() => {
                                                createInvestigation(
                                                    candidate.name,
                                                    candidate.subject,
                                                    `Tab switches: ${candidate.tabSwitches}, Fullscreen exits: ${candidate.fullscreenExits}`
                                                )

                                                navigate("/admin/investigations")
                                            }}
                                            className="whitespace-nowrap rounded-lg bg-blue-600 px-3 py-2 text-white hover:bg-blue-700"
                                        >
                                            Create Investigation
                                        </button>
                                    </td>
                                </tr>
                            ))}

                            {filteredCandidates.length === 0 && (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-3 py-8 text-center text-muted-foreground"
                                    >
                                        No candidates found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Recent Alerts */}
            <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-4 text-lg font-semibold">
                    Recent Behaviour Alerts
                </h3>

                <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <AlertTriangle className="mt-1 size-5 text-yellow-400" />
                        <div>
                            <p className="font-medium">
                                Multiple tab switches detected
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Priya Sharma - Mathematics examination
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <AlertTriangle className="mt-1 size-5 text-red-400" />
                        <div>
                            <p className="font-medium">
                                Repeated fullscreen exits
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Sneha R - Chemistry examination
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <CheckCircle className="mt-1 size-5 text-green-400" />
                        <div>
                            <p className="font-medium">
                                Candidate activity recorded
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Rahul Kumar - Computer Science examination
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}