import { useState } from "react";
import { createFileRoute, Outlet, Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  Bell,
  Bot,
  Building2,
  Check,
  ChevronDown,
  CircleHelp,
  Cpu,
  FileStack,
  Flag,
  GitBranch,
  Grid2X2,
  Home,
  KeyRound,
  Layers,
  ListOrdered,
  Package,
  Plus,
  RadioTower,
  Receipt,
  ScrollText,
  Search,
  Server,
  Settings as SettingsIcon,
  ShieldAlert,
  SlidersHorizontal,
  ToggleRight,
  UserCog,
  type LucideIcon,
  Wrench,
  X,
} from "lucide-react";
import { PermissionDenied } from "@/components/onevo/States";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useSession } from "@/lib/session";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

type ConsoleLink = { url: string; icon: LucideIcon; label: string; badge?: string };
type ConsoleSection = {
  key: string;
  label: string;
  icon: LucideIcon;
  defaultUrl: string;
  hasCreate?: boolean;
  createUrl?: string;
  createLabel?: string;
  sidebar: ConsoleLink[];
};

const sections: ConsoleSection[] = [
  { key: "home", label: "Home", icon: Home, defaultUrl: "/admin/dashboard", sidebar: [] },
  {
    key: "tenants",
    label: "Tenants",
    icon: Building2,
    defaultUrl: "/admin/tenants",
    sidebar: [
      { url: "/admin/tenants", icon: Building2, label: "All Tenants" },
      { url: "/admin/provision", icon: Plus, label: "New Tenant Wizard" },
    ],
  },
  {
    key: "commercial",
    label: "Commercial",
    icon: Package,
    defaultUrl: "/admin/subscription-plans",
    hasCreate: true,
    createUrl: "/admin/subscription-plans",
    createLabel: "Open subscription plan creation",
    sidebar: [
      { url: "/admin/subscription-plans", icon: Layers, label: "Subscription Plans" },
      { url: "/admin/module-catalog", icon: Package, label: "Module Catalog" },
      { url: "/admin/setup-services", icon: Wrench, label: "Setup Services" },
      { url: "/admin/activity", icon: Receipt, label: "Payment Gateways" },
      { url: "/admin/activity", icon: Receipt, label: "Billing Evidence" },
      { url: "/admin/activity", icon: Activity, label: "Maintenance Renewals" },
    ],
  },
  {
    key: "templates",
    label: "Templates",
    icon: FileStack,
    defaultUrl: "/admin/templates",
    hasCreate: true,
    createUrl: "/admin/templates",
    createLabel: "Open template creation",
    sidebar: [
      { url: "/admin/templates", icon: FileStack, label: "Configuration Templates" },
      { url: "/admin/templates", icon: ShieldAlert, label: "Role Templates" },
      { url: "/admin/templates", icon: Grid2X2, label: "App Allowlist Templates" },
    ],
  },
  {
    key: "platform",
    label: "Platform",
    icon: Server,
    defaultUrl: "/admin/health",
    sidebar: [
      { url: "/admin/flags", icon: ToggleRight, label: "Feature Flags" },
      { url: "/admin/health", icon: Activity, label: "Platform Health" },
      { url: "/admin/jobs", icon: Cpu, label: "Platform Jobs" },
      { url: "/admin/health", icon: Bot, label: "Agent Versions" },
      { url: "/admin/jobs", icon: RadioTower, label: "Agent Rings" },
      { url: "/admin/health", icon: UserCog, label: "Admin Accounts" },
    ],
  },
  {
    key: "audit",
    label: "Audit",
    icon: ScrollText,
    defaultUrl: "/admin/activity",
    sidebar: [
      { url: "/admin/activity", icon: ListOrdered, label: "Audit Log" },
      { url: "/admin/activity", icon: Building2, label: "Tenant Audit" },
      { url: "/admin/activity", icon: ShieldAlert, label: "Admin Actions" },
      { url: "/admin/activity", icon: KeyRound, label: "Secret Rotation History" },
    ],
  },
  {
    key: "settings",
    label: "Settings",
    icon: SettingsIcon,
    defaultUrl: "/admin/dashboard",
    sidebar: [
      { url: "/admin/dashboard", icon: SlidersHorizontal, label: "Console Preferences" },
      { url: "/admin/health", icon: Layers, label: "Environment" },
      { url: "/admin/activity", icon: KeyRound, label: "API Access" },
      { url: "/admin/activity", icon: Bell, label: "Notification Rules" },
    ],
  },
];

