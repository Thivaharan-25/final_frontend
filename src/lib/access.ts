import type { Role } from "@/mock/data";

export type AccessLevel = "none" | "read" | "write" | "approve" | "manage" | "configure" | "full";

const lvl = (l: AccessLevel) => ({ none: 0, read: 1, write: 2, approve: 3, manage: 4, configure: 5, full: 6 }[l]);
export const hasAtLeast = (a: AccessLevel, b: AccessLevel) => lvl(a) >= lvl(b);

// Module keys map roughly to PRD areas.
export type Module =
  | "platform_console" | "platform_tenants" | "platform_provisioning" | "platform_health"
  | "platform_jobs" | "platform_flags" | "platform_templates"
  | "tenant_settings" | "branding" | "billing" | "entitlements"
  | "users" | "roles"
  | "employees" | "lifecycle" | "org" | "onboarding"
  | "leave" | "attendance" | "calendar" | "documents" | "reports"
  | "work" | "workspaces" | "projects" | "tasks" | "planning"
  | "time_tracking" | "resource_planning"
  | "chat" | "ai"
  | "monitoring" | "agents" | "allowlist" | "monitoring_policies" | "monitoring_overrides" | "privacy_center"
  | "integrations" | "api_keys" | "webhooks" | "repositories"
  | "notifications" | "approvals" | "audit" | "compliance";

type Matrix = Partial<Record<Module, AccessLevel>>;

const PLATFORM_ADMIN: Matrix = {
  platform_console: "full", platform_tenants: "full", platform_provisioning: "full",
  platform_health: "full", platform_jobs: "full", platform_flags: "full",
  platform_templates: "full", entitlements: "manage",
  integrations: "manage", api_keys: "manage", webhooks: "manage", audit: "full", billing: "manage",
};

const TENANT_OWNER: Matrix = {
  platform_health: "read",
  tenant_settings: "configure", branding: "configure", billing: "manage", entitlements: "read",
  users: "manage", roles: "configure",
  employees: "read", lifecycle: "read", org: "read", onboarding: "read",
  leave: "read", attendance: "read", calendar: "read", documents: "read", reports: "read",
  work: "read", workspaces: "read", projects: "read", tasks: "read", planning: "read",
  time_tracking: "read", resource_planning: "read",
  chat: "read", ai: "full",
  monitoring: "read", agents: "read", allowlist: "read", monitoring_policies: "read", monitoring_overrides: "read",
  integrations: "manage", repositories: "read",
  notifications: "configure", approvals: "approve", audit: "read", compliance: "manage",
};

const HR_ADMIN: Matrix = {
  tenant_settings: "read", users: "manage", roles: "manage",
  employees: "manage", lifecycle: "manage", org: "manage", onboarding: "manage",
  leave: "manage", attendance: "manage", calendar: "manage", documents: "manage", reports: "read",
  work: "read", workspaces: "read", projects: "read", tasks: "write",
  time_tracking: "read", resource_planning: "read",
  chat: "write", ai: "write",
  monitoring: "read",
  notifications: "configure", approvals: "approve", audit: "read", compliance: "manage",
};

const MANAGER: Matrix = {
  users: "read",
  employees: "read", org: "read", onboarding: "approve",
  leave: "approve", attendance: "approve", calendar: "manage", documents: "approve", reports: "read",
  work: "manage", workspaces: "manage", projects: "manage", tasks: "manage", planning: "manage",
  time_tracking: "approve", resource_planning: "manage",
  chat: "write", ai: "write",
  monitoring: "read", repositories: "read",
  notifications: "configure", approvals: "approve",
};

const EMPLOYEE: Matrix = {
  employees: "read", // own profile only — UI gate
  onboarding: "write", leave: "write", attendance: "write", calendar: "read",
  documents: "write", reports: "read",
  work: "manage", workspaces: "write", projects: "read", tasks: "manage",
  planning: "read", time_tracking: "write",
  chat: "write", ai: "write",
  privacy_center: "read", repositories: "read",
  notifications: "configure", approvals: "write",
};

const IT_ADMIN: Matrix = {
  platform_health: "read",
  tenant_settings: "configure", users: "read", roles: "read",
  documents: "read", reports: "read",
  work: "read", workspaces: "write", projects: "write", tasks: "manage",
  planning: "read", time_tracking: "write", resource_planning: "read",
  chat: "write", ai: "write",
  monitoring: "manage", agents: "manage", allowlist: "configure",
  monitoring_policies: "configure", monitoring_overrides: "configure", privacy_center: "configure",
  integrations: "manage", api_keys: "manage", webhooks: "manage", repositories: "manage",
  notifications: "configure", approvals: "approve", audit: "read", compliance: "read",
};

