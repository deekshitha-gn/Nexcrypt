import { useState } from "react"
import { BookOpen, Plus, Layers } from "lucide-react"

interface Topic {
    id: number
    name: string
    questions: number
}

export default function ManageTopics() {
    const [topics, setTopics] = useState<Topic[]>([
        { id: 1, name: "Mathematics", questions: 300 },
        { id: 2, name: "Physics", questions: 300 },
        { id: 3, name: "Chemistry", questions: 300 },
        { id: 4, name: "Computer Science", questions: 300 },
        { id: 5, name: "Biology", questions: 300 },
        { id: 6, name: "English", questions: 300 },
        { id: 7, name: "General Knowledge", questions: 300 },
        { id: 8, name: "Logical Reasoning", questions: 300 },
        { id: 9, name: "Statistics", questions: 300 },
        { id: 10, name: "Environmental Science", questions: 300 },
    ])

    const [newTopic, setNewTopic] = useState("")
    const [showForm, setShowForm] = useState(false)

    function addTopic() {
        if (!newTopic.trim()) {
            alert("Please enter a topic name")
            return
        }

        if (topics.length >= 10) {
            alert("The project requires exactly 10 topics")
            return
        }

        setTopics([
            ...topics,
            {
                id: Date.now(),
                name: newTopic.trim(),
                questions: 0,
            },
        ])

        setNewTopic("")
        setShowForm(false)
    }

    const totalQuestions = topics.reduce(
        (total, topic) => total + topic.questions,
        0
    )

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Manage Topics</h1>
                    <p className="mt-1 text-slate-400">
                        Manage examination topics and question allocation.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Topic
                </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <Layers className="mb-3 text-blue-400" />
                    <p className="text-sm text-slate-400">Total Topics</p>
                    <h2 className="text-3xl font-bold">{topics.length}/10</h2>
                </div>

                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <BookOpen className="mb-3 text-purple-400" />
                    <p className="text-sm text-slate-400">Total Questions</p>
                    <h2 className="text-3xl font-bold">
                        {totalQuestions.toLocaleString("en-IN")}
                    </h2>
                </div>
            </div>

            {showForm && (
                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <h2 className="mb-4 text-xl font-semibold">Add New Topic</h2>

                    <input
                        value={newTopic}
                        onChange={(e) => setNewTopic(e.target.value)}
                        placeholder="Enter topic name"
                        className="mb-4 w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                    />

                    <div className="flex gap-3">
                        <button
                            onClick={addTopic}
                            className="rounded-lg bg-blue-600 px-5 py-2"
                        >
                            Save Topic
                        </button>

                        <button
                            onClick={() => setShowForm(false)}
                            className="rounded-lg bg-slate-700 px-5 py-2"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            <div className="grid gap-4 md:grid-cols-2">
                {topics.map((topic) => (
                    <div
                        key={topic.id}
                        className="rounded-xl border border-slate-700 bg-slate-900 p-5"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <h3 className="font-semibold">{topic.name}</h3>
                            <span className="rounded-full bg-blue-500/15 px-3 py-1 text-sm text-blue-400">
                                {topic.questions} questions
                            </span>
                        </div>

                        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-700">
                            <div
                                className="h-full rounded-full bg-blue-500"
                                style={{
                                    width: `${Math.min((topic.questions / 300) * 100, 100)}%`,
                                }}
                            />
                        </div>

                        <p className="mt-2 text-xs text-slate-400">
                            {topic.questions}/300 question allocation
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}