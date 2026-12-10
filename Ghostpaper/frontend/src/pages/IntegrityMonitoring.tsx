import { useState } from "react"
import {
    Activity,
    AlertTriangle,
    CheckCircle,
    FileCheck,
    ShieldCheck,
    XCircle,
} from "lucide-react"

import PageHeader from "@/components/PageHeader"

const IntegrityMonitoring = () => {
    const [paperHash, setPaperHash] = useState("")
    const [verificationMessage, setVerificationMessage] = useState("")

    const verifyPaper = () => {
        if (!paperHash.trim()) {
            setVerificationMessage("Please enter a paper hash.")
            return
        }

        setVerificationMessage(
            "Demo verification completed. Connect the backend for real verification."
        )
    }

    const activities = [
        {
            title: "Paper integrity check",
            detail: "Sample examination paper verified",
            time: "10:30 AM",
            status: "Verified",
        },
        {
            title: "Unusual login attempt",
            detail: "Demo security alert",
            time: "10:15 AM",
            status: "Warning",
        },
        {
            title: "Audit record created",
            detail: "Administrator activity recorded",
            time: "09:45 AM",
            status: "Verified",
        },
    ]

    return (
        <div className="space-y-6">
            <PageHeader
                title="Integrity Monitoring"
                description="Monitor examination security and paper integrity."
            />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-xl border border-border bg-card p-5">
                    <ShieldCheck className="mb-3 size-7 text-green-400" />
                    <p className="text-sm text-muted-foreground">System Status</p>
                    <h3 className="mt-1 text-xl font-semibold">Protected</h3>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <FileCheck className="mb-3 size-7 text-blue-400" />
                    <p className="text-sm text-muted-foreground">Papers Verified</p>
                    <h3 className="mt-1 text-xl font-semibold">24</h3>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <AlertTriangle className="mb-3 size-7 text-yellow-400" />
                    <p className="text-sm text-muted-foreground">Security Alerts</p>
                    <h3 className="mt-1 text-xl font-semibold">2</h3>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <Activity className="mb-3 size-7 text-purple-400" />
                    <p className="text-sm text-muted-foreground">Monitoring Events</p>
                    <h3 className="mt-1 text-xl font-semibold">156</h3>
                </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-2 text-lg font-semibold">
                    Paper Integrity Verification
                </h3>

                <p className="mb-4 text-sm text-muted-foreground">
                    Enter a paper hash to run a demonstration verification.
                </p>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                        type="text"
                        value={paperHash}
                        onChange={(e) => {
                            setPaperHash(e.target.value)
                            setVerificationMessage("")
                        }}
                        placeholder="Enter paper hash"
                        className="min-w-0 flex-1 rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                    />

                    <button
                        onClick={verifyPaper}
                        className="rounded-lg bg-primary px-5 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                        Verify Paper
                    </button>
                </div>

                {verificationMessage && (
                    <p className="mt-4 text-sm text-muted-foreground">
                        {verificationMessage}
                    </p>
                )}
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
                <h3 className="mb-5 text-lg font-semibold">Recent Activity Logs</h3>

                <div className="space-y-4">
                    {activities.map((activity, index) => (
                        <div
                            key={index}
                            className="flex flex-col justify-between gap-3 border-b border-border pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
                        >
                            <div className="flex items-start gap-3">
                                {activity.status === "Verified" ? (
                                    <CheckCircle className="mt-1 size-5 shrink-0 text-green-400" />
                                ) : (
                                    <XCircle className="mt-1 size-5 shrink-0 text-yellow-400" />
                                )}

                                <div>
                                    <p className="font-medium">{activity.title}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {activity.detail}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-sm">
                                <span className="text-muted-foreground">{activity.time}</span>
                                <span
                                    className={
                                        activity.status === "Verified"
                                            ? "text-green-400"
                                            : "text-yellow-400"
                                    }
                                >
                                    {activity.status}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default IntegrityMonitoring