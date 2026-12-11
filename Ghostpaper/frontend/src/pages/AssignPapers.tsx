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
import { FileText, Building2, ClipboardCheck } from "lucide-react"

type Assignment = {
    id: string
    paper: string
    centre: string
    date: string
    status: "approved" | "pending"
}

const initialAssignments: Assignment[] = [
    {
        id: "A001",
        paper: "Mathematics Paper 01",
        centre: "C001 - ABC College",
        date: "2026-12-15",
        status: "approved",
    },
    {
        id: "A002",
        paper: "Physics Paper 01",
        centre: "C002 - XYZ Institute",
        date: "2026-12-16",
        status: "pending",
    },
    {
        id: "A003",
        paper: "Chemistry Paper 01",
        centre: "C003 - National College",
        date: "2026-12-17",
        status: "approved",
    },
]

const papers = [
    "Mathematics Paper 01",
    "Physics Paper 01",
    "Chemistry Paper 01",
    "Computer Science Paper 01",
    "Biology Paper 01",
]

const centres = [
    "C001 - ABC College",
    "C002 - XYZ Institute",
    "C003 - National College",
    "C004 - City Engineering College",
    "C005 - Government College",
]

export default function AssignPapers() {
    const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments)
    const [paper, setPaper] = useState("")
    const [centre, setCentre] = useState("")
    const [date, setDate] = useState("")
    const [search, setSearch] = useState("")

    const addAssignment = () => {
        if (!paper || !centre || !date) {
            alert("Please select a paper, centre and assignment date.")
            return
        }

        const duplicate = assignments.some(
            (item) => item.paper === paper && item.centre === centre
        )

        if (duplicate) {
            alert("This paper is already assigned to this centre.")
            return
        }

        const newAssignment: Assignment = {
            id: `A${String(assignments.length + 1).padStart(3, "0")}`,
            paper,
            centre,
            date,
            status: "pending",
        }

        setAssignments((previous) => [...previous, newAssignment])
        setPaper("")
        setCentre("")
        setDate("")
    }

    const filteredAssignments = assignments.filter((item) =>
        `${item.id} ${item.paper} ${item.centre}`
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    return (
        <div className="space-y-6">
            <PageHeader
                title="Assign Examination Papers"
                description="Assign generated examination papers to registered examination centres."
            />

            {/* Statistics */}
            <div className="grid gap-4 md:grid-cols-3">
                <StatCard
                    label="Total Assignments"
                    value={assignments.length}
                    icon={FileText}
                    tone="blue"
                />

                <StatCard
                    label="Assigned Papers"
                    value={assignments.filter((a) => a.status === "approved").length}
                    icon={ClipboardCheck}
                    tone="purple"
                />

                <StatCard
                    label="Pending Assignments"
                    value={assignments.filter((a) => a.status === "pending").length}
                    icon={Building2}
                    tone="pink"
                />
            </div>

            {/* Assignment Form */}
            <Card className="border-slate-800 bg-slate-900">
                <CardHeader>
                    <CardTitle className="text-white">
                        Create New Assignment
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
                                <option key={item} value={item}>
                                    {item}
                                </option>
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
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm text-slate-300">
                            Assignment Date
                        </label>

                        <input
                            type="date"
                            className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>

                    <div className="flex items-end">
                        <Button onClick={addAssignment} className="w-full">
                            Assign Paper
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Assignment Table */}
            <Card className="border-slate-800 bg-slate-900">
                <CardHeader>
                    <CardTitle className="text-white">
                        Paper Assignment Records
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
                                    <TableHead>Assignment ID</TableHead>
                                    <TableHead>Examination Paper</TableHead>
                                    <TableHead>Examination Centre</TableHead>
                                    <TableHead>Assignment Date</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {filteredAssignments.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>{item.id}</TableCell>
                                        <TableCell>{item.paper}</TableCell>
                                        <TableCell>{item.centre}</TableCell>
                                        <TableCell>{item.date}</TableCell>
                                        <TableCell>
                                            <StatusBadge status={item.status} />
                                        </TableCell>
                                    </TableRow>
                                ))}

                                {filteredAssignments.length === 0 && (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="text-center text-slate-400"
                                        >
                                            No assignments found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <p className="text-sm text-slate-400">
                Demo page: assignments are stored in frontend state only.
                Actual secure paper distribution and centre verification
                require backend integration.
            </p>
        </div>
    )
}