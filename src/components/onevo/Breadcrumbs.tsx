import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

const LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  hr: "People",
  work: "Work",
  monitoring: "Monitoring",
  compliance: "Compliance",
  settings: "Settings",
  workflows: "Workflows",
  admin: "Developer console",
  inbox: "Inbox",
  chat: "Team chat",
  ai: "AI assistant",
  mobile: "Mobile preview",
  employees: "Employees",
  leave: "Leave",
  attendance: "Attendance",
  calendar: "Calendar",
  overview: "Overview",
  projects: "Projects",
  workspaces: "Workspaces",
  activity: "Activity timeline",
  apps: "App usage",
  devices: "Devices",
  locations: "Locations",
  alerts: "Alerts",
  agents: "Agent health",
  policies: "Monitoring policies",
  allowlist: "App allowlist",
  overrides: "Policy overrides",
  privacy: "Privacy center",
  audit: "Audit log",
  retention: "Data retention",
  "legal-hold": "Legal hold",
  gdpr: "GDPR requests",
  exports: "Data exports",
  tenant: "Tenant settings",
  subscription: "Subscription",
  integrations: "Integrations",
  "api-keys": "API keys",
  webhooks: "Webhooks",
  builder: "Workflow builder",
  tenants: "Tenants",
  provision: "Provision tenant",
  health: "System health",
};

function label(seg: string) {
  if (LABELS[seg]) return LABELS[seg];
  if (seg.startsWith("EMP-") || seg.startsWith("PR-") || seg.startsWith("T-") || seg.startsWith("ws-")) return seg;
  return seg.replace(/-/g, " ").replace(/^./, c => c.toUpperCase());
}

export function Breadcrumbs() {
  const pathname = useRouterState({ select: r => r.location.pathname });
  const segs = pathname.split("/").filter(Boolean);
  if (segs.length === 0 || (segs.length === 1 && segs[0] === "dashboard")) return null;

  let acc = "";
  const crumbs = segs.map(s => { acc += "/" + s; return { href: acc, text: label(s) }; });

  return (
    <nav aria-label="Breadcrumb" className="hidden items-center gap-1 text-xs text-muted-foreground md:flex">
      <Link to="/dashboard" className="inline-flex items-center gap-1 hover:text-foreground">
        <Home className="h-3 w-3" />
      </Link>
      {crumbs.map((c, i) => (
        <span key={c.href} className="inline-flex items-center gap-1">
          <ChevronRight className="h-3 w-3 opacity-50" />
          {i === crumbs.length - 1 ? (
            <span className="font-medium text-foreground">{c.text}</span>
          ) : (
            <Link to={c.href as never} className="hover:text-foreground">{c.text}</Link>
          )}
        </span>
      ))}
    </nav>
  );
}
