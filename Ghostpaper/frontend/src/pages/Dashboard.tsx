import {
    Building2,
    Users,
    BookOpen,
    Layers,
    ShieldCheck,
    AlertTriangle,
    Wifi,
    WifiOff,
    FileCheck,
    Clock,
    Activity,
    ArrowUpRight,
} from "lucide-react"

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts"

const activityData = [
    { day: "Mon", papers: 12 },
    { day: "Tue", papers: 18 },
    { day: "Wed", papers: 15 },
    { day: "Thu", papers: 25 },
    { day: "Fri", papers: 21 },
    { day: "Sat", papers: 30 },
    { day: "Sun", papers: 27 },
]

const statistics = [
    {
        title: "Examination Centres",
        value: "500",
        detail: "Registered centres",
        icon: Building2,
        color: "text-blue-400",
        bg: "bg-blue-500/10",
    },
    {
        title: "Question Setters",
        value: "40",
        detail: "75 questions each",
        icon: Users,
        color: "text-purple-400",
        bg: "bg-purple-500/10",
    },
    {
        title: "Question Bank",
        value: "3,000",
        detail: "Across 10 topics",
        icon: BookOpen,
        color: "text-pink-400",
        bg: "bg-pink-500/10",
    },
    {
        title: "Topics",
        value: "10",
        detail: "Examination subjects",
        icon: Layers,
        color: "text-cyan-400",
        bg: "bg-cyan-500/10",
    },
]

const centres = [
    { id: "C001", name: "Centre 001", location: "Bengaluru", status: "Online" },
    { id: "C002", name: "Centre 002", location: "Mysuru", status: "Offline" },
    { id: "C003", name: "Centre 003", location: "Mangaluru", status: "Online" },
    { id: "C004", name: "Centre 004", location: "Hubballi", status: "Online" },
]

const activities = [
    { title: "New question bank updated", time: "10 minutes ago" },
    { title: "Centre C001 connected", time: "25 minutes ago" },
    { title: "Examination paper generated", time: "1 hour ago" },
    { title: "Trustee approval pending", time: "2 hours ago" },
]

