// Phase 2 mock data: monitoring, subscriptions, workflows, audit, integrations, tenants
import { employees } from "./data";

function r(seed: number) { let s = seed; return () => { s = (s*9301+49297)%233280; return s/233280; }; }

// ============ MONITORING ============
export type Severity = "info" | "low" | "medium" | "high" | "critical";

export const monitoringKpis = {
  agentsOnline: 38,
  agentsTotal: 42,
  productivityScore: 78,
  productivityDelta: 2.4,
  focusHoursAvg: 5.6,
  idleRate: 12,
  avgActiveTime: "6h 42m",
  topApp: "VS Code",
  alertsOpen: 7,
};

export const productivityByDept = [
  { dept: "Engineering", productive: 82, neutral: 12, distracting: 6 },
  { dept: "Product", productive: 78, neutral: 15, distracting: 7 },
  { dept: "Design", productive: 80, neutral: 14, distracting: 6 },
  { dept: "Sales", productive: 64, neutral: 22, distracting: 14 },
  { dept: "Marketing", productive: 71, neutral: 18, distracting: 11 },
  { dept: "HR", productive: 75, neutral: 18, distracting: 7 },
];

export const productivityTrend = Array.from({ length: 14 }, (_, i) => {
  const rr = r(50+i);
  return { day: `D${i+1}`, productive: 60 + Math.floor(rr()*30), idle: 5 + Math.floor(rr()*15) };
});

// 7d x 24h heatmap
export const activityHeatmap = Array.from({ length: 7 }, (_, d) => ({
  day: ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][d],
  hours: Array.from({ length: 24 }, (_, h) => {
    const rr = r(d*100 + h);
    if (h < 7 || h > 21 || d > 4) return Math.floor(rr()*15);
    return 30 + Math.floor(rr()*70);
  }),
}));

export interface ActivityEvent {
  id: string; at: string; employeeId: string; type: "app" | "url" | "idle" | "login" | "screenshot" | "policy";
  detail: string; category: "productive" | "neutral" | "distracting" | "system"; durationMin?: number;
}
const acts = [
  ["app","Visual Studio Code","productive",42],["url","github.com/onevo/platform","productive",18],
  ["app","Slack","neutral",12],["app","Figma","productive",24],["url","jira.acme.com","productive",10],
  ["idle","Idle (away from keyboard)","system",8],["url","youtube.com","distracting",6],
  ["app","Zoom","productive",55],["screenshot","Auto-captured (blurred)","system"],
  ["app","Chrome — Docs","productive",30],["app","Postman","productive",14],
  ["url","linkedin.com","neutral",9],["login","Signed in from Bangalore","system"],
  ["policy","Restricted app blocked: BitTorrent","system"],
];
export const activityFeed: ActivityEvent[] = acts.flatMap((a, i) => Array.from({length: 3}, (_, j) => {
  const emp = employees[(i*3+j) % employees.length];
  const d = new Date(2026, 4, 12, 17 - Math.floor((i*3+j)/4), 50 - ((i*3+j)*7)%55);
  return {
    id: `EV-${i}-${j}`, at: d.toISOString(), employeeId: emp.id,
    type: a[0] as ActivityEvent["type"], detail: a[1] as string,
    category: a[2] as ActivityEvent["category"], durationMin: a[3] as number | undefined,
  };
}));

