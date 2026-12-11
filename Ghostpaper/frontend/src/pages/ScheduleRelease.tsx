import { useState } from "react"
import PageHeader from "@/components/PageHeader"
import StatCard from "@/components/StatCard"
import StatusBadge from "@/components/StatusBadge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    CalendarClock,
    ShieldCheck,
    FileCheck,
} from "lucide-react"

type Release = {
    id: string
    paper: string
    centre: string
    date: string
    time: string
    approvals: number
    credential: "valid" | "pending"
    released: boolean
}

const papers = [
    "Mathematics Paper 01",
    "Physics Paper 01",
    "Chemistry Paper 01",
    "Computer Science Paper 01",
    "Biology Paper 01",
]

const centres = [
    { name: "C001 - ABC College", credential: "valid" as const },
    { name: "C002 - XYZ Institute", credential: "valid" as const },
    { name: "C003 - National College", credential: "pending" as const },
    { name: "C004 - City Engineering College", credential: "valid" as const },
    { name: "C005 - Government College", credential: "valid" as const },
]

const initialReleases: Release[] = [
    {
        id: "R001",
        paper: "Mathematics Paper 01",
        centre: "C001 - ABC College",
        date: "2026-12-15",
        time: "09:00",
        approvals: 3,
        credential: "valid",
        released: false,
    },
    {
        id: "R002",
        paper: "Physics Paper 01",
        centre: "C002 - XYZ Institute",
        date: "2026-12-16",
        time: "10:00",
        approvals: 2,
        credential: "valid",
        released: false,
    },
]

