import {
  LayoutDashboard, Users, CalendarDays, ClipboardList, BarChart3,
  Briefcase, KanbanSquare, MessageSquare, Inbox, Settings, Sparkles,
  Building2, Activity, FileText, ShieldCheck, MonitorSmartphone, MapPin,
  AppWindow, Lock, Bell, GitBranch, Workflow, Receipt, Plug, Webhook,
  KeyRound, FileSearch, Scale, Smartphone, ShieldAlert, Eye, Cpu, ListChecks,
  UserPlus, Folder, Target, Zap, Map, Clock, Network, CreditCard, Shield, Server, HardDrive,
} from "lucide-react";
import type { Role } from "@/mock/data";
import type { LucideIcon } from "lucide-react";

export interface NavItem { title: string; url: string; icon: LucideIcon; badge?: string; }
export interface NavSection { label: string; items: NavItem[]; }

const PLATFORM: NavSection[] = [
  { label: "Platform", items: [
    { title: "Platform dashboard", url: "/admin/dashboard", icon: LayoutDashboard },
    { title: "Tenants", url: "/admin/tenants", icon: Building2 },
    { title: "Provisioning", url: "/admin/provision", icon: UserPlus },
    { title: "Platform health", url: "/admin/health", icon: Activity },
  ]},
];

const OWNER: NavSection[] = [
  { label: "Overview", items: [
    { title: "Dashboard", url: "/dashboard/owner", icon: LayoutDashboard },
    { title: "Approval inbox", url: "/inbox", icon: Inbox, badge: "5" },
    { title: "Reports", url: "/reports", icon: BarChart3 },
    { title: "Documents", url: "/documents", icon: Folder },
    { title: "AI assistant", url: "/ai", icon: Sparkles },
  ]},
  { label: "Workforce", items: [
    { title: "HR overview", url: "/hr/overview", icon: BarChart3 },
    { title: "Employees", url: "/hr/employees", icon: Users },
    { title: "Organization", url: "/hr/org", icon: Network },
    { title: "Leave", url: "/hr/leave", icon: ClipboardList },
    { title: "Attendance", url: "/hr/attendance", icon: Activity },
  ]},
  { label: "Work & monitoring", items: [
    { title: "Work overview", url: "/work/overview", icon: Briefcase },
    { title: "Monitoring summary", url: "/monitoring/overview", icon: Eye },
  ]},
  { label: "Tenant admin", items: [
    { title: "Tenant settings", url: "/settings/tenant", icon: Settings },
    { title: "Users", url: "/settings/users", icon: Users },
    { title: "Roles & permissions", url: "/settings/roles", icon: Shield },
    { title: "Subscription", url: "/settings/subscription", icon: Receipt },
    { title: "Billing", url: "/settings/billing", icon: CreditCard },
    { title: "Integrations", url: "/settings/integrations", icon: Plug },
    { title: "Compliance", url: "/compliance/overview", icon: ShieldCheck },
    { title: "Audit log", url: "/compliance/audit", icon: FileSearch },
    { title: "Notifications", url: "/settings/notifications", icon: Bell },
  ]},
];

const HR: NavSection[] = [
  { label: "HR", items: [
    { title: "HR dashboard", url: "/dashboard/hr", icon: LayoutDashboard },
    { title: "Employees", url: "/hr/employees", icon: Users },
    { title: "Onboarding", url: "/hr/onboarding", icon: UserPlus },
    { title: "Organization", url: "/hr/org", icon: Network },
    { title: "Leave", url: "/hr/leave", icon: ClipboardList },
    { title: "Attendance", url: "/hr/attendance", icon: Activity },
    { title: "Calendar", url: "/hr/calendar", icon: CalendarDays },
    { title: "Documents", url: "/documents", icon: Folder },
    { title: "Reports", url: "/reports", icon: BarChart3 },
  ]},
  { label: "Workspace", items: [
    { title: "Approval inbox", url: "/inbox", icon: Inbox, badge: "5" },
    { title: "Team chat", url: "/chat", icon: MessageSquare },
    { title: "AI assistant", url: "/ai", icon: Sparkles },
  ]},
  { label: "Admin", items: [
    { title: "Users", url: "/settings/users", icon: Users },
    { title: "Roles", url: "/settings/roles", icon: Shield },
    { title: "Notifications", url: "/settings/notifications", icon: Bell },
    { title: "Compliance", url: "/compliance/overview", icon: ShieldCheck },
  ]},
];