export const appUsage = [
  { name: "Visual Studio Code", category: "productive", users: 18, hours: 312, pctChange: 4 },
  { name: "Slack", category: "neutral", users: 38, hours: 198, pctChange: -2 },
  { name: "Figma", category: "productive", users: 9, hours: 142, pctChange: 8 },
  { name: "Chrome", category: "neutral", users: 41, hours: 420, pctChange: 1 },
  { name: "Zoom", category: "productive", users: 35, hours: 180, pctChange: -5 },
  { name: "Notion", category: "productive", users: 24, hours: 96, pctChange: 12 },
  { name: "YouTube", category: "distracting", users: 22, hours: 41, pctChange: 6 },
  { name: "LinkedIn", category: "neutral", users: 19, hours: 28, pctChange: 0 },
  { name: "Postman", category: "productive", users: 12, hours: 64, pctChange: 3 },
  { name: "Jira", category: "productive", users: 28, hours: 105, pctChange: 2 },
  { name: "Spotify", category: "neutral", users: 30, hours: 510, pctChange: -1 },
  { name: "Twitter / X", category: "distracting", users: 15, hours: 22, pctChange: -8 },
];

export interface Device {
  id: string; employeeId: string; hostname: string; os: "macOS 14" | "Windows 11" | "Ubuntu 22.04";
  agentVersion: string; status: "online" | "offline" | "needs_update" | "uninstalled";
  lastSeen: string; ip: string; cpu: number; ram: number;
}
export const devices: Device[] = employees.slice(0, 28).map((e, i) => {
  const rr = r(900+i);
  const oss: Device["os"][] = ["macOS 14","Windows 11","Ubuntu 22.04"];
  const stats: Device["status"][] = ["online","online","online","online","needs_update","offline","online"];
  return {
    id: `DEV-${1001+i}`, employeeId: e.id, hostname: `${e.name.split(" ")[0].toLowerCase()}-${["mbp","xps","tp","mac"][i%4]}-${i+10}`,
    os: oss[i%3], agentVersion: i % 5 === 0 ? "2.3.1" : "2.4.0",
    status: stats[i%stats.length],
    lastSeen: new Date(Date.now() - rr()*1000*60*180).toISOString(),
    ip: `10.${i%5+1}.${i%200}.${i%240}`, cpu: 10 + Math.floor(rr()*70), ram: 30 + Math.floor(rr()*60),
  };
});

export interface WorkLocation { employeeId: string; location: string; lat: number; lng: number; mode: "office" | "remote" | "field"; lastUpdate: string; }
export const workLocations: WorkLocation[] = employees.slice(0, 30).map((e, i) => {
  const cities = [
    { c: "Bangalore", lat: 12.97, lng: 77.59, mode: "office" as const },
    { c: "San Francisco", lat: 37.77, lng: -122.42, mode: "office" as const },
    { c: "Remote — Berlin", lat: 52.52, lng: 13.40, mode: "remote" as const },
    { c: "Remote — Lisbon", lat: 38.72, lng: -9.13, mode: "remote" as const },
    { c: "Field — Mumbai", lat: 19.07, lng: 72.87, mode: "field" as const },
    { c: "London", lat: 51.50, lng: -0.12, mode: "office" as const },
  ];
  const k = cities[i % cities.length];
  return { employeeId: e.id, location: k.c, lat: k.lat, lng: k.lng, mode: k.mode, lastUpdate: "2026-05-12T09:" + String((i*3)%59).padStart(2,"0") + ":00Z" };
});