const FINANCE_ADMIN: Matrix = {
  platform_health: "read",
  tenant_settings: "read", billing: "manage", entitlements: "read",
  documents: "read", reports: "read",
  ai: "write",
  notifications: "configure", approvals: "approve", audit: "read", compliance: "read",
};

const ACCESS: Record<Role, Matrix> = {
  platform_admin: PLATFORM_ADMIN,
  tenant_owner: TENANT_OWNER,
  hr_admin: HR_ADMIN,
  manager: MANAGER,
  employee: EMPLOYEE,
  it_admin: IT_ADMIN,
  finance_admin: FINANCE_ADMIN,
};

export const can = (role: Role, mod: Module, min: AccessLevel = "read") => {
  const a = ACCESS[role][mod] ?? "none";
  return hasAtLeast(a, min);
};
export const accessOf = (role: Role, mod: Module): AccessLevel => ACCESS[role][mod] ?? "none";

// Map URL prefixes -> module
const ROUTE_MODULE: Array<[RegExp, Module]> = [
  [/^\/admin(\/|$)/, "platform_console"],
  [/^\/hr\/employees/, "employees"],
  [/^\/hr\/onboarding/, "onboarding"],
  [/^\/hr\/org/, "org"],
  [/^\/hr\/leave/, "leave"],
  [/^\/hr\/attendance/, "attendance"],
  [/^\/hr\/calendar/, "calendar"],
  [/^\/hr\/overview/, "employees"],
  [/^\/documents/, "documents"],
  [/^\/reports/, "reports"],
  [/^\/work\/timesheets/, "time_tracking"],
  [/^\/work\/resources/, "resource_planning"],
  [/^\/work\/(sprints|okrs|roadmap)/, "planning"],
  [/^\/work\/workspaces/, "workspaces"],
  [/^\/work\/projects/, "projects"],
  [/^\/work\/overview/, "work"],
  [/^\/workflows/, "work"],
  [/^\/chat/, "chat"],
  [/^\/ai/, "ai"],
  [/^\/inbox/, "approvals"],
  [/^\/monitoring\/policies/, "monitoring_policies"],
  [/^\/monitoring\/overrides/, "monitoring_overrides"],
  [/^\/monitoring\/allowlist/, "allowlist"],
  [/^\/monitoring\/agents/, "agents"],
  [/^\/monitoring\/privacy/, "privacy_center"],
  [/^\/monitoring/, "monitoring"],
  [/^\/settings\/users/, "users"],
  [/^\/settings\/roles/, "roles"],
  [/^\/settings\/billing/, "billing"],
  [/^\/settings\/subscription/, "billing"],
  [/^\/settings\/integrations/, "integrations"],
  [/^\/settings\/repositories/, "repositories"],
  [/^\/settings\/api-keys/, "api_keys"],
  [/^\/settings\/webhooks/, "webhooks"],
  [/^\/settings\/notifications/, "notifications"],
  [/^\/settings\/tenant/, "tenant_settings"],
  [/^\/compliance\/audit/, "audit"],
  [/^\/compliance/, "compliance"],
];

// Routes that are always allowed to any signed-in user
const ALWAYS_ALLOWED = [
  /^\/$/, /^\/dashboard(\/|$)/, /^\/mobile/, /^\/login/,
];

export function routeAccessCheck(role: Role, pathname: string): { allowed: boolean; module?: Module } {
  if (ALWAYS_ALLOWED.some(r => r.test(pathname))) return { allowed: true };

  // Platform admin: blocked from tenant app entirely (only /admin and /dashboard explanation)
  if (role === "platform_admin" && !/^\/admin(\/|$)/.test(pathname)) {
    return { allowed: false };
  }

  for (const [re, mod] of ROUTE_MODULE) {
    if (re.test(pathname)) {
      return { allowed: can(role, mod, "read"), module: mod };
    }
  }
  return { allowed: true }; // unknown routes: don't block
}

export const dashboardFor = (role: Role): string => ({
  platform_admin: "/admin/dashboard",
  tenant_owner: "/dashboard/owner",
  hr_admin: "/dashboard/hr",
  manager: "/dashboard/manager",
  employee: "/dashboard/employee",
  it_admin: "/dashboard/it",
  finance_admin: "/dashboard/finance",
}[role]);
