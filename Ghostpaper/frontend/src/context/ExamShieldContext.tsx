import {
    createContext,
    useContext,
    useState,
} from "react"

import type { ReactNode } from "react"

export interface Candidate {
    id: number
    name: string
    subject: string
    status: "Active" | "Warning" | "Flagged"
    tabSwitches: number
    fullscreenExits: number
}

export interface Investigation {
    id: number
    candidate: string
    subject: string
    reason: string
    status: "Open" | "Under Review" | "Resolved"
    createdAt: string
}

export interface AuditLog {
    id: number
    user: string
    action: string
    module: string
    date: string
    time: string
    status: "Success" | "Warning"
}

export interface Question {
    id: number
    text: string
    topic: string
    setter: string
    difficulty: "Easy" | "Medium" | "Hard"
    status: "Approved" | "Pending" | "Rejected"
    options: string[]
    correctAnswer: string
}

interface ExamShieldContextType {
    candidates: Candidate[]
    investigations: Investigation[]
    auditLogs: AuditLog[]
    questions: Question[]

    createInvestigation: (
        candidate: string,
        subject: string,
        reason: string
    ) => void

    updateInvestigationStatus: (
        id: number,
        status: "Open" | "Under Review" | "Resolved"
    ) => void

    addAuditLog: (
        action: string,
        module: string,
        status?: "Success" | "Warning"
    ) => void

    addQuestion: (
        question: Omit<Question, "id" | "status">
    ) => void

    updateQuestionStatus: (
        id: number,
        status: "Approved" | "Pending" | "Rejected"
    ) => void
}

const ExamShieldContext =
    createContext<ExamShieldContextType | undefined>(undefined)

export function ExamShieldProvider({
    children,
}: {
    children: ReactNode
}) {
    const [candidates] = useState<Candidate[]>([
        {
            id: 1,
            name: "Rahul Kumar",
            subject: "Computer Science",
            status: "Active",
            tabSwitches: 0,
            fullscreenExits: 0,
        },
        {
            id: 2,
            name: "Priya Sharma",
            subject: "Mathematics",
            status: "Warning",
            tabSwitches: 3,
            fullscreenExits: 1,
        },
        {
            id: 3,
            name: "Arun Kumar",
            subject: "Physics",
            status: "Active",
            tabSwitches: 1,
            fullscreenExits: 0,
        },
        {
            id: 4,
            name: "Sneha R",
            subject: "Chemistry",
            status: "Flagged",
            tabSwitches: 5,
            fullscreenExits: 2,
        },
    ])

    const [investigations, setInvestigations] =
        useState<Investigation[]>([
            {
                id: 1,
                candidate: "Sneha R",
                subject: "Chemistry",
                reason: "Repeated fullscreen exits",
                status: "Open",
                createdAt: "2026-12-10",
            },
            {
                id: 2,
                candidate: "Priya Sharma",
                subject: "Mathematics",
                reason: "Multiple tab switches",
                status: "Under Review",
                createdAt: "2026-12-10",
            },
            {
                id: 3,
                candidate: "Arun Kumar",
                subject: "Physics",
                reason: "Unusual activity detected",
                status: "Resolved",
                createdAt: "2026-12-10",
            },
        ])

    const [auditLogs, setAuditLogs] = useState<AuditLog[]>([])

    const [questions, setQuestions] = useState<Question[]>([
        {
            id: 1,
            text: "What is the value of the derivative of x²?",
            topic: "Mathematics",
            setter: "Rahul Kumar",
            difficulty: "Easy",
            status: "Approved",
            options: ["2x", "x", "x²", "2"],
            correctAnswer: "2x",
        },
        {
            id: 2,
            text: "Explain Newton's second law of motion.",
            topic: "Physics",
            setter: "Priya Sharma",
            difficulty: "Medium",
            status: "Approved",
            options: [
                "Force equals mass × acceleration",
                "Energy equals mass × speed",
                "Force equals mass × velocity",
                "Power equals work × time",
            ],
            correctAnswer: "Force equals mass × acceleration",
        },
        {
            id: 3,
            text: "What is the atomic number of carbon?",
            topic: "Chemistry",
            setter: "Arun Kumar",
            difficulty: "Easy",
            status: "Pending",
            options: ["4", "6", "8", "12"],
            correctAnswer: "6",
        },
        {
            id: 4,
            text: "What is the time complexity of binary search?",
            topic: "Computer Science",
            setter: "Rahul Kumar",
            difficulty: "Medium",
            status: "Approved",
            options: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
            correctAnswer: "O(log n)",
        },
        {
            id: 5,
            text: "Define photosynthesis.",
            topic: "Biology",
            setter: "Priya Sharma",
            difficulty: "Easy",
            status: "Pending",
            options: [
                "Food production using sunlight",
                "Water absorption",
                "Cell division",
                "Respiration",
            ],
            correctAnswer: "Food production using sunlight",
        },
    ])

    const addAuditLog = (
        action: string,
        module: string,
        status: "Success" | "Warning" = "Success"
    ) => {
        const now = new Date()

        const newLog: AuditLog = {
            id: Date.now(),
            user: "Admin",
            action,
            module,
            date: now.toLocaleDateString(),
            time: now.toLocaleTimeString(),
            status,
        }

        setAuditLogs((prev) => [newLog, ...prev])
    }

    const createInvestigation = (
        candidate: string,
        subject: string,
        reason: string
    ) => {
        const newInvestigation: Investigation = {
            id: Date.now(),
            candidate,
            subject,
            reason,
            status: "Open",
            createdAt: new Date().toLocaleDateString(),
        }

        setInvestigations((prev) => [
            newInvestigation,
            ...prev,
        ])

        addAuditLog(
            `Investigation created for ${candidate}`,
            "Investigation Reports"
        )
    }

    const updateInvestigationStatus = (
        id: number,
        status: "Open" | "Under Review" | "Resolved"
    ) => {
        setInvestigations((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, status } : item
            )
        )

        addAuditLog(
            `Investigation status changed to ${status}`,
            "Investigation Reports"
        )
    }

    const addQuestion = (
        question: Omit<Question, "id" | "status">
    ) => {
        const newQuestion: Question = {
            ...question,
            id: Date.now(),
            status: "Pending",
        }

        setQuestions((prev) => [newQuestion, ...prev])

        addAuditLog(
            "New question added to question bank",
            "Manage Questions"
        )
    }

    const updateQuestionStatus = (
        id: number,
        status: "Approved" | "Pending" | "Rejected"
    ) => {
        setQuestions((prev) =>
            prev.map((question) =>
                question.id === id
                    ? { ...question, status }
                    : question
            )
        )

        addAuditLog(
            `Question Q${id} status changed to ${status}`,
            "Manage Questions",
            status === "Rejected" ? "Warning" : "Success"
        )
    }

    return (
        <ExamShieldContext.Provider
            value={{
                candidates,
                investigations,
                auditLogs,
                questions,
                createInvestigation,
                updateInvestigationStatus,
                addAuditLog,
                addQuestion,
                updateQuestionStatus,
            }}
        >
            {children}
        </ExamShieldContext.Provider>
    )
}

export function useExamShield() {
    const context = useContext(ExamShieldContext)

    if (!context) {
        throw new Error(
            "useExamShield must be used inside ExamShieldProvider"
        )
    }

    return context
}