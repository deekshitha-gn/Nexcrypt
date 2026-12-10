import type { AdminDashboard } from "@/services/types"

export const adminDashboardMock: AdminDashboard = {
  total_centres: 500,
  total_setters: 40,
  total_questions: 3000,
  total_papers: 500,
  pending_approvals: 2,
  centres_online: 400,
  centres_offline: 100,
  security_alerts: [
    { id: 1, level: "high", message: "Release requested before T for centre C042 (denied)", time: "09:00:04" },
    { id: 2, level: "medium", message: "Invalid centre credential used for C117", time: "08:58:31" },
    { id: 3, level: "low", message: "Trustee TR2 approved twice (second attempt rejected)", time: "08:41:09" },
  ],
  recent_activity: [
    { id: 1, actor: "admin", action: "papers_generated", detail: "500 papers, spread 0.40", time: "08:10" },
    { id: 2, actor: "admin", action: "assignments_signed", detail: "Merkle root published", time: "08:22" },
    { id: 3, actor: "TR1", action: "approval", detail: "Approved release", time: "08:35" },
    { id: 4, actor: "TR2", action: "approval", detail: "Approved release", time: "08:41" },
    { id: 5, actor: "TR3", action: "approval", detail: "Approved release", time: "08:44" },
  ],
}

// Chart data only (a real endpoint will be added later)
export const activitySeries = [
  { day: "Mon", approved: 3, denied: 1 },
  { day: "Tue", approved: 5, denied: 2 },
  { day: "Wed", approved: 4, denied: 4 },
  { day: "Thu", approved: 8, denied: 3 },
  { day: "Fri", approved: 6, denied: 5 },
  { day: "Sat", approved: 9, denied: 2 },
  { day: "Sun", approved: 7, denied: 1 },
]