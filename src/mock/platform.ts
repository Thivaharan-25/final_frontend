// Phase 5: Platform Admin / Implementation-based SaaS mock data
import { tenants as baseTenants } from "./phase2";

export type SetupStatus = "draft" | "in_setup" | "configuration_pending" | "ready_for_activation" | "active" | "suspended" | "cancelled";
export type CommercialModel = "monthly" | "annual" | "one_time_license";
export type InviteStatus = "not_sent" | "sent" | "accepted" | "expired";

export interface CustomerTenant {
  id: string;
  name: string;
  slug: string;
  country: string;
  industry: string;
  size: string;
  commercialModel: CommercialModel;
  corePackage: "HR Core" | "HR + Work" | "Full Suite";
  corePackageStatus: "not_configured" | "configured";
  addOns: string[];
  setupStatus: SetupStatus;
  ownerInvite: InviteStatus;
  ownerEmail: string;
  ownerName: string;
  goLive: string;
  health: "healthy" | "warning" | "critical";
  setupFee: string;
  monthly: string;
  pendingTasks: number;
  overdueTasks: number;
  createdAt: string;
}

const COUNTRIES = ["Sri Lanka", "United States", "India", "United Kingdom", "Singapore", "UAE", "Australia", "Germany"];
const INDUSTRIES = ["Software", "Manufacturing", "Retail", "Healthcare", "Financial Services", "Logistics", "Education", "BPO"];
const SIZES = ["1–25", "26–100", "101–500", "501–2000", "2000+"];
const ADDONS_POOL = ["Work Management", "Monitoring & Productivity", "AI Assistant", "Documents", "Advanced Reports", "Compliance", "Repository Integrations", "Mobile App"];
const STATUSES: SetupStatus[] = ["active", "in_setup", "ready_for_activation", "configuration_pending", "draft", "active", "suspended", "active", "in_setup", "active"];
const PACKAGES: CustomerTenant["corePackage"][] = ["HR Core", "HR + Work", "Full Suite"];
const COMMERCIAL: CommercialModel[] = ["monthly", "annual", "one_time_license"];

export const customerTenants: CustomerTenant[] = baseTenants.map((t, i) => {
  const status = STATUSES[i % STATUSES.length];
  const isActive = status === "active";
  const corePackage = PACKAGES[i % 3];
  const addOnsCount = corePackage === "Full Suite" ? 6 : corePackage === "HR + Work" ? 3 : 1;
  return {
    id: t.id,
    name: t.name,
    slug: t.name.toLowerCase().replace(/[^a-z]/g, ""),
    country: COUNTRIES[i % COUNTRIES.length],
    industry: INDUSTRIES[i % INDUSTRIES.length],
    size: SIZES[i % SIZES.length],
    commercialModel: COMMERCIAL[i % 3],
    corePackage,
    corePackageStatus: status === "draft" ? "not_configured" : "configured",
    addOns: ADDONS_POOL.slice(0, addOnsCount),
    setupStatus: status,
    ownerInvite: isActive ? "accepted" : status === "ready_for_activation" ? "sent" : status === "draft" ? "not_sent" : "sent",
    ownerEmail: t.ownerEmail,
    ownerName: ["Anjali Perera", "Dinesh Kumar", "Sara Lee", "Marc Aubert", "Priya Singh", "Ahmed Hassan"][i % 6],
    goLive: `2026-${String(5 + (i % 6)).padStart(2, "0")}-${String(1 + (i * 3) % 27).padStart(2, "0")}`,
    health: t.health,
    setupFee: "$" + (2500 + (i * 350) % 6000).toLocaleString(),
    monthly: t.mrr,
    pendingTasks: status === "active" ? 0 : 3 + (i % 6),
    overdueTasks: status === "in_setup" || status === "configuration_pending" ? (i % 3) : 0,
    createdAt: t.createdAt,
  };
});

export const setupStatusLabels: Record<SetupStatus, string> = {
  draft: "Draft",
  in_setup: "In Setup",
  configuration_pending: "Configuration Pending",
  ready_for_activation: "Ready for Activation",
  active: "Active",
  suspended: "Suspended",
  cancelled: "Cancelled",
};

