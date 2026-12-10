import { useState } from "react"
import PageHeader from "@/components/PageHeader"
import StatCard from "@/components/StatCard"
import StatusBadge from "@/components/StatusBadge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Wifi, WifiOff } from "lucide-react"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

type Centre = {
    id: string
    name: string
    location: string
    connection: "online" | "offline"
    credential: "valid" | "pending"
}

const initialCentres: Centre[] = [
    { id: "C001", name: "ABC College", location: "Bengaluru", connection: "online", credential: "valid" },
    { id: "C002", name: "XYZ Institute", location: "Mysuru", connection: "offline", credential: "valid" },
    { id: "C003", name: "National College", location: "Mangaluru", connection: "online", credential: "pending" },
    { id: "C004", name: "City Engineering College", location: "Hubballi", connection: "online", credential: "valid" },
    { id: "C005", name: "Government College", location: "Belagavi", connection: "offline", credential: "valid" },
]

export default function ManageCentres() {
    const [centres, setCentres] = useState<Centre[]>(initialCentres)
    const [search, setSearch] = useState("")
    const [name, setName] = useState("")
    const [location, setLocation] = useState("")

    const filteredCentres = centres.filter((centre) =>
        `${centre.id} ${centre.name} ${centre.location}`
            .toLowerCase()
            .includes(search.toLowerCase())
    )

    const addCentre = () => {
        if (!name.trim() || !location.trim()) {
            alert("Please enter centre name and location.")
            return
        }

        const newCentre: Centre = {
            id: `C${String(centres.length + 1).padStart(3, "0")}`,
            name: name.trim(),
            location: location.trim(),
            connection: "online",
            credential: "pending",
        }

        setCentres((previous) => [...previous, newCentre])
        setName("")
        setLocation("")
    }

    return (
        <div className="space-y-6">
            <PageHeader
                title="Examination Centres"
                description="Register and monitor examination centres and their credentials."
            />

            {/* Statistics */}
            <div className="grid gap-4 md:grid-cols-3">
                <StatCard
                    label="Demo Centres"
                    value={centres.length}
                    icon={Building2}
                    tone="blue"
                />

                <StatCard
                    label="Online Centres"
                    value={centres.filter((c) => c.connection === "online").length}
                    icon={Wifi}
                    tone="purple"
                />

                <StatCard
                    label="Offline Centres"
                    value={centres.filter((c) => c.connection === "offline").length}
                    icon={WifiOff}
                    tone="pink"
                />
            </div>

            {/* Add Centre */}
            <Card className="border-slate-800 bg-slate-900">
                <CardHeader>
                    <CardTitle className="text-white">
                        Register New Centre
                    </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-col gap-3 md:flex-row">
                    <input
                        className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white"
                        placeholder="Centre name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white"
                        placeholder="Location"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                    />

                    <Button onClick={addCentre}>
                        Add Centre
                    </Button>
                </CardContent>
            </Card>

            {/* Centre List */}
            <Card className="border-slate-800 bg-slate-900">
                <CardHeader>
                    <CardTitle className="text-white">
                        Registered Centres
                    </CardTitle>

                    <input
                        className="w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-white"
                        placeholder="Search by ID, name or location..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </CardHeader>

                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Centre ID</TableHead>
                                    <TableHead>Centre Name</TableHead>
                                    <TableHead>Location</TableHead>
                                    <TableHead>Connection</TableHead>
                                    <TableHead>Credentials</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {filteredCentres.map((centre) => (
                                    <TableRow key={centre.id}>
                                        <TableCell>{centre.id}</TableCell>
                                        <TableCell>{centre.name}</TableCell>
                                        <TableCell>{centre.location}</TableCell>
                                        <TableCell>
                                            <StatusBadge status={centre.connection} />
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge
                                                status={centre.credential === "valid" ? "approved" : "pending"}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}

                                {filteredCentres.length === 0 && (
                                    <TableRow>
                                        <TableCell
                                            colSpan={5}
                                            className="text-center text-slate-400"
                                        >
                                            No centres found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            <p className="text-sm text-slate-400">
                Project requirement: support 500 examination centres, including
                20% offline centres at release time (100 centres).
                The entries above are demo data.
            </p>
        </div>
    )
}