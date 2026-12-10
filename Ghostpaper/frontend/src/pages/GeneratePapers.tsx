import { useState } from "react"
import {
    FileText,
    ShieldCheck,
    WandSparkles,
    Trash2,
    RefreshCw,
    X,
} from "lucide-react"

import { useExamShield } from "@/context/ExamShieldContext"

export default function GeneratePapers() {
    const { questions, addAuditLog } = useExamShield()

    const [paperName, setPaperName] = useState("Examination Paper 01")
    const [difficulty, setDifficulty] = useState("Balanced")
    const [selectedTopic, setSelectedTopic] = useState("All Topics")
    const [questionCount, setQuestionCount] = useState(3)

    const [generatedQuestions, setGeneratedQuestions] =
        useState<typeof questions>([])

    const [generationMessage, setGenerationMessage] = useState("")

    const approvedQuestions = questions.filter(
        (question) => question.status === "Approved"
    )

    const availableTopics = [
        ...new Set(approvedQuestions.map((question) => question.topic)),
    ]

    const filteredQuestions = approvedQuestions.filter(
        (question) =>
            selectedTopic === "All Topics" ||
            question.topic === selectedTopic
    )

    function shuffleQuestions(items: typeof questions) {
        const shuffled = [...items]

        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1))
                ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
        }

        return shuffled
    }

    function generatePaper() {
        setGenerationMessage("")
        setGeneratedQuestions([])

        if (!paperName.trim()) {
            setGenerationMessage("Please enter a paper name.")
            return
        }

        if (!Number.isInteger(questionCount) || questionCount < 1) {
            setGenerationMessage("Please enter a valid question count.")
            return
        }

        if (filteredQuestions.length === 0) {
            setGenerationMessage(
                "No approved questions are available for this topic."
            )
            return
        }

        let available = shuffleQuestions(filteredQuestions)

        if (difficulty === "Easy-focused") {
            available.sort(
                (a, b) =>
                    Number(b.difficulty === "Easy") -
                    Number(a.difficulty === "Easy")
            )
        }

        if (difficulty === "Moderate") {
            available.sort(
                (a, b) =>
                    Number(b.difficulty === "Medium") -
                    Number(a.difficulty === "Medium")
            )
        }

        if (difficulty === "Challenging") {
            available.sort(
                (a, b) =>
                    Number(b.difficulty === "Hard") -
                    Number(a.difficulty === "Hard")
            )
        }

        const setterCounts: Record<string, number> = {}
        const selected: typeof questions = []

        for (const question of available) {
            const currentCount = setterCounts[question.setter] || 0

            if (currentCount < 6) {
                selected.push(question)
                setterCounts[question.setter] = currentCount + 1
            }

            if (selected.length === questionCount) {
                break
            }
        }

        if (selected.length === 0) {
            setGenerationMessage("No questions could be selected.")
            return
        }

        setGeneratedQuestions(selected)

        if (selected.length < questionCount) {
            setGenerationMessage(
                `You requested ${questionCount} questions, but only ${selected.length} are available.`
            )
        } else {
            setGenerationMessage(
                `Successfully generated ${selected.length} questions!`
            )
        }

        addAuditLog(
            `Generated ${selected.length} questions for ${paperName}`,
            "Generate Papers",
            "Success"
        )
    }

    function removeQuestion(id: number) {
        setGeneratedQuestions((prev) =>
            prev.filter((question) => question.id !== id)
        )

        setGenerationMessage("Question removed from paper preview.")
    }

    function clearPreview() {
        setGeneratedQuestions([])
        setGenerationMessage("Paper preview cleared.")
    }

    return (
        <div className="space-y-6">

            <div>
                <h1 className="text-3xl font-bold">Generate Papers</h1>
                <p className="mt-1 text-slate-400">
                    Generate examination papers using approved questions.
                </p>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-3">

                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <FileText className="mb-3 text-blue-400" />
                    <p className="text-sm text-slate-400">
                        Total Approved Questions
                    </p>
                    <h2 className="text-3xl font-bold">
                        {approvedQuestions.length}
                    </h2>
                </div>

                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <ShieldCheck className="mb-3 text-green-400" />
                    <p className="text-sm text-slate-400">
                        Available Topics
                    </p>
                    <h2 className="text-3xl font-bold">
                        {availableTopics.length}
                    </h2>
                </div>

                <div className="rounded-xl border border-slate-700 bg-slate-900 p-5">
                    <WandSparkles className="mb-3 text-purple-400" />
                    <p className="text-sm text-slate-400">
                        Available for Selection
                    </p>
                    <h2 className="text-3xl font-bold">
                        {filteredQuestions.length}
                    </h2>
                </div>

            </div>

            {/* Paper Configuration */}
            <div className="space-y-5 rounded-xl border border-slate-700 bg-slate-900 p-6">

                <h2 className="text-xl font-semibold">
                    Paper Configuration
                </h2>

                <div>
                    <label className="mb-2 block text-sm text-slate-300">
                        Examination Paper Name
                    </label>

                    <input
                        value={paperName}
                        onChange={(e) => {
                            setPaperName(e.target.value)
                            setGeneratedQuestions([])
                            setGenerationMessage("")
                        }}
                        placeholder="Enter paper name"
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm text-slate-300">
                        Select Topic
                    </label>

                    <select
                        value={selectedTopic}
                        onChange={(e) => {
                            setSelectedTopic(e.target.value)
                            setGeneratedQuestions([])
                            setGenerationMessage("")
                        }}
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                    >
                        <option value="All Topics">All Topics</option>

                        {availableTopics.map((topic) => (
                            <option key={topic} value={topic}>
                                {topic}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="mb-2 block text-sm text-slate-300">
                        Number of Questions
                    </label>

                    <input
                        type="number"
                        min="1"
                        value={questionCount}
                        onChange={(e) => {
                            const value = e.target.value
                            setQuestionCount(
                                value === "" ? 0 : Number(value)
                            )
                            setGeneratedQuestions([])
                            setGenerationMessage("")
                        }}
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                    />

                    <p className="mt-2 text-sm text-blue-400">
                        Available questions: {filteredQuestions.length}
                    </p>
                </div>

                <div>
                    <label className="mb-2 block text-sm text-slate-300">
                        Difficulty Distribution
                    </label>

                    <select
                        value={difficulty}
                        onChange={(e) => {
                            setDifficulty(e.target.value)
                            setGeneratedQuestions([])
                            setGenerationMessage("")
                        }}
                        className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3"
                    >
                        <option value="Balanced">Balanced</option>
                        <option value="Easy-focused">Easy-focused</option>
                        <option value="Moderate">Moderate</option>
                        <option value="Challenging">Challenging</option>
                    </select>
                </div>

            </div>

            {/* Available Questions */}
            <div className="rounded-xl border border-slate-700 bg-slate-900 p-6">

                <h2 className="mb-4 text-xl font-semibold">
                    Available Questions by Topic
                </h2>

                <div className="space-y-4">

                    {availableTopics.map((topic) => {
                        const count = approvedQuestions.filter(
                            (question) => question.topic === topic
                        ).length

                        return (
                            <div key={topic}>
                                <div className="mb-2 flex justify-between text-sm">
                                    <span>{topic}</span>
                                    <span className="text-blue-400">
                                        {count} questions
                                    </span>
                                </div>

                                <div className="h-2 overflow-hidden rounded-full bg-slate-700">
                                    <div
                                        className="h-full rounded-full bg-blue-500"
                                        style={{
                                            width: `${(count / approvedQuestions.length) * 100}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        )
                    })}

                    {availableTopics.length === 0 && (
                        <p className="text-slate-400">
                            No approved questions available.
                        </p>
                    )}

                </div>
            </div>

            {/* Setter Rule */}
            <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/5 p-5">
                <h3 className="font-semibold text-yellow-400">
                    Setter Selection Rule
                </h3>

                <p className="mt-2 text-sm text-slate-300">
                    A maximum of 6 questions from one setter can be included
                    in a generated examination paper.
                </p>
            </div>

            {/* Generate Button */}
            <button
                onClick={generatePaper}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700"
            >
                <WandSparkles size={18} />
                Generate Question Paper
            </button>

            {/* Generation Message */}
            {generationMessage && (
                <div className="rounded-lg border border-blue-500/30 bg-blue-500/10 p-4 text-sm text-blue-300">
                    {generationMessage}
                </div>
            )}

            {/* Generated Paper Preview */}
            {generatedQuestions.length > 0 && (
                <div className="space-y-5 rounded-xl border border-green-500/30 bg-slate-900 p-6">

                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 pb-4">

                        <div>
                            <h2 className="text-2xl font-bold text-green-400">
                                {paperName}
                            </h2>

                            <p className="mt-2 text-sm text-slate-400">
                                Total Questions: {generatedQuestions.length}
                            </p>

                            <p className="text-sm text-slate-400">
                                Topic: {selectedTopic}
                            </p>
                        </div>

                        <div className="flex gap-2">
                            <button
                                onClick={generatePaper}
                                className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm hover:bg-blue-700"
                            >
                                <RefreshCw size={16} />
                                Regenerate
                            </button>

                            <button
                                onClick={clearPreview}
                                className="flex items-center gap-2 rounded-lg bg-slate-700 px-3 py-2 text-sm hover:bg-slate-600"
                            >
                                <X size={16} />
                                Clear
                            </button>
                        </div>

                    </div>

                    {generatedQuestions.map((question, index) => (
                        <div
                            key={question.id}
                            className="space-y-3 border-b border-slate-700 pb-5"
                        >
                            <div className="flex items-start justify-between gap-3">

                                <h3 className="font-semibold">
                                    Q{index + 1}. {question.text}
                                </h3>

                                <button
                                    onClick={() => removeQuestion(question.id)}
                                    title="Remove question from paper"
                                    className="rounded-lg bg-red-500/10 p-2 text-red-400 hover:bg-red-500/20"
                                >
                                    <Trash2 size={18} />
                                </button>

                            </div>

                            <div className="grid gap-2 sm:grid-cols-2">
                                {question.options.map((option, optionIndex) => (
                                    <p
                                        key={optionIndex}
                                        className="rounded-lg bg-slate-800 p-3 text-sm"
                                    >
                                        {String.fromCharCode(65 + optionIndex)}. {option}
                                    </p>
                                ))}
                            </div>

                            <p className="text-xs text-slate-500">
                                Topic: {question.topic} | Setter: {question.setter}
                            </p>

                            <p className="text-xs text-purple-400">
                                Difficulty: {question.difficulty}
                            </p>

                        </div>
                    ))}

                    <div className="rounded-lg bg-green-500/10 p-4">
                        <p className="font-medium text-green-400">
                            Preview updated successfully!
                        </p>
                        <p className="mt-1 text-sm text-slate-400">
                            Final question count: {generatedQuestions.length}
                        </p>
                    </div>

                </div>
            )}

        </div>
    )
}