export const setupStatusStyles: Record<SetupStatus, string> = {
  draft: "bg-muted text-muted-foreground",
  in_setup: "bg-accent/15 text-accent-foreground border-accent/30",
  configuration_pending: "bg-warning/10 text-warning border-warning/30",
  ready_for_activation: "bg-primary/10 text-primary border-primary/30",
  active: "bg-success/10 text-success border-success/30",
  suspended: "bg-destructive/10 text-destructive border-destructive/30",
  cancelled: "bg-muted text-muted-foreground",
};

export const platformOpsKpis = {
  totalCustomers: customerTenants.length,
  inSetup: customerTenants.filter(t => t.setupStatus === "in_setup").length,
  configPending: customerTenants.filter(t => t.setupStatus === "configuration_pending").length,
  readyForActivation: customerTenants.filter(t => t.setupStatus === "ready_for_activation").length,
  active: customerTenants.filter(t => t.setupStatus === "active").length,
  suspended: customerTenants.filter(t => t.setupStatus === "suspended").length,
  pendingTasks: customerTenants.reduce((a, t) => a + t.pendingTasks, 0),
  overdueTasks: customerTenants.reduce((a, t) => a + t.overdueTasks, 0),
  corePackageCustomers: customerTenants.filter(t => t.corePackageStatus === "configured").length,
  addOnAdoption: Math.round(customerTenants.reduce((a, t) => a + t.addOns.length, 0) / customerTenants.length * 10) / 10,
  setupFeeRevenue: "$48,200",
  monthlyRevenue: "$84,210",
  failedJobs: 3,
};

export interface ModuleDef {
  key: string; name: string; category: "core" | "addon"; description: string;
  setupRequired: boolean; price: string; status: "active" | "inactive";
}
export const moduleCatalog: ModuleDef[] = [
  { key: "hr_core", name: "HR Core (Required)", category: "core", description: "Employees, organization, leave, attendance, calendar, documents.", setupRequired: true, price: "Included in Core Package", status: "active" },
  { key: "work", name: "Work Management", category: "addon", description: "Workspaces, projects, tasks, sprints, OKRs, roadmap.", setupRequired: true, price: "$6 / user / mo", status: "active" },
  { key: "monitoring", name: "Monitoring & Productivity", category: "addon", description: "Activity, devices, app usage, allowlist, policies.", setupRequired: true, price: "$8 / user / mo", status: "active" },
  { key: "ai", name: "AI Assistant", category: "addon", description: "Agentic copilot with insights and automations.", setupRequired: false, price: "$5 / user / mo", status: "active" },
  { key: "documents", name: "Documents", category: "addon", description: "Wiki, collaborative docs, search.", setupRequired: false, price: "$3 / user / mo", status: "active" },
  { key: "reports", name: "Advanced Reports", category: "addon", description: "Custom reports, scheduled exports.", setupRequired: false, price: "$4 / user / mo", status: "active" },
  { key: "compliance", name: "Compliance", category: "addon", description: "Audit logs, retention, GDPR exports.", setupRequired: true, price: "$7 / user / mo", status: "active" },
  { key: "repos", name: "Repository Integrations", category: "addon", description: "GitHub, GitLab, Bitbucket, Azure DevOps.", setupRequired: true, price: "$2 / user / mo", status: "active" },
  { key: "api", name: "API / Webhooks", category: "addon", description: "REST API, webhooks, automation hooks.", setupRequired: true, price: "$150 / mo flat", status: "active" },
  { key: "mobile", name: "Mobile Employee App", category: "addon", description: "iOS/Android employee app.", setupRequired: false, price: "$2 / user / mo", status: "active" },
  { key: "payroll", name: "Payroll", category: "addon", description: "Placeholder — coming soon.", setupRequired: true, price: "TBD", status: "inactive" },
  { key: "performance", name: "Performance & OKRs", category: "addon", description: "Placeholder — coming soon.", setupRequired: false, price: "TBD", status: "inactive" },
];

