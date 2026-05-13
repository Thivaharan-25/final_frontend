import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  Building2,
  CheckCircle2,
  ClipboardList,
  DollarSign,
  FileStack,
  ListChecks,
  Package,
  Pause,
  PlayCircle,
  Plus,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  AdminCard,
  AdminPageHeader,
  AdminPrimaryButton,
  AdminSecondaryButton,
  AdminStatusBadge,
} from "@/components/onevo/AdminPrimitives";
import { StatCard } from "@/components/onevo/StatCard";
import {
  customerTenants,
  platformOpsKpis,
  recentActivations,
  setupStatusLabels,
  setupStatusStyles,
} from "@/mock/platform";

export const Route = createFileRoute("/admin/dashboard")({
  component: PlatformDashboard,
});

function PlatformDashboard() {
  const inProgress = customerTenants
    .filter((t) => t.setupStatus === "in_setup" || t.setupStatus === "configuration_pending")
    .slice(0, 4);
  const ready = customerTenants.filter((t) => t.setupStatus === "ready_for_activation");

  return (
    <div className="space-y-5 p-6">
      <AdminPageHeader
        title="Platform operations"
        description="ONEVO implementation console - customer setup, configuration and activation."
        actions={
          <>
            <Link to="/admin/module-catalog">
              <AdminSecondaryButton size="sm">
                <Package className="mr-1.5 h-3.5 w-3.5" />
                Module catalog
              </AdminSecondaryButton>
            </Link>
            <Link to="/admin/templates">
              <AdminSecondaryButton size="sm">
                <FileStack className="mr-1.5 h-3.5 w-3.5" />
                Setup templates
              </AdminSecondaryButton>
            </Link>
            <Link to="/admin/health">
              <AdminSecondaryButton size="sm">
                <Activity className="mr-1.5 h-3.5 w-3.5" />
                Platform health
              </AdminSecondaryButton>
            </Link>
            <Link to="/admin/provision">
              <AdminPrimaryButton size="sm">
                <Plus className="mr-1.5 h-3.5 w-3.5" />
                New customer setup
              </AdminPrimaryButton>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        <StatCard label="Total customers" value={platformOpsKpis.totalCustomers} icon={Building2} />
        <StatCard
          label="In setup"
          value={platformOpsKpis.inSetup}
          icon={ClipboardList}
          accent="warning"
        />
        <StatCard
          label="Config pending"
          value={platformOpsKpis.configPending}
          icon={AlertTriangle}
          accent="warning"
        />
        <StatCard
          label="Ready to activate"
          value={platformOpsKpis.readyForActivation}
          icon={PlayCircle}
          accent="success"
        />
        <StatCard
          label="Active"
          value={platformOpsKpis.active}
          icon={CheckCircle2}
          accent="success"
        />
        <StatCard
          label="Suspended"
          value={platformOpsKpis.suspended}
          icon={Pause}
          accent="destructive"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard
          label="Pending implementation tasks"
          value={platformOpsKpis.pendingTasks}
          icon={ListChecks}
        />
        <StatCard
          label="Overdue setup tasks"
          value={platformOpsKpis.overdueTasks}
          icon={AlertTriangle}
          accent="destructive"
        />
        <StatCard
          label="Core package customers"
          value={platformOpsKpis.corePackageCustomers}
          icon={Package}
        />
        <StatCard
          label="Avg add-on adoption"
          value={platformOpsKpis.addOnAdoption.toString()}
          icon={TrendingUp}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <AdminCard className="p-4">
          <div className="mb-1 text-xs text-muted-foreground">Revenue placeholder</div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  Setup fees collected
                </div>
                <div className="text-2xl font-bold tabular-nums">
                  {platformOpsKpis.setupFeeRevenue}
                </div>
              </div>
              <DollarSign className="h-5 w-5 text-[#1E1E1E]" />
            </div>
            <div className="flex items-center justify-between border-t pt-3">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  Monthly platform revenue
                </div>
                <div className="text-2xl font-bold tabular-nums">
                  {platformOpsKpis.monthlyRevenue}
                </div>
              </div>
              <TrendingUp className="h-5 w-5 text-[#1E1E1E]" />
            </div>
            <div className="text-[11px] text-muted-foreground">
              Implementation-based SaaS, core, add-ons, and setup services
            </div>
          </div>
        </AdminCard>

        <AdminCard className="p-4">
          <div className="mb-3 text-sm font-medium">System health</div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between">
              <span>Uptime (30d)</span>
              <span className="font-mono text-[#1E1E1E]">99.97%</span>
            </div>
            <div className="flex justify-between">
              <span>API p95 latency</span>
              <span className="font-mono">142ms</span>
            </div>
            <div className="flex justify-between">
              <span>Error rate</span>
              <span className="font-mono">0.02%</span>
            </div>
            <div className="flex justify-between">
              <span>Active incidents</span>
              <AdminStatusBadge>None</AdminStatusBadge>
            </div>
            <div className="flex justify-between">
              <span>Failed background jobs</span>
              <AdminStatusBadge tone="warning">{platformOpsKpis.failedJobs}</AdminStatusBadge>
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <Link to="/admin/health" className="text-xs font-medium text-[#1E1E1E]">
              Open health
            </Link>
            <Link to="/admin/jobs" className="text-xs font-medium text-[#1E1E1E]">
              Open jobs
            </Link>
          </div>
        </AdminCard>

        <AdminCard className="p-4">
          <div className="mb-3 flex items-center justify-between text-sm font-medium">
            Ready for activation <AdminStatusBadge>{ready.length}</AdminStatusBadge>
          </div>
          <div className="space-y-2">
            {ready.length === 0 && (
              <div className="text-xs text-muted-foreground">No customers awaiting activation.</div>
            )}
            {ready.slice(0, 5).map((t) => (
              <Link
                key={t.id}
                to="/admin/tenants/$id"
                params={{ id: t.id }}
                className="flex items-center gap-2 rounded-md border p-2 hover:bg-muted/40"
              >
                <div className="grid h-7 w-7 place-items-center rounded-md bg-[#F0F1F3] text-[11px] font-bold text-[#1E1E1E]">
                  {t.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-medium">{t.name}</div>
                  <div className="text-[10px] text-muted-foreground">Go-live {t.goLive}</div>
                </div>
                <AdminSecondaryButton size="sm" className="h-7 text-[11px]">
                  Activate
                </AdminSecondaryButton>
              </Link>
            ))}
          </div>
        </AdminCard>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <AdminCard className="p-0">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="text-sm font-medium">Customers in setup</div>
            <Link to="/admin/tenants" className="text-xs font-medium text-[#1E1E1E]">
              All customers
            </Link>
          </div>
          <div className="divide-y">
            {inProgress.map((t) => (
              <Link
                key={t.id}
                to="/admin/tenants/$id"
                params={{ id: t.id }}
                className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40"
              >
                <div className="grid h-9 w-9 place-items-center rounded-md bg-[#F0F1F3] text-xs font-bold text-[#1E1E1E]">
                  {t.name.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{t.name}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {t.industry} / {t.country} / {t.size}
                  </div>
                </div>
                <AdminStatusBadge className={setupStatusStyles[t.setupStatus]}>
                  {setupStatusLabels[t.setupStatus]}
                </AdminStatusBadge>
                <AdminStatusBadge>{t.pendingTasks} tasks</AdminStatusBadge>
              </Link>
            ))}
          </div>
        </AdminCard>

        <AdminCard className="p-0">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <div className="text-sm font-medium">Recent tenant activations</div>
            <span className="text-[11px] text-muted-foreground">Last 30 days</span>
          </div>
          <div className="divide-y">
            {recentActivations.map((t) => (
              <Link
                key={t.id}
                to="/admin/tenants/$id"
                params={{ id: t.id }}
                className="flex items-center gap-3 px-4 py-3 hover:bg-muted/40"
              >
                <CheckCircle2 className="h-4 w-4 text-[#1E1E1E]" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{t.name}</div>
                  <div className="text-[11px] text-muted-foreground">
                    {t.corePackage} / {t.addOns.length} add-ons / activated {t.activatedAt}
                  </div>
                </div>
                <span className="text-xs tabular-nums text-muted-foreground">{t.monthly}</span>
              </Link>
            ))}
          </div>
        </AdminCard>
      </div>

      <AdminCard className="p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium">
          <Users className="h-4 w-4" />
          Quick actions
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/admin/provision">
            <AdminPrimaryButton size="sm">
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              New customer setup
            </AdminPrimaryButton>
          </Link>
          <Link to="/admin/tenants" search={{ q: "", status: "in_setup" } as never}>
            <AdminSecondaryButton size="sm">
              <ClipboardList className="mr-1.5 h-3.5 w-3.5" />
              Continue setup
            </AdminSecondaryButton>
          </Link>
          <Link to="/admin/module-catalog">
            <AdminSecondaryButton size="sm">
              <Package className="mr-1.5 h-3.5 w-3.5" />
              View module catalog
            </AdminSecondaryButton>
          </Link>
          <Link to="/admin/templates">
            <AdminSecondaryButton size="sm">
              <FileStack className="mr-1.5 h-3.5 w-3.5" />
              View setup templates
            </AdminSecondaryButton>
          </Link>
          <Link to="/admin/health">
            <AdminSecondaryButton size="sm">
              <Activity className="mr-1.5 h-3.5 w-3.5" />
              Platform health
            </AdminSecondaryButton>
          </Link>
        </div>
      </AdminCard>
    </div>
  );
}