export interface MonitoringAlert {
  id: string; severity: Severity; title: string; employeeId: string; at: string;
  category: "policy" | "anomaly" | "agent" | "security"; status: "open" | "ack" | "resolved";
  detail: string;
}
export const monitoringAlerts: MonitoringAlert[] = [
  { id: "AL-001", severity: "critical", title: "Unauthorized USB device detected", employeeId: "EMP-1018", at: "2026-05-12T09:14:00Z", category: "security", status: "open", detail: "Mass storage device (16GB) plugged into corporate device." },
  { id: "AL-002", severity: "high", title: "After-hours large file upload", employeeId: "EMP-1023", at: "2026-05-12T03:22:00Z", category: "anomaly", status: "open", detail: "1.2 GB uploaded to personal Drive at 03:22 local." },
  { id: "AL-003", severity: "high", title: "Agent uninstalled", employeeId: "EMP-1031", at: "2026-05-11T22:00:00Z", category: "agent", status: "ack", detail: "Monitoring agent removed from device DEV-1018." },
  { id: "AL-004", severity: "medium", title: "Policy violation: blocked app launched", employeeId: "EMP-1009", at: "2026-05-12T10:02:00Z", category: "policy", status: "open", detail: "BitTorrent client launched 3x in 24h." },
  { id: "AL-005", severity: "medium", title: "Idle > 4h during work hours", employeeId: "EMP-1041", at: "2026-05-11T15:30:00Z", category: "anomaly", status: "resolved", detail: "Idle 4h 12m without break entry." },
  { id: "AL-006", severity: "low", title: "Outdated agent version", employeeId: "EMP-1006", at: "2026-05-10T11:00:00Z", category: "agent", status: "open", detail: "Agent v2.3.1 — latest is v2.4.0." },
  { id: "AL-007", severity: "info", title: "New device registered", employeeId: "EMP-1012", at: "2026-05-09T08:00:00Z", category: "agent", status: "resolved", detail: "MacBook Pro 16\" enrolled." },
];

export const monitoringPolicy = {
  trackingMode: "balanced" as "minimal" | "balanced" | "strict",
  workHours: { start: "09:00", end: "18:00", timezone: "Asia/Kolkata" },
  capture: {
    appUsage: true, urlTracking: true, idleDetection: true,
    screenshots: false, screenshotInterval: 15, keystrokes: false, webcam: false,
  },
  privacy: {
    pauseOutsideWorkHours: true, blurScreenshots: true,
    incognitoMode: true, employeeCanPause: true, employeeViewableData: true,
  },
  retentionDays: 90,
};

export const appAllowlist = [
  { app: "Visual Studio Code", category: "productive", action: "allow" },
  { app: "Figma", category: "productive", action: "allow" },
  { app: "Slack", category: "neutral", action: "allow" },
  { app: "Chrome", category: "neutral", action: "allow" },
  { app: "Notion", category: "productive", action: "allow" },
  { app: "BitTorrent", category: "blocked", action: "block" },
  { app: "Steam", category: "blocked", action: "block" },
  { app: "Twitter / X", category: "distracting", action: "warn" },
  { app: "YouTube", category: "distracting", action: "warn" },
  { app: "Discord", category: "neutral", action: "allow" },
];

export const policyOverrides = [
  { employeeId: "EMP-1006", reason: "Director-level — full privacy", screenshots: false, urlTracking: false, idle: true },
  { employeeId: "EMP-1023", reason: "Parental leave — paused", screenshots: false, urlTracking: false, idle: false },
  { employeeId: "EMP-1041", reason: "Field sales — location only", screenshots: false, urlTracking: false, idle: false },
];

// ============ AI ASSISTANT ============
export interface AIAction {
  id: string; at: string; type: "summary" | "create" | "lookup" | "report" | "search";
  title: string; status: "completed" | "needs_review" | "pending"; tokens: number;
}
export const aiActionHistory: AIAction[] = [
  { id: "A-101", at: "2026-05-12T11:02:00Z", type: "summary", title: "Summarized today's team activity", status: "completed", tokens: 1240 },
  { id: "A-102", at: "2026-05-12T10:40:00Z", type: "create", title: "Created 5 tasks from #engineering thread", status: "needs_review", tokens: 2100 },
  { id: "A-103", at: "2026-05-12T09:55:00Z", type: "report", title: "Generated leave trend report — Q2", status: "completed", tokens: 3580 },
  { id: "A-104", at: "2026-05-11T17:20:00Z", type: "lookup", title: "Found 4 employees with attendance issues", status: "completed", tokens: 920 },
  { id: "A-105", at: "2026-05-11T14:00:00Z", type: "search", title: "Searched policies for 'parental leave'", status: "completed", tokens: 410 },
];
export const aiTokenUsage = { used: 142_300, limit: 500_000, plan: "Growth — 500k tokens / mo" };

