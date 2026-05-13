import { createFileRoute } from "@tanstack/react-router";
import { StatCard } from "@/components/onevo/StatCard";
import { AdminCard, AdminPageHeader, AdminStatusBadge } from "@/components/onevo/AdminPrimitives";
import { Activity, Server, Zap, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/admin/health")({
  component: () => (
    <div className="p-6 space-y-5">
      <AdminPageHeader
        title="System health"
        description="Platform-wide infrastructure & service health."
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard label="Uptime (30d)" value="99.97%" accent="success" icon={Activity} />
        <StatCard label="API p95" value="142ms" icon={Zap} />
        <StatCard label="Active regions" value="4" icon={Server} />
        <StatCard label="Open incidents" value="0" accent="success" icon={AlertTriangle} />
      </div>

      <AdminCard className="p-0">
        <div className="border-b px-4 py-3 text-sm font-medium">Services</div>
        <div className="divide-y">
          {[
            ["API gateway", "operational", 99.99],
            ["Auth service", "operational", 100],
            ["Database (US)", "operational", 99.98],
            ["Database (EU)", "operational", 99.97],
            ["AI gateway", "degraded", 98.4],
            ["Monitoring ingest", "operational", 99.95],
            ["Webhooks dispatcher", "operational", 99.92],
            ["Object storage", "operational", 100],
          ].map(([n, s, u]) => (
            <div key={n as string} className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <span
                  className={`h-2 w-2 rounded-full ${s === "operational" ? "bg-[#1E1E1E]" : s === "degraded" ? "bg-warning" : "bg-destructive"}`}
                />
                <div className="text-sm font-medium">{n}</div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs tabular-nums text-muted-foreground">{u}%</span>
                <AdminStatusBadge
                  tone={s === "degraded" ? "warning" : "neutral"}
                  className="capitalize"
                >
                  {s as string}
                </AdminStatusBadge>
              </div>
            </div>
          ))}
        </div>
      </AdminCard>

      <AdminCard className="p-0">
        <div className="border-b px-4 py-3 text-sm font-medium">Recent incidents</div>
        <div className="divide-y">
          {[
            ["AI gateway elevated latency", "Investigating", "30m ago", "minor"],
            ["EU DB replica lag", "Resolved", "Yesterday", "minor"],
            ["Monitoring ingest backlog", "Resolved", "3 days ago", "major"],
          ].map(([t, s, a, sev]) => (
            <div key={t as string} className="flex items-center justify-between px-4 py-3">
              <div>
                <div className="text-sm font-medium">{t}</div>
                <div className="text-xs text-muted-foreground">{a}</div>
              </div>
              <div className="flex items-center gap-2">
                <AdminStatusBadge>{sev as string}</AdminStatusBadge>
                <AdminStatusBadge>{s as string}</AdminStatusBadge>
              </div>
            </div>
          ))}
        </div>
      </AdminCard>
    </div>
  ),
});
