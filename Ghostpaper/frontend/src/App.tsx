import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom"
import { ExamShieldProvider } from "@/context/ExamShieldContext"
import Sidebar from "@/components/Sidebar"
import Dashboard from "@/pages/Dashboard"
import { Toaster } from "@/components/sonner"
import ManageSetters from "@/pages/ManageSetters"
import ManageTopics from "@/pages/ManageTopics"
import ManageQuestions from "@/pages/ManageQuestions"
import GeneratePapers from "@/pages/GeneratePapers"
import ManageCentres from "@/pages/ManageCentres"
import AssignPapers from "@/pages/AssignPapers"
import ScheduleRelease from "@/pages/ScheduleRelease"
import IntegrityMonitoring from "@/pages/IntegrityMonitoring"
import ETBTMonitoring from "@/pages/ETBTMonitoring"
import InvestigationReports from "@/pages/InvestigationReports"
import AuditLogs from "@/pages/AuditLogs"

function AdminLayout() {
  return (
    <div className="flex min-h-screen bg-[#0b1020] text-white">

      {/* Sidebar Navigation */}
      <aside className="w-64 shrink-0 border-r border-slate-800">
        <Sidebar role="admin" />
      </aside>

      {/* Main Page Content */}
      <main className="min-w-0 flex-1 p-6">
        <Outlet />
      </main>

    </div>
  )
}

function Placeholder({ title }: { title: string }) {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-slate-400">
        This feature screen is under development.
      </p>
    </div>
  )
}

export default function App() {
  return (
    <ExamShieldProvider>
      <BrowserRouter>

        <Routes>

          {/* Admin Dashboard and Modules */}
          <Route path="/admin" element={<AdminLayout />}>

            <Route index element={<Dashboard />} />

            <Route path="setters" element={<ManageSetters />} />

            <Route path="topics" element={<ManageTopics />} />

            <Route path="questions" element={<ManageQuestions />} />

            <Route path="generate" element={<GeneratePapers />} />

            <Route path="centres" element={<ManageCentres />} />

            <Route path="assign" element={<AssignPapers />} />

            <Route path="release" element={<ScheduleRelease />} />

            <Route
              path="integrity-monitoring"
              element={<IntegrityMonitoring />}
            />
            <Route
              path="etbt-monitoring"
              element={<ETBTMonitoring />}
            />

            <Route
              path="investigations"
              element={<InvestigationReports />}
            />

            <Route
              path="audit"
              element={<AuditLogs />}
            />

          </Route>

          {/* Default Redirect */}
          <Route
            path="/"
            element={<Navigate to="/admin" replace />}
          />

          {/* Invalid URL Redirect */}
          <Route
            path="*"
            element={<Navigate to="/admin" replace />}
          />

        </Routes>

        <Toaster theme="dark" />
      </BrowserRouter>
    </ExamShieldProvider>
  )
}