export const aiInsights = [
  { id: "I-1", severity: "high" as Severity, title: "Engineering productivity dipped 8% this week",
    body: "Frontend team focus hours dropped from 6.4h to 5.9h. Likely tied to release week meetings.",
    sources: ["Monitoring · Productivity", "Calendar · Meetings"] },
  { id: "I-2", severity: "medium" as Severity, title: "5 employees consistently late this week",
    body: "Average start time pushed back 38 minutes vs baseline.",
    sources: ["Attendance", "Activity feed"] },
  { id: "I-3", severity: "low" as Severity, title: "Leave balance under 5 days for 12 employees",
    body: "Suggest a take-time-off campaign before Q3.",
    sources: ["HR · Leave balances"] },
  { id: "I-4", severity: "info" as Severity, title: "Q2 performance reviews 22% complete",
    body: "23 of 42 manager reviews still outstanding. Cycle closes May 30.",
    sources: ["Performance cycle"] },
];

// ============ SUBSCRIPTION ============
export interface ModuleEntitlement {
  key: string; name: string; description: string; status: "enabled" | "trial" | "locked" | "disabled";
  trialDaysLeft?: number; included: boolean;
}
export const subscription = {
  plan: "Growth",
  seats: { used: 42, total: 75 },
  renewsOn: "2026-11-01",
  mrr: "$1,875",
  storage: { used: 28.4, total: 100, unit: "GB" },
  aiTokens: { used: 142_300, total: 500_000 },
};

export const moduleEntitlements: ModuleEntitlement[] = [
  { key: "hr", name: "HR Operations", description: "Employees, leave, attendance, calendar", status: "enabled", included: true },
  { key: "work", name: "Work Management", description: "Workspaces, projects, tasks, kanban", status: "enabled", included: true },
  { key: "chat", name: "Team Chat", description: "Channels, DMs, threads", status: "enabled", included: true },
  { key: "ai", name: "AI Assistant", description: "Agentic copilot with insights", status: "enabled", included: true },
  { key: "monitoring", name: "Monitoring & Productivity", description: "Activity, apps, devices, policies", status: "trial", trialDaysLeft: 9, included: false },
  { key: "documents", name: "Documents", description: "Wiki, collab docs, search", status: "trial", trialDaysLeft: 14, included: false },
  { key: "workflows", name: "Workflow Automation", description: "Approvals, escalations, SLAs", status: "enabled", included: true },
  { key: "compliance", name: "Compliance & Audit", description: "Audit logs, retention, GDPR", status: "locked", included: false },
  { key: "billing", name: "Billing & Expenses", description: "Reimbursements & vendor payments", status: "locked", included: false },
  { key: "performance", name: "Performance & OKRs", description: "Reviews, goals, 1:1s", status: "locked", included: false },
];

// ============ WORKFLOWS ============
export type ResolverType = "reporting_manager" | "department_head" | "team_lead" | "permission_holder" | "specific_employee" | "previous_approver" | "escalation_owner";
export const resolverLabels: Record<ResolverType, string> = {
  reporting_manager: "Reporting manager",
  department_head: "Department head",
  team_lead: "Team lead",
  permission_holder: "Permission holder",
  specific_employee: "Specific employee",
  previous_approver: "Previous approver",
  escalation_owner: "Escalation owner",
};

