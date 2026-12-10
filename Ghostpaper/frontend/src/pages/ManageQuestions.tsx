import { useMemo, useState } from "react"
import {
    BookOpen,
    Plus,
    Search,
    CheckCircle,
    XCircle,
    RotateCcw,
} from "lucide-react"
import { useExamShield } from "@/context/ExamShieldContext"

const topics = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Computer Science",
    "Biology",
    "English",
    "General Knowledge",
    "Logical Reasoning",
    "Statistics",
    "Environmental Science",
]

export default function ManageQuestions() {
    const {
        questions,
        addQuestion,
        updateQuestionStatus,
    } = useExamShield()

    const [search, setSearch] = useState("")
    const [topicFilter, setTopicFilter] = useState("All")
    const [difficultyFilter, setDifficultyFilter] = useState("All")
    const [statusFilter, setStatusFilter] = useState("All")
    const [showForm, setShowForm] = useState(false)

    const [questionText, setQuestionText] = useState("")
    const [topic, setTopic] = useState("Mathematics")
    const [setter, setSetter] = useState("Rahul Kumar")
    const [difficulty, setDifficulty] =
        useState<"Easy" | "Medium" | "Hard">("Easy")

    const [options, setOptions] = useState(["", "", "", ""])
    const [correctAnswer, setCorrectAnswer] = useState("")

    const filteredQuestions = useMemo(() => {
        return questions.filter((question) => {
            const matchesSearch =
                question.text.toLowerCase().includes(search.toLowerCase()) ||
                question.setter.toLowerCase().includes(search.toLowerCase())

            const matchesTopic =
                topicFilter === "All" || question.topic === topicFilter

            const matchesDifficulty =
                difficultyFilter === "All" ||
                question.difficulty === difficultyFilter

            const matchesStatus =
                statusFilter === "All" || question.status === statusFilter

            return (
                matchesSearch &&
                matchesTopic &&
                matchesDifficulty &&
                matchesStatus
            )
        })
    }, [questions, search, topicFilter, difficultyFilter, statusFilter])

    const approvedCount = questions.filter(
        (question) => question.status === "Approved"
    ).length

    const pendingCount = questions.filter(
        (question) => question.status === "Pending"
    ).length

    const rejectedCount = questions.filter(
        (question) => question.status === "Rejected"
    ).length

    function resetForm() {
        setQuestionText("")
        setOptions(["", "", "", ""])
        setCorrectAnswer("")
        setTopic("Mathematics")
        setSetter("Rahul Kumar")
        setDifficulty("Easy")
    }

    function handleAddQuestion() {
        if (!questionText.trim()) {
            alert("Please enter the question.")
            return
        }

        if (options.some((option) => !option.trim())) {
            alert("Please fill all four options.")
            return
        }

        if (!correctAnswer || !options.includes(correctAnswer)) {
            alert("Please select a valid correct answer.")
            return
        }

        addQuestion({
            text: questionText.trim(),
            topic,
            setter,
            difficulty,
            options: options.map((option) => option.trim()),
            correctAnswer,
        })

        resetForm()
        setShowForm(false)
    }

    function handleStatusChange(
        id: number,
        status: "Approved" | "Rejected" | "Pending"
    ) {
        updateQuestionStatus(id, status)
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Manage Questions</h1>
                    <p className="mt-1 text-slate-400">
                        Add, search, approve and manage examination questions.
                    </p>
                </div>

                <button
                    onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Question
                </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <BookOpen className="mb-3 text-blue-400" />
                    <p className="text-sm text-slate-400">Total Questions</p>
                    <h2 className="text-3xl font-bold">{questions.length}</h2>
                </div>

                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <p className="text-sm text-slate-400">Approved Questions</p>
                    <h2 className="mt-3 text-3xl font-bold text-green-400">
                        {approvedCount}
                    </h2>
                </div>

                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <p className="text-sm text-slate-400">Pending Approval</p>
                    <h2 className="mt-3 text-3xl font-bold text-yellow-400">
                        {pendingCount}
                    </h2>
                </div>

                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <p className="text-sm text-slate-400">Rejected Questions</p>
                    <h2 className="mt-3 text-3xl font-bold text-red-400">
                        {rejectedCount}
                    </h2>
                </div>
            </div>

            {showForm && (
                <div className="space-y-4 rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <h2 className="text-xl font-semibold">Add New Question</h2>

                    <textarea
                        value={questionText}
                        onChange={(e) => setQuestionText(e.target.value)}
                        placeholder="Enter your question here..."
                        rows={3}
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                    />

                    <div className="grid gap-4 sm:grid-cols-3">
                        <select
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            className="rounded-lg border border-slate-700 bg-slate-800 p-3"
                        >
                            {topics.map((item) => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>

                        <select
                            value={setter}
                            onChange={(e) => setSetter(e.target.value)}
                            className="rounded-lg border border-slate-700 bg-slate-800 p-3"
                        >
                            <option>Rahul Kumar</option>
                            <option>Priya Sharma</option>
                            <option>Arun Kumar</option>
                        </select>

                        <select
                            value={difficulty}
                            onChange={(e) =>
                                setDifficulty(e.target.value as "Easy" | "Medium" | "Hard")
                            }
                            className="rounded-lg border border-slate-700 bg-slate-800 p-3"
                        >
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                        </select>
                    </div>

                    <h3 className="font-medium">Multiple Choice Options</h3>

                    {options.map((option, index) => (
                        <input
                            key={index}
                            value={option}
                            onChange={(e) => {
                                const updated = [...options]
                                updated[index] = e.target.value
                                setOptions(updated)
                            }}
                            placeholder={`Option ${String.fromCharCode(65 + index)}`}
                            className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                        />
                    ))}

                    <div>
                        <label className="mb-2 block text-sm text-slate-400">
                            Correct Answer
                        </label>

                        <select
                            value={correctAnswer}
                            onChange={(e) => setCorrectAnswer(e.target.value)}
                            className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                        >
                            <option value="">Select correct answer</option>
                            {options.map((option, index) => (
                                <option
                                    key={index}
                                    value={option}
                                    disabled={!option.trim()}
                                >
                                    {`Option ${String.fromCharCode(65 + index)}: ${option || "(empty)"}`}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={handleAddQuestion}
                            className="rounded-lg bg-blue-600 px-5 py-2 hover:bg-blue-700"
                        >
                            Save Question
                        </button>

                        <button
                            onClick={() => {
                                resetForm()
                                setShowForm(false)
                            }}
                            className="rounded-lg bg-slate-700 px-5 py-2 hover:bg-slate-600"
                        >
                            Cancel
                        </button>
                    </div>
                </div>
            )}

            <div className="grid gap-3 sm:grid-cols-4">
                <div className="relative">
                    <Search
                        className="absolute left-3 top-3 text-slate-400"
                        size={18}
                    />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search questions or setters"
                        className="w-full rounded-lg border border-slate-700 bg-slate-900 py-3 pl-10 pr-3"
                    />
                </div>

                <select
                    value={topicFilter}
                    onChange={(e) => setTopicFilter(e.target.value)}
                    className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                >
                    <option value="All">All Topics</option>
                    {topics.map((item) => (
                        <option key={item} value={item}>{item}</option>
                    ))}
                </select>

                <select
                    value={difficultyFilter}
                    onChange={(e) => setDifficultyFilter(e.target.value)}
                    className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                >
                    <option value="All">All Difficulties</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-lg border border-slate-700 bg-slate-900 p-3"
                >
                    <option value="All">All Statuses</option>
                    <option value="Approved">Approved</option>
                    <option value="Pending">Pending</option>
                    <option value="Rejected">Rejected</option>
                </select>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-700">
                <table className="w-full min-w-275 text-left text-sm">
                    <thead className="bg-slate-800 text-slate-300">
                        <tr>
                            <th className="p-4">ID</th>
                            <th className="p-4">Question</th>
                            <th className="p-4">Topic</th>
                            <th className="p-4">Setter</th>
                            <th className="p-4">Difficulty</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredQuestions.map((question) => (
                            <tr key={question.id} className="border-t border-slate-700">
                                <td className="p-4">
                                    Q{question.id.toString().slice(-4)}
                                </td>

                                <td className="max-w-xs p-4">{question.text}</td>
                                <td className="p-4">{question.topic}</td>
                                <td className="p-4">{question.setter}</td>

                                <td className="p-4">
                                    <span className="rounded-full bg-purple-500/15 px-3 py-1 text-purple-400">
                                        {question.difficulty}
                                    </span>
                                </td>

                                <td className="p-4">
                                    <span className={
                                        question.status === "Approved"
                                            ? "rounded-full bg-green-500/15 px-3 py-1 text-green-400"
                                            : question.status === "Pending"
                                                ? "rounded-full bg-yellow-500/15 px-3 py-1 text-yellow-400"
                                                : "rounded-full bg-red-500/15 px-3 py-1 text-red-400"
                                    }>
                                        {question.status}
                                    </span>
                                </td>

                                <td className="p-4">
                                    <div className="flex items-center gap-2">
                                        {question.status !== "Approved" && (
                                            <button
                                                onClick={() => handleStatusChange(question.id, "Approved")}
                                                title="Approve question"
                                                className="rounded-lg bg-green-600/20 p-2 text-green-400 hover:bg-green-600/40"
                                            >
                                                <CheckCircle size={18} />
                                            </button>
                                        )}

                                        {question.status !== "Rejected" && (
                                            <button
                                                onClick={() => handleStatusChange(question.id, "Rejected")}
                                                title="Reject question"
                                                className="rounded-lg bg-red-600/20 p-2 text-red-400 hover:bg-red-600/40"
                                            >
                                                <XCircle size={18} />
                                            </button>
                                        )}

                                        {question.status === "Rejected" && (
                                            <button
                                                onClick={() => handleStatusChange(question.id, "Pending")}
                                                title="Restore to pending"
                                                className="rounded-lg bg-yellow-600/20 p-2 text-yellow-400 hover:bg-yellow-600/40"
                                            >
                                                <RotateCcw size={18} />
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}

                        {filteredQuestions.length === 0 && (
                            <tr>
                                <td colSpan={7} className="p-8 text-center text-slate-400">
                                    No questions found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <p className="text-sm text-slate-400">
                Showing {filteredQuestions.length} of {questions.length} questions.
            </p>
        </div>
    )
}