const MANAGER: NavSection[] = [
  { label: "Team", items: [
    { title: "Manager dashboard", url: "/dashboard/manager", icon: LayoutDashboard },
    { title: "Team", url: "/hr/employees", icon: Users },
    { title: "Leave approvals", url: "/hr/leave", icon: ClipboardList },
    { title: "Attendance", url: "/hr/attendance", icon: Activity },
    { title: "Calendar", url: "/hr/calendar", icon: CalendarDays },
  ]},
  { label: "Work", items: [
    { title: "Workspaces", url: "/work/workspaces", icon: Building2 },
    { title: "Projects", url: "/work/projects/PR-101", icon: KanbanSquare },
    { title: "Sprints", url: "/work/sprints", icon: Zap },
    { title: "OKRs", url: "/work/okrs", icon: Target },
    { title: "Roadmap", url: "/work/roadmap", icon: Map },
    { title: "Timesheets", url: "/work/timesheets", icon: Clock },
    { title: "Resources", url: "/work/resources", icon: Users },
    { title: "Workflows", url: "/workflows", icon: Workflow },
  ]},
  { label: "Workspace", items: [
    { title: "Approval inbox", url: "/inbox", icon: Inbox, badge: "5" },
    { title: "Team chat", url: "/chat", icon: MessageSquare },
    { title: "Reports", url: "/reports", icon: BarChart3 },
    { title: "AI assistant", url: "/ai", icon: Sparkles },
  ]},
];

const EMPLOYEE: NavSection[] = [
  { label: "Me", items: [
    { title: "My dashboard", url: "/dashboard/employee", icon: LayoutDashboard },
    { title: "My profile", url: "/hr/employees", icon: Users },
    { title: "My leave", url: "/hr/leave", icon: ClipboardList },
    { title: "My attendance", url: "/hr/attendance", icon: Activity },
    { title: "My tasks", url: "/work/overview", icon: KanbanSquare },
    { title: "Calendar", url: "/hr/calendar", icon: CalendarDays },
    { title: "My documents", url: "/documents", icon: Folder },
  ]},
  { label: "Workspace", items: [
    { title: "Team chat", url: "/chat", icon: MessageSquare },
    { title: "AI assistant", url: "/ai", icon: Sparkles },
    { title: "Privacy center", url: "/monitoring/privacy", icon: Lock },
    { title: "Mobile preview", url: "/mobile", icon: Smartphone },
  ]},
];

const IT: NavSection[] = [
  { label: "Security & IT", items: [
    { title: "IT dashboard", url: "/dashboard/it", icon: LayoutDashboard },
    { title: "Monitoring", url: "/monitoring/overview", icon: Eye },
    { title: "Devices", url: "/monitoring/devices", icon: MonitorSmartphone },
    { title: "Agents", url: "/monitoring/agents", icon: Cpu },
    { title: "Alerts", url: "/monitoring/alerts", icon: ShieldAlert, badge: "7" },
    { title: "Activity", url: "/monitoring/activity", icon: Activity },
    { title: "App usage", url: "/monitoring/apps", icon: AppWindow },
    { title: "Locations", url: "/monitoring/locations", icon: MapPin },
  ]},
  { label: "Policies", items: [
    { title: "Monitoring policies", url: "/monitoring/policies", icon: Lock },
    { title: "Policy overrides", url: "/monitoring/overrides", icon: ListChecks },
    { title: "App allowlist", url: "/monitoring/allowlist", icon: ShieldCheck },
  ]},
  { label: "Integrations", items: [
    { title: "Integrations", url: "/settings/integrations", icon: Plug },
    { title: "Repositories", url: "/settings/repositories", icon: GitBranch },
    { title: "API keys", url: "/settings/api-keys", icon: KeyRound },
    { title: "Webhooks", url: "/settings/webhooks", icon: Webhook },
    { title: "Audit log", url: "/compliance/audit", icon: FileSearch },
    { title: "Notifications", url: "/settings/notifications", icon: Bell },
  ]},
];

const FINANCE: NavSection[] = [
  { label: "Billing", items: [
    { title: "Billing dashboard", url: "/dashboard/finance", icon: LayoutDashboard },
    { title: "Subscription", url: "/settings/subscription", icon: Receipt },
    { title: "Invoices & payment", url: "/settings/billing", icon: CreditCard },
    { title: "Usage & limits", url: "/reports", icon: HardDrive },
  ]},
  { label: "Reports & docs", items: [
    { title: "Billing reports", url: "/reports", icon: BarChart3 },
    { title: "Billing documents", url: "/documents", icon: Folder },
    { title: "Audit log", url: "/compliance/audit", icon: FileSearch },
  ]},
  { label: "Preferences", items: [
    { title: "Notifications", url: "/settings/notifications", icon: Bell },
  ]},
];

export const sidebarFor = (role: Role): NavSection[] => ({
  platform_admin: PLATFORM,
  tenant_owner: OWNER,
  hr_admin: HR,
  manager: MANAGER,
  employee: EMPLOYEE,
  it_admin: IT,
  finance_admin: FINANCE,
}[role]);