export interface Workflow {
  id: string; name: string; trigger: string; steps: number; runs30d: number; avgTime: string;
  status: "active" | "draft" | "paused"; owner: string;
}
export const workflows: Workflow[] = [
  { id: "WF-101", name: "Leave Approval", trigger: "Leave request submitted", steps: 3, runs30d: 142, avgTime: "4h 12m", status: "active", owner: "HR" },
  { id: "WF-102", name: "Expense Reimbursement", trigger: "Expense > $500", steps: 4, runs30d: 38, avgTime: "1d 6h", status: "active", owner: "Finance" },
  { id: "WF-103", name: "New Hire Onboarding", trigger: "Employee created", steps: 8, runs30d: 5, avgTime: "3d", status: "active", owner: "HR" },
  { id: "WF-104", name: "Equipment Request", trigger: "Form submitted", steps: 3, runs30d: 12, avgTime: "8h", status: "active", owner: "IT" },
  { id: "WF-105", name: "Access Request", trigger: "Resource access", steps: 4, runs30d: 28, avgTime: "2h 40m", status: "active", owner: "Security" },
  { id: "WF-106", name: "Probation Review", trigger: "90 days post hire", steps: 3, runs30d: 4, avgTime: "5d", status: "draft", owner: "HR" },
  { id: "WF-107", name: "Document Approval", trigger: "Doc shared externally", steps: 2, runs30d: 17, avgTime: "1h 10m", status: "paused", owner: "Legal" },
];

export interface WorkflowStep {
  order: number; title: string; resolver: ResolverType; resolverDetail?: string;
  slaHours: number; status: "completed" | "active" | "pending" | "skipped";
  approverId?: string; at?: string; comment?: string;
}
export const workflowInstance = {
  id: "WI-9821", workflowId: "WF-101", workflowName: "Leave Approval",
  requesterId: "EMP-1031", subject: "Annual leave — 5 days (May 20–24)",
  startedAt: "2026-05-08T10:00:00Z", status: "in_progress" as const,
  steps: [
    { order: 1, title: "Reporting manager", resolver: "reporting_manager", slaHours: 24, status: "completed", approverId: "EMP-1003", at: "2026-05-08T14:30:00Z", comment: "Approved — coverage confirmed." },
    { order: 2, title: "Department head", resolver: "department_head", slaHours: 24, status: "active", approverId: "EMP-1002", comment: "" },
    { order: 3, title: "HR final review", resolver: "permission_holder", resolverDetail: "Permission: hr.leave.approve", slaHours: 12, status: "pending" },
  ] as WorkflowStep[],
};

// ============ COMPLIANCE / AUDIT ============
export interface AuditLog {
  id: string; at: string; actorId: string; module: string; event: string; severity: Severity;
  ip: string; meta: string;
}
const events = [
  ["HR","employee.updated","info"],["HR","leave.approved","info"],["Settings","policy.updated","medium"],
  ["Auth","login.success","info"],["Auth","login.failed","high"],["Monitoring","alert.acknowledged","info"],
  ["Work","project.deleted","high"],["Compliance","export.requested","medium"],["Settings","role.assigned","medium"],
  ["Integrations","webhook.created","low"],["Auth","mfa.disabled","critical"],["Billing","subscription.upgraded","info"],
];
export const auditLogs: AuditLog[] = Array.from({ length: 60 }, (_, i) => {
  const e = events[i % events.length];
  const emp = employees[i % employees.length];
  return {
    id: `AU-${4000+i}`, at: new Date(Date.now() - i*1000*60*37).toISOString(),
    actorId: emp.id, module: e[0], event: e[1], severity: e[2] as Severity,
    ip: `10.${i%6}.${i%200}.${i%150}`, meta: `target=${emp.id} request_id=req_${1000+i}`,
  };
});

export const retentionPolicies = [
  { domain: "Activity logs", days: 90, encrypted: true },
  { domain: "Audit logs", days: 365, encrypted: true },
  { domain: "Chat messages", days: 730, encrypted: true },
  { domain: "Screenshots", days: 30, encrypted: true },
  { domain: "Employee records (post-exit)", days: 2555, encrypted: true },
  { domain: "Leave history", days: 1825, encrypted: true },
];