function AdminLayout() {
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const { role } = useSession();

  if (role !== "platform_admin") {
    return (
      <div className="min-h-screen bg-background p-8">
        <div className="mx-auto max-w-2xl">
          <PermissionDenied requiredRole="Platform Admin" />
          <div className="mt-4 flex justify-center gap-2">
            <Link to="/dashboard">
              <Button variant="outline">Back to my dashboard</Button>
            </Link>
            <Link to="/login/$persona" params={{ persona: "platform-admin" }}>
              <Button>Sign in as Platform Admin</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return <AdminLayoutInner pathname={pathname} />;
}

function AdminLayoutInner({ pathname }: { pathname: string }) {
  const activeSection = sectionForPath(pathname);
  const hasPanel = activeSection.sidebar.length > 0;
  const [showNotificationPrompt, setShowNotificationPrompt] = useState(true);

  return (
    <div className="developer-platform flex h-screen w-full flex-col overflow-hidden bg-[#F4F5F7] text-[#1E1E1E]">
      <ConsoleTopbar />
      <div className="flex min-h-0 flex-1">
        <ConsoleRail activeKey={activeSection.key} />
        {hasPanel && <ConsolePanel section={activeSection} pathname={pathname} />}
        <div className="flex min-w-0 flex-1 flex-col">
          {showNotificationPrompt && (
            <ConsoleNotificationPrompt onDismiss={() => setShowNotificationPrompt(false)} />
          )}
          <main className="developer-platform-main min-h-0 flex-1 overflow-auto bg-[#F7F8FA]">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}

function sectionForPath(pathname: string) {
  return (
    sections.find(
      (section) =>
        section.defaultUrl === pathname ||
        section.sidebar.some((item) => pathname.startsWith(item.url)),
    ) ?? sections[0]
  );
}

function ConsoleRail({ activeKey }: { activeKey: string }) {
  return (
    <aside className="z-20 m-2 flex w-[78px] shrink-0 flex-col items-center rounded-xl bg-black py-2.5 text-white shadow-[0_2px_16px_rgba(0,0,0,0.22)]">
      <nav className="flex min-h-0 flex-1 flex-col items-center gap-1 overflow-y-auto px-1.5">
        {sections.map((section) => {
          const active = activeKey === section.key;
          const Icon = section.icon;
          return (
            <Link
              key={section.key}
              to={section.defaultUrl}
              title={section.label}
              className={`flex w-[66px] flex-col items-center justify-center gap-1 rounded-lg px-1 py-2 text-center transition ${
                active
                  ? "bg-white/15 text-white"
                  : "text-white/35 hover:bg-white/10 hover:text-white/80"
              }`}
            >
              <Icon className="h-[22px] w-[22px]" strokeWidth={1.55} />
              <span className="max-w-full truncate text-[10px] font-medium leading-none">
                {section.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

function ConsolePanel({ section, pathname }: { section: ConsoleSection; pathname: string }) {
  return (
    <aside className="flex h-full w-[232px] shrink-0 flex-col border-r border-[#E4E5E9] bg-[#F7F8F9]">
      <div className="flex min-h-[52px] items-center justify-between border-b border-[#E4E5E9] px-4">
        <span className="text-sm font-bold tracking-tight text-[#1E1E1E]">{section.label}</span>
        {section.hasCreate && (
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="admin-chrome-neutral h-7 w-7 rounded-md"
          >
            <Link
              to={section.createUrl ?? section.defaultUrl}
              title={section.createLabel ?? "Open create action"}
            >
              <Plus className="h-4 w-4" />
            </Link>
          </Button>
        )}
      </div>
      <nav className="min-h-0 flex-1 overflow-y-auto py-2.5">
        {section.sidebar.map((item) => {
          const active = pathname.startsWith(item.url);
          const Icon = item.icon;
          return (
            <Link
              key={`${item.label}-${item.url}`}
              to={item.url}
              className={`mx-2.5 mb-0.5 flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] transition ${
                active
                  ? "bg-[#E8E8E8] font-semibold text-[#1E1E1E]"
                  : "text-[#4B5563] hover:bg-[#F0F1F3] hover:text-[#1E1E1E]"
              }`}
            >
              <Icon
                className={`h-[15px] w-[15px] ${active ? "text-[#4B5563]" : "text-[#9CA3AF]"}`}
                strokeWidth={1.65}
              />
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
              {item.badge && (
                <Badge className="h-5 border-0 bg-primary/15 text-[10px] text-primary">
                  {item.badge}
                </Badge>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

function ConsoleTopbar() {
  return (
    <header className="z-30 flex h-[52px] shrink-0 items-center gap-2.5 border-b border-[#E9EAEC] bg-white px-4">
      <Popover>
        <PopoverTrigger asChild>
          <button className="flex items-center gap-2 rounded-lg px-1.5 py-1.5 text-left transition hover:bg-[#F7F8F9] data-[state=open]:bg-[#F0F1F3]">
            <span className="h-5 w-5 rounded-[5px] bg-black shadow-[inset_0_0_0_1px_rgba(255,255,255,0.14)]" />
            <span className="whitespace-nowrap text-[13px] font-semibold tracking-tight text-[#1E1E1E]">
              ONEVO Platform
            </span>
            <ChevronDown className="h-3 w-3 text-[#9CA3AF]" strokeWidth={2} />
          </button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          sideOffset={8}
          className="w-72 rounded-[10px] border-[#E8E9ED] bg-white p-1.5 shadow-[0_10px_40px_rgba(0,0,0,0.12),0_2px_10px_rgba(0,0,0,0.06)]"
        >
          <div className="px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
            Platform context
          </div>
          <ContextOption
            name="ONEVO Platform"
            sub="Platform root - all tenants"
            initials="O"
            active
          />
          <ContextOption
            name="Sandbox Environment"
            sub="Test and staging workspace"
            initials="SB"
          />
        </PopoverContent>
      </Popover>

      <div className="flex min-w-0 flex-1 justify-center px-5">
        <div className="relative w-full max-w-[720px]">
          <Search
            className="absolute left-4 top-1/2 h-[15px] w-[15px] -translate-y-1/2 text-[#9CA3AF]"
            strokeWidth={1.65}
          />
          <Input
            placeholder="Search"
            className="h-9 rounded-full border-[#E4E5E9] bg-[#F0F1F3] pl-10 pr-16 text-[13px] shadow-none focus-visible:ring-2 focus-visible:ring-black/10"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-[#E8E9EC] px-2 py-0.5 text-[11px] font-medium tracking-wide text-[#9CA3AF]">
            Ctrl K
          </span>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-0.5">
        <TopbarIcon icon={Bell} label="Notifications" badge />
        <TopbarIcon icon={CircleHelp} label="Help" />
        <TopbarIcon icon={SettingsIcon} label="Settings" />
        <div className="mx-1.5 h-[18px] w-px bg-[#E4E5E9]" />
        <Badge
          className="admin-chrome-neutral gap-1.5 border-[#D7D9DE] bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#1E1E1E]"
          variant="outline"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-black" />
          Sandbox
        </Badge>
        <div className="mx-1.5 h-[18px] w-px bg-[#E4E5E9]" />
        <Button
          variant="outline"
          size="sm"
          className="admin-chrome-neutral h-8 rounded-lg border-[#D7D9DE] bg-white text-xs text-[#1E1E1E] hover:bg-[#F4F5F7] hover:text-[#1E1E1E]"
        >
          <GitBranch className="h-3.5 w-3.5" />
          v2.4.0
        </Button>
        <div
          className="ml-1 flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[#1E1E1E] text-xs font-semibold text-white"
          title="Admin: platform@onevo.com"
        >
          A
        </div>
      </div>
    </header>
  );
}

function ConsoleNotificationPrompt({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="flex min-h-12 shrink-0 items-center justify-between gap-4 border-b border-[#3A3A3A] bg-[#464646] px-5 text-sm text-white">
      <div className="min-w-0 truncate">
        ONEVO Console can send desktop notifications for billing alerts and tenant events.
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Button
          size="sm"
          className="admin-chrome-neutral h-7 rounded-md border-[#D7D9DE] bg-white px-4 text-xs text-[#1E1E1E] shadow-none hover:bg-[#F4F5F7] hover:text-[#1E1E1E]"
          onClick={onDismiss}
        >
          Enable
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="admin-chrome-neutral h-7 rounded-md border-[#D7D9DE] bg-white px-4 text-xs text-[#1E1E1E] shadow-none hover:bg-[#F4F5F7] hover:text-[#1E1E1E]"
          onClick={onDismiss}
        >
          Remind me later
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="admin-chrome-neutral h-7 w-7 rounded-md bg-white text-[#1E1E1E] hover:bg-[#F4F5F7] hover:text-[#1E1E1E]"
          onClick={onDismiss}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function ContextOption({
  name,
  sub,
  initials,
  active = false,
}: {
  name: string;
  sub: string;
  initials: string;
  active?: boolean;
}) {
  return (
    <div className="flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 transition hover:bg-[#F3F4F6]">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[linear-gradient(135deg,#5B4FE8,#8C86F2)] text-[10px] font-bold text-white">
        {initials}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate text-[13px] font-medium text-[#1E1E1E]">{name}</div>
        <div className="mt-px truncate text-[11.5px] text-[#9CA3AF]">{sub}</div>
      </div>
      {active && <Check className="h-3.5 w-3.5 text-[#4B5563]" strokeWidth={2.5} />}
    </div>
  );
}

function TopbarIcon({
  icon: Icon,
  label,
  badge = false,
}: {
  icon: LucideIcon;
  label: string;
  badge?: boolean;
}) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className="admin-chrome-neutral relative h-[34px] w-[34px] rounded-lg border border-[#D7D9DE] bg-white text-[#4B5563] shadow-none hover:bg-[#F4F5F7] hover:text-[#1E1E1E]"
      title={label}
    >
      <Icon className="h-[17px] w-[17px]" strokeWidth={1.65} />
      {badge && (
        <span className="absolute right-1.5 top-1.5 h-[7px] w-[7px] rounded-full border-2 border-white bg-[#EF4444]" />
      )}
    </Button>
  );
}