export default function ScheduleRelease() {
    const [releases, setReleases] = useState<Release[]>(initialReleases)
    const [paper, setPaper] = useState("")
    const [centre, setCentre] = useState("")
    const [date, setDate] = useState("")
    const [time, setTime] = useState("")
    const [search, setSearch] = useState("")

    const addSchedule = () => {
        if (!paper || !centre || !date || !time) {
            alert("Please fill in all schedule details.")
            return
        }

        const selectedCentre = centres.find((item) => item.name === centre)

        if (!selectedCentre) {
            alert("Please select a valid centre.")
            return
        }

        const newRelease: Release = {
            id: `R${String(releases.length + 1).padStart(3, "0")}`,
            paper,
            centre,
            date,
            time,
            approvals: 0,
            credential: selectedCentre.credential,
            released: false,
        }

        setReleases((previous) => [...previous, newRelease])

        setPaper("")
        setCentre("")
        setDate("")
        setTime("")
    }

    const approveRelease = (id: string) => {
        setReleases((previous) =>
            previous.map((item) =>
                item.id === id && item.approvals < 5
                    ? { ...item, approvals: item.approvals + 1 }
                    : item
            )
        )
    }

    const releasePaper = (id: string) => {
        const selected = releases.find((item) => item.id === id)

        if (!selected) return

        const releaseDateTime = new Date(
            `${selected.date}T${selected.time}`
        ).getTime()

        if (selected.approvals < 3) {
            alert("At least 3 trustee approvals are required.")
            return
        }

        if (selected.credential !== "valid") {
            alert("Centre credentials are not valid.")
            return
        }

        if (Date.now() < releaseDateTime) {
            alert("The scheduled release time has not arrived yet.")
            return
        }

        setReleases((previous) =>
            previous.map((item) =>
                item.id === id ? { ...item, released: true } : item
            )
        )
    }

    const filteredReleases = releases.filter((item) =>
        `${item.id} ${item.paper} ${item.centre}`
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    const eligibleCount = releases.filter(
        (item) =>
            item.approvals >= 3 &&
            item.credential === "valid" &&
            !item.released &&
            new Date(`${item.date}T${item.time}`).getTime() <= Date.now()
    ).length

    return (
        <div className="space-y-6">
            <PageHeader
                title="Schedule Release"
                description="Schedule examination paper releases and monitor trustee approvals."
            />

            {/* Statistics */}
            <div className="grid gap-4 md:grid-cols-3">
                <StatCard
                    label="Total Schedules"
                    value={releases.length}
                    icon={CalendarClock}
                    tone="blue"
                />

                <StatCard
                    label="Release Eligible"
                    value={eligibleCount}
                    icon={ShieldCheck}
                    tone="purple"
                />

                <StatCard
                    label="Released Papers"
                    value={releases.filter((item) => item.released).length}
                    icon={FileCheck}
                    tone="pink"
                />
            </div>

            {/* Create Schedule */}
            <Card className="border-slate-800 bg-slate-900">
                <CardHeader>
                    <CardTitle className="text-white">
                        Schedule a New Release
                    </CardTitle>
                </CardHeader>

                <CardContent className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <label className="text-sm text-slate-300">
                            Select Examination Paper
                        </label>
                        <select
                            className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white"
                            value={paper}
                            onChange={(e) => setPaper(e.target.value)}
                        >
                            <option value="">Choose a paper</option>
                            {papers.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm text-slate-300">
                            Select Examination Centre
                        </label>
                        <select
                            className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white"
                            value={centre}
                            onChange={(e) => setCentre(e.target.value)}
                        >
                            <option value="">Choose a centre</option>
                            {centres.map((item) => (
                                <option key={item.name} value={item.name}>
                                    {item.name}
                                    {item.credential === "pending" ? " (Credential pending)" : ""}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm text-slate-300">
                            Release Date
                        </label>
                        <input
                            type="date"
                            className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm text-slate-300">
                            Release Time
                        </label>
                        <input
                            type="time"
                            className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Button onClick={addSchedule} className="w-full">
                            Schedule Release
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Release Records */}
            <Card className="border-slate-800 bg-slate-900">
                <CardHeader>
                    <CardTitle className="text-white">
                        Release Management
                    </CardTitle>

                    <input
                        className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white"
                        placeholder="Search by paper or centre..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </CardHeader>

                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Release ID</TableHead>
                                    <TableHead>Paper</TableHead>
                                    <TableHead>Centre</TableHead>
                                    <TableHead>Date & Time</TableHead>
                                    <TableHead>Trustee Approvals</TableHead>
                                    <TableHead>Credential</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {filteredReleases.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{item.id}</TableCell>
                                        <TableCell>{item.paper}</TableCell>
                                        <TableCell>{item.centre}</TableCell>
                                        <TableCell>
                                            {item.date}
                                            <br />
                                            {item.time}
                                        </TableCell>

                                        <TableCell>
                                            <div className="space-y-1">
                                                <p className="text-white">
                                                    {item.approvals}/5
                                                </p>
                                                <StatusBadge
                                                    status={item.approvals >= 3 ? "approved" : "pending"}
                                                />
                                            </div>
                                        </TableCell>

                                        <TableCell>
                                            <StatusBadge status={item.credential === "valid" ? "approved" : "pending"} />
                                        </TableCell>

                                        <TableCell>
                                            <span className={item.released ? "text-green-400" : "text-amber-400"}>
                                                {item.released ? "Released" : "Scheduled"}
                                            </span>
                                        </TableCell>

                                        <TableCell>
                                            <div className="flex flex-col gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    disabled={item.approvals >= 5 || item.released}
                                                    onClick={() => approveRelease(item.id)}
                                                >
                                                    Add Approval
                                                </Button>

                                                <Button
                                                    size="sm"
                                                    disabled={
                                                        item.released ||
                                                        item.approvals < 3 ||
                                                        item.credential !== "valid" ||
                                                        new Date(`${item.date}T${item.time}`).getTime() > Date.now()
                                                    }
                                                    onClick={() => releasePaper(item.id)}
                                                >
                                                    Release Paper
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}

                                {filteredReleases.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={8} className="text-center text-slate-400">
                                            No release records found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <p className="text-sm text-slate-400">
                Demo only: trustee approvals and release actions are simulated
                in frontend state. Actual multi-authority approval, secure
                decryption and paper distribution must be implemented by the backend.
            </p>
        </div>
    )
}