export const legalHolds = [
  { id: "LH-01", subject: "Litigation — Acme vs Vendor X", custodians: 3, scope: "Email, Chat, Documents", createdBy: "Legal", at: "2026-03-12", status: "active" },
  { id: "LH-02", subject: "HR investigation — case 8821", custodians: 1, scope: "All", createdBy: "HR", at: "2026-04-02", status: "active" },
  { id: "LH-03", subject: "Internal audit Q1", custodians: 8, scope: "Audit, Activity", createdBy: "Compliance", at: "2026-02-01", status: "released" },
];

export const gdprRequests = [
  { id: "DR-201", type: "Export", subjectId: "EMP-1041", at: "2026-05-10", status: "completed", sizeMb: 84 },
  { id: "DR-202", type: "Delete", subjectId: "EMP-0998", at: "2026-05-09", status: "in_review", sizeMb: 0 },
  { id: "DR-203", type: "Export", subjectId: "EMP-1023", at: "2026-05-04", status: "completed", sizeMb: 120 },
  { id: "DR-204", type: "Rectify", subjectId: "EMP-1015", at: "2026-04-28", status: "completed", sizeMb: 0 },
];

export const exportLogs = [
  { id: "EX-501", at: "2026-05-12T08:30:00Z", actor: "Aarav Patel", scope: "Audit logs · last 30d", format: "CSV", size: "2.1 MB", status: "completed" },
  { id: "EX-502", at: "2026-05-11T17:00:00Z", actor: "Priya Sharma", scope: "Employee directory", format: "XLSX", size: "640 KB", status: "completed" },
  { id: "EX-503", at: "2026-05-11T11:14:00Z", actor: "Wei Lin", scope: "Project: ONEVO 2.0", format: "JSON", size: "4.8 MB", status: "completed" },
  { id: "EX-504", at: "2026-05-10T09:00:00Z", actor: "System", scope: "Compliance bundle", format: "ZIP", size: "120 MB", status: "in_progress" },
];

// ============ INTEGRATIONS ============
export interface Integration {
  key: string; name: string; category: "SSO" | "Calendar" | "Communication" | "Source control" | "Storage";
  status: "connected" | "disconnected" | "error"; lastSync?: string; lastSyncResult?: string;
  description: string; iconBg: string;
}
export const integrations: Integration[] = [
  { key: "google-sso", name: "Google Workspace SSO", category: "SSO", status: "connected", lastSync: "2026-05-12T07:30:00Z", lastSyncResult: "OK · 42 users", description: "SAML SSO + auto provisioning", iconBg: "#EA4335" },
  { key: "google-calendar", name: "Google Calendar", category: "Calendar", status: "connected", lastSync: "2026-05-12T08:50:00Z", lastSyncResult: "OK · synced 380 events", description: "Two-way sync of meetings & leave", iconBg: "#4285F4" },
  { key: "msteams", name: "Microsoft Teams", category: "Communication", status: "error", lastSync: "2026-05-11T22:14:00Z", lastSyncResult: "Failed: token expired", description: "Mirror channels and notifications", iconBg: "#5059C9" },
  { key: "github", name: "GitHub", category: "Source control", status: "connected", lastSync: "2026-05-12T09:10:00Z", lastSyncResult: "OK · 12 repos", description: "Link commits & PRs to tasks", iconBg: "#0F172A" },
  { key: "gitlab", name: "GitLab", category: "Source control", status: "disconnected", description: "Link commits & PRs to tasks", iconBg: "#FC6D26" },
  { key: "bitbucket", name: "Bitbucket", category: "Source control", status: "disconnected", description: "Link commits & PRs to tasks", iconBg: "#2684FF" },
  { key: "saml", name: "Custom SAML", category: "SSO", status: "disconnected", description: "Bring your own IdP (Okta, Azure AD)", iconBg: "#7C3AED" },
];

export const apiKeys = [
  { id: "key_a13f", name: "CI pipeline (read)", lastUsed: "2026-05-12T07:00:00Z", scopes: ["read:projects","read:tasks"], created: "2026-02-01" },
  { id: "key_b9c2", name: "Mobile app", lastUsed: "2026-05-12T09:30:00Z", scopes: ["read:*","write:tasks"], created: "2026-01-12" },
  { id: "key_c7d4", name: "Analytics ETL", lastUsed: "2026-05-11T23:00:00Z", scopes: ["read:hr","read:work"], created: "2026-03-22" },
];