export default function Dashboard() {
    const onlineCentres = 400
    const offlineCentres = 100

    return (
        <div className="min-h-screen bg-[#0b1020] p-4 text-white sm:p-6 lg:p-8">

            {/* Header */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="mb-2 text-sm text-blue-400">
                        GHOST PAPER / EXAMSHIELD
                    </p>
                    <h1 className="text-2xl font-bold sm:text-3xl">
                        Admin Dashboard
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                        Monitor and manage your secure examination ecosystem.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3">
                    <ShieldCheck className="text-green-400" size={20} />
                    <span className="text-sm">Security Monitoring</span>
                </div>
            </div>

            {/* Statistics */}
            <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statistics.map((item) => {
                    const Icon = item.icon

                    return (
                        <div
                            key={item.title}
                            className="rounded-2xl border border-slate-800 bg-[#151c30] p-5 transition hover:border-blue-500/50"
                        >
                            <div className="mb-5 flex items-center justify-between">
                                <span className="text-sm text-slate-400">
                                    {item.title}
                                </span>
                                <div className={`rounded-xl p-3 ${item.bg}`}>
                                    <Icon className={item.color} size={22} />
                                </div>
                            </div>

                            <h2 className="text-3xl font-bold">
                                {item.value}
                            </h2>

                            <p className="mt-2 text-xs text-slate-500">
                                {item.detail}
                            </p>
                        </div>
                    )
                })}
            </div>

            {/* Paper overview and security */}
            <div className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-3">

                <div className="rounded-2xl border border-slate-800 bg-[#151c30] p-6 xl:col-span-2">
                    <div className="mb-6 flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-semibold">
                                Examination Overview
                            </h2>
                            <p className="mt-1 text-sm text-slate-400">
                                Weekly paper generation activity
                            </p>
                        </div>
                        <FileCheck className="text-blue-400" size={24} />
                    </div>

                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={activityData}>
                                <defs>
                                    <linearGradient id="paperColor" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#6366f1" stopOpacity={0.5} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>

                                <CartesianGrid stroke="#263248" strokeDasharray="3 3" />
                                <XAxis dataKey="day" stroke="#94a3b8" />
                                <YAxis stroke="#94a3b8" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: "#151c30",
                                        border: "1px solid #334155",
                                        borderRadius: "10px",
                                        color: "#fff",
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="papers"
                                    stroke="#818cf8"
                                    fill="url(#paperColor)"
                                    strokeWidth={3}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-[#151c30] p-6">
                    <h2 className="mb-2 text-lg font-semibold">
                        Security Overview
                    </h2>
                    <p className="mb-6 text-sm text-slate-400">
                        Current system status
                    </p>

                    <div className="mb-5 flex items-center gap-3 rounded-xl bg-green-500/10 p-4">
                        <ShieldCheck className="text-green-400" size={28} />
                        <div>
                            <p className="font-semibold text-green-400">
                                Monitoring Active
                            </p>
                            <p className="text-xs text-slate-400">
                                Demo interface status
                            </p>
                        </div>
                    </div>

                    <div className="space-y-5">
                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-sm text-slate-300">
                                <FileCheck size={18} /> Sealed papers
                            </span>
                            <span className="font-semibold">12</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-sm text-slate-300">
                                <Clock size={18} /> Pending approvals
                            </span>
                            <span className="font-semibold text-yellow-400">4</span>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="flex items-center gap-2 text-sm text-slate-300">
                                <AlertTriangle size={18} /> Security alerts
                            </span>
                            <span className="font-semibold text-red-400">2</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Centre monitoring */}
            <div className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-3">

                <div className="rounded-2xl border border-slate-800 bg-[#151c30] p-6 xl:col-span-2">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-semibold">
                                Centre Connectivity
                            </h2>
                            <p className="mt-1 text-sm text-slate-400">
                                Examination centre network overview
                            </p>
                        </div>
                        <Activity className="text-blue-400" size={23} />
                    </div>

                    <div className="mb-6 grid grid-cols-2 gap-4">
                        <div className="rounded-xl bg-green-500/10 p-4">
                            <Wifi className="mb-3 text-green-400" />
                            <h3 className="text-2xl font-bold">{onlineCentres}</h3>
                            <p className="text-sm text-green-400">Online centres</p>
                        </div>

                        <div className="rounded-xl bg-red-500/10 p-4">
                            <WifiOff className="mb-3 text-red-400" />
                            <h3 className="text-2xl font-bold">{offlineCentres}</h3>
                            <p className="text-sm text-red-400">Offline centres</p>
                        </div>
                    </div>

                    <div className="mb-2 flex justify-between text-xs text-slate-400">
                        <span>Connectivity distribution</span>
                        <span>80% / 20%</span>
                    </div>

                    <div className="flex h-3 overflow-hidden rounded-full bg-slate-700">
                        <div className="w-4/5 bg-green-500" />
                        <div className="w-1/5 bg-red-500" />
                    </div>

                    <p className="mt-3 text-xs text-slate-500">
                        Illustrative values based on the 500-centre project requirement,
                        not live network measurements.
                    </p>
                </div>

                {/* Recent activities */}
                <div className="rounded-2xl border border-slate-800 bg-[#151c30] p-6">
                    <h2 className="mb-6 text-lg font-semibold">
                        Recent Activities
                    </h2>

                    <div className="space-y-6">
                        {activities.map((activity, index) => (
                            <div key={index} className="flex gap-3">
                                <div className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-blue-400" />
                                <div>
                                    <p className="text-sm text-slate-200">
                                        {activity.title}
                                    </p>
                                    <p className="mt-1 text-xs text-slate-500">
                                        {activity.time}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Centre table */}
            <div className="rounded-2xl border border-slate-800 bg-[#151c30] p-6">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Examination Centres
                        </h2>
                        <p className="mt-1 text-sm text-slate-400">
                            Sample centre connectivity records
                        </p>
                    </div>

                    <button className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300">
                        View all <ArrowUpRight size={16} />
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-112.5 text-left text-sm">
                        <thead>
                            <tr className="border-b border-slate-700 text-slate-400">
                                <th className="py-4 font-medium">Centre ID</th>
                                <th className="py-4 font-medium">Centre Name</th>
                                <th className="py-4 font-medium">Location</th>
                                <th className="py-4 font-medium">Status</th>
                            </tr>
                        </thead>

                        <tbody>
                            {centres.map((centre) => (
                                <tr
                                    key={centre.id}
                                    className="border-b border-slate-800 last:border-0"
                                >
                                    <td className="py-4 text-blue-400">{centre.id}</td>
                                    <td className="py-4">{centre.name}</td>
                                    <td className="py-4 text-slate-400">{centre.location}</td>
                                    <td className="py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs ${centre.status === "Online"
                                                ? "bg-green-500/10 text-green-400"
                                                : "bg-red-500/10 text-red-400"
                                                }`}
                                        >
                                            {centre.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <p className="mt-8 text-center text-xs text-slate-600">
                Ghost Paper – ExamShield | Admin Control Panel
            </p>
        </div>
    )
}