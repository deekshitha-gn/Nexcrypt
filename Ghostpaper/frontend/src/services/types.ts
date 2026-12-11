export interface SecurityAlert {
  id: number
  level: "high" | "medium" | "low"
  message: string
  time: string
}

export interface ActivityItem {
  id: number
  actor: string
  action: string
  detail: string
  time: string
}

export interface AdminDashboard {
  total_centres: number
  total_setters: number
  total_questions: number
  total_papers: number
  pending_approvals: number
  centres_online: number
  centres_offline: number
  security_alerts: SecurityAlert[]
  recent_activity: ActivityItem[]
}