export const webhooks = [
  { id: "wh-1", url: "https://hooks.acme.com/onevo/leave", events: ["leave.created","leave.approved"], status: "active", lastDelivery: "2026-05-12T08:21:00Z", successRate: 99.4 },
  { id: "wh-2", url: "https://hooks.acme.com/onevo/audit", events: ["audit.*"], status: "active", lastDelivery: "2026-05-12T09:01:00Z", successRate: 100 },
  { id: "wh-3", url: "https://staging.acme.com/onevo/tasks", events: ["task.created","task.updated"], status: "failing", lastDelivery: "2026-05-12T03:14:00Z", successRate: 64 },
];

export const webhookDeliveries = Array.from({ length: 18 }, (_, i) => ({
  id: `del_${5000+i}`,
  webhookId: ["wh-1","wh-2","wh-3"][i%3],
  event: ["leave.approved","audit.login.failed","task.updated","leave.created"][i%4],
  status: i % 6 === 5 ? "failed" : "delivered",
  code: i % 6 === 5 ? 504 : 200,
  at: new Date(Date.now() - i*1000*60*23).toISOString(),
  durationMs: 80 + (i*47)%500,
}));

// ============ PLATFORM ADMIN / TENANTS ============
export interface Tenant {
  id: string; name: string; domain: string; plan: "Starter" | "Growth" | "Enterprise" | "Trial";
  seats: number; status: "active" | "trial" | "suspended" | "cancelled";
  mrr: string; createdAt: string; region: "US" | "EU" | "IN" | "APAC";
  modules: string[]; health: "healthy" | "warning" | "critical";
  ownerEmail: string;
}
const tenantNames = ["Acme Corp","Northwind Labs","Globex","Initech","Hooli","Pied Piper","Stark Industries","Wayne Enterprises","Wonka Co","Soylent","Cyberdyne","Tyrell Corp","Umbrella Inc","Massive Dynamic","Aperture Sci"];
export const tenants: Tenant[] = tenantNames.map((n, i) => {
  const rr = r(2000+i);
  const plans: Tenant["plan"][] = ["Starter","Growth","Enterprise","Trial"];
  const stats: Tenant["status"][] = ["active","active","active","trial","active","suspended"];
  const regions: Tenant["region"][] = ["US","EU","IN","APAC"];
  const healths: Tenant["health"][] = ["healthy","healthy","healthy","warning","healthy","critical"];
  return {
    id: `T-${100+i}`, name: n, domain: n.toLowerCase().replace(/[^a-z]/g,"") + ".onevo.work",
    plan: plans[i%4], seats: 12 + Math.floor(rr()*240), status: stats[i%stats.length],
    mrr: "$" + (300 + Math.floor(rr()*8000)).toLocaleString(),
    createdAt: `2025-${String(1+(i%12)).padStart(2,"0")}-${String(1+(i%27)).padStart(2,"0")}`,
    region: regions[i%4],
    modules: ["hr","work","chat",...(i%2?["monitoring"]:[]),...(i%3?["ai"]:[]),...(i%4?["compliance"]:[])],
    health: healths[i%healths.length],
    ownerEmail: `owner@${n.toLowerCase().replace(/[^a-z]/g,"")}.com`,
  };
});

export const platformKpis = {
  totalTenants: tenants.length,
  activeTenants: tenants.filter(t=>t.status==="active").length,
  trialTenants: tenants.filter(t=>t.status==="trial").length,
  mrr: "$84,210",
  totalSeats: tenants.reduce((a,t)=>a+t.seats,0),
  systemUptime: 99.97,
  newTenants30d: 4,
  churn30d: 1,
};