export interface TemplateDef { key: string; category: string; name: string; items: number; }
export const setupTemplates: TemplateDef[] = [
  { key: "role_basic", category: "Role templates", name: "Standard role pack (HR/Manager/Employee)", items: 6 },
  { key: "role_ent", category: "Role templates", name: "Enterprise role pack (12 roles)", items: 12 },
  { key: "org_lk", category: "Org templates", name: "Sri Lanka 5-dept structure", items: 5 },
  { key: "org_us", category: "Org templates", name: "US matrix org structure", items: 8 },
  { key: "leave_lk", category: "Leave templates", name: "Sri Lanka statutory leave", items: 6 },
  { key: "leave_global", category: "Leave templates", name: "Global flexible leave policy", items: 5 },
  { key: "onb_basic", category: "Onboarding templates", name: "Standard 14-day onboarding", items: 18 },
  { key: "mon_strict", category: "Monitoring templates", name: "Strict monitoring policy", items: 8 },
  { key: "mon_balanced", category: "Monitoring templates", name: "Balanced monitoring policy", items: 6 },
  { key: "allow_dev", category: "App allowlist templates", name: "Engineering allowlist", items: 42 },
  { key: "allow_ops", category: "App allowlist templates", name: "Operations allowlist", items: 28 },
  { key: "work_agile", category: "Work templates", name: "Scrum project template", items: 9 },
  { key: "work_kanban", category: "Work templates", name: "Kanban project template", items: 5 },
  { key: "doc_basic", category: "Document templates", name: "HR document folder set", items: 12 },
  { key: "notif_basic", category: "Notification templates", name: "Default notification matrix", items: 22 },
  { key: "import_emp", category: "Data import templates", name: "Employee CSV mapping", items: 18 },
];

export interface SetupService {
  key: string; name: string; relatedModule: string; included: boolean;
  checklistItems: number; status: "not_started" | "in_progress" | "done"; owner: string;
}
export const setupServices: SetupService[] = [
  { key: "emp_import", name: "Employee data import", relatedModule: "HR Core", included: true, checklistItems: 6, status: "in_progress", owner: "Implementation Team" },
  { key: "dept_setup", name: "Department / team setup", relatedModule: "HR Core", included: true, checklistItems: 4, status: "done", owner: "Implementation Team" },
  { key: "leave_policy", name: "Leave policy setup", relatedModule: "HR Core", included: true, checklistItems: 5, status: "in_progress", owner: "HR Consultant" },
  { key: "wf_approvals", name: "Workflow approval setup", relatedModule: "Work Management", included: false, checklistItems: 7, status: "not_started", owner: "Solutions Engineer" },
  { key: "mon_policy", name: "Monitoring policy setup", relatedModule: "Monitoring", included: false, checklistItems: 5, status: "not_started", owner: "Solutions Engineer" },
  { key: "allowlist", name: "App allowlist setup", relatedModule: "Monitoring", included: false, checklistItems: 4, status: "not_started", owner: "Solutions Engineer" },
  { key: "doc_templates", name: "Document template setup", relatedModule: "Documents", included: false, checklistItems: 3, status: "not_started", owner: "Implementation Team" },
  { key: "integration", name: "Integration setup", relatedModule: "Integrations", included: false, checklistItems: 6, status: "not_started", owner: "Solutions Engineer" },
  { key: "training", name: "Training / onboarding support", relatedModule: "All", included: true, checklistItems: 4, status: "in_progress", owner: "Customer Success" },
];

