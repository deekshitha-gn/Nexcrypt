import { useState } from "react"
import { UserPlus, Users, Search } from "lucide-react"

interface Setter {
    id: number
    name: string
    email: string
    topic: string
    questions: number
    status: string
}

export default function ManageSetters() {
    const [setters, setSetters] = useState<Setter[]>([
        {
            id: 1,
            name: "Rahul Kumar",
            email: "rahul@example.com",
            topic: "Mathematics",
            questions: 75,
            status: "Active",
        },
        {
            id: 2,
            name: "Priya Sharma",
            email: "priya@example.com",
            topic: "Physics",
            questions: 60,
            status: "Active",
        },
        {
            id: 3,
            name: "Arun Kumar",
            email: "arun@example.com",
            topic: "Chemistry",
            questions: 45,
            status: "Pending",
        },
    ])

    const [showForm, setShowForm] = useState(false)
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [topic, setTopic] = useState("")

    function addSetter() {
        if (!name.trim() || !email.trim() || !topic.trim()) {
            alert("Please fill all fields")
            return
        }

        const newSetter: Setter = {
            id: Date.now(),
            name,
            email,
            topic,
            questions: 0,
            status: "Active",
        }

        setSetters([...setters, newSetter])
        setName("")
        setEmail("")
        setTopic("")
        setShowForm(false)
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Manage Setters</h1>
                    <p className="mt-1 text-slate-400">
                        Manage examination question setters.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-medium hover:bg-blue-700"
                >
                    <UserPlus size={18} />
                    Add Setter
                </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <Users className="mb-3 text-blue-400" />
                    <p className="text-sm text-slate-400">Registered Setters</p>
                    <h2 className="text-3xl font-bold">{setters.length}</h2>
                </div>

                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <Search className="mb-3 text-purple-400" />
                    <p className="text-sm text-slate-400">Total Questions</p>
                    <h2 className="text-3xl font-bold">
                        {setters.reduce((total, setter) => total + setter.questions, 0)}
                    </h2>
                </div>
            </div>

            {showForm && (
                <div className="space-y-4 rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <h2 className="text-xl font-semibold">Add New Setter</h2>

                    <input
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                        placeholder="Enter setter name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        type="email"
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                        placeholder="Enter email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                        placeholder="Enter assigned topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                    />

                    <div className="flex gap-3">
                        <button
                            onClick={addSetter}
                            className="rounded-lg bg-blue-600 px-5 py-2 hover:bg-blue-700"
                        >
                            Save Setter
                        </button>

                        <button
                            onClick={() => setShowForm(false)}
                            className="rounded-lg bg-slate-700 px-5 py-2 hover:bg-slate-600"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            <div className="overflow-x-auto rounded-xl border border-slate-700">
                <table className="w-full text-left text-sm">
                    <thead className="bg-slate-800 text-slate-300">
                        <tr>
                            <th className="p-4">Setter ID</th>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Topic</th>
                            <th className="p-4">Questions</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {setters.map((setter) => (
                            <tr key={setter.id} className="border-t border-slate-700">
                                <td className="p-4">S{setter.id.toString().slice(-4)}</td>
                                <td className="p-4 font-medium">{setter.name}</td>
                                <td className="p-4 text-slate-400">{setter.email}</td>
                                <td className="p-4">{setter.topic}</td>
                                <td className="p-4">{setter.questions}</td>
                                <td className="p-4">
                                    <span className={
                                        setter.status === "Active"
                                            ? "rounded-full bg-green-500/15 px-3 py-1 text-green-400"
                                            : "rounded-full bg-yellow-500/15 px-3 py-1 text-yellow-400"
                                    }>
                                        {setter.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}