export interface PlatformJob {
  key: string; name: string; lastRun: string; status: "ok" | "warning" | "failed";
  duration: string; failedCount: number; schedule: string;
}
export const platformJobs: PlatformJob[] = [
  { key: "notif", name: "Notification digest", lastRun: "2026-05-12T08:00:00Z", status: "ok", duration: "42s", failedCount: 0, schedule: "Hourly" },
  { key: "leave_accrual", name: "Leave accrual", lastRun: "2026-05-12T01:00:00Z", status: "ok", duration: "3m 12s", failedCount: 0, schedule: "Daily 01:00" },
  { key: "report_gen", name: "Report generation", lastRun: "2026-05-12T06:00:00Z", status: "ok", duration: "8m 04s", failedCount: 0, schedule: "Daily 06:00" },
  { key: "retention", name: "Retention sweep", lastRun: "2026-05-11T22:00:00Z", status: "warning", duration: "12m 41s", failedCount: 1, schedule: "Daily 22:00" },
  { key: "webhook_retry", name: "Webhook retry", lastRun: "2026-05-12T11:55:00Z", status: "failed", duration: "1m 02s", failedCount: 2, schedule: "Every 5 min" },
  { key: "usage_calc", name: "Tenant usage calculation", lastRun: "2026-05-12T00:30:00Z", status: "ok", duration: "5m 18s", failedCount: 0, schedule: "Daily 00:30" },
  { key: "ai_reset", name: "AI token reset", lastRun: "2026-05-01T00:00:00Z", status: "ok", duration: "11s", failedCount: 0, schedule: "Monthly" },
  { key: "agent_health", name: "Agent health check", lastRun: "2026-05-12T11:50:00Z", status: "ok", duration: "1m 42s", failedCount: 0, schedule: "Every 10 min" },
];

export interface FeatureFlag {
  key: string; name: string; description: string; rollout: "off" | "internal" | "beta" | "ga"; tenants: number;
}
export const featureFlags: FeatureFlag[] = [
  { key: "ai_v3", name: "AI Assistant v3", description: "Next-gen agentic flows for HR & Work.", rollout: "beta", tenants: 4 },
  { key: "perf_mod", name: "Performance & OKRs", description: "Enable preview of performance module.", rollout: "internal", tenants: 1 },
  { key: "mobile_v2", name: "Mobile App v2", description: "New mobile shell with offline cache.", rollout: "ga", tenants: 12 },
  { key: "advanced_audit", name: "Advanced audit exports", description: "SIEM-grade exports.", rollout: "internal", tenants: 0 },
  { key: "ml_anomaly", name: "ML anomaly detection", description: "Activity anomaly detection model v2.", rollout: "off", tenants: 0 },
];

export interface PlatformActivity {
  id: string; at: string; actor: string; tenant: string; event: string; severity: "info" | "warning" | "critical";
}
export const platformActivity: PlatformActivity[] = [
  { id: "PA-1", at: "2026-05-12T11:42:00Z", actor: "platform@onevo.com", tenant: "Acme Corp", event: "Tenant activated", severity: "info" },
  { id: "PA-2", at: "2026-05-12T10:18:00Z", actor: "platform@onevo.com", tenant: "Initech", event: "Owner invitation sent", severity: "info" },
  { id: "PA-3", at: "2026-05-12T09:55:00Z", actor: "system", tenant: "Hooli", event: "Webhook retry job failed", severity: "warning" },
  { id: "PA-4", at: "2026-05-12T09:14:00Z", actor: "platform@onevo.com", tenant: "Globex", event: "Module 'Monitoring' enabled", severity: "info" },
  { id: "PA-5", at: "2026-05-12T08:50:00Z", actor: "platform@onevo.com", tenant: "Pied Piper", event: "Setup template applied: Sri Lanka statutory leave", severity: "info" },
  { id: "PA-6", at: "2026-05-11T22:31:00Z", actor: "platform@onevo.com", tenant: "Stark Industries", event: "Tenant suspended", severity: "critical" },
  { id: "PA-7", at: "2026-05-11T18:02:00Z", actor: "platform@onevo.com", tenant: "Wayne Enterprises", event: "Customer profile created", severity: "info" },
  { id: "PA-8", at: "2026-05-11T16:30:00Z", actor: "system", tenant: "Wonka Co", event: "Usage limit reached: AI tokens", severity: "warning" },
  { id: "PA-9", at: "2026-05-11T14:12:00Z", actor: "platform@onevo.com", tenant: "Cyberdyne", event: "Commercial setup updated", severity: "info" },
  { id: "PA-10", at: "2026-05-11T11:00:00Z", actor: "platform@onevo.com", tenant: "Tyrell Corp", event: "Add-on enabled: Compliance", severity: "info" },
];

export const recentActivations = customerTenants
  .filter(t => t.setupStatus === "active")
  .slice(0, 5)
  .map(t => ({ ...t, activatedAt: t.createdAt }));
