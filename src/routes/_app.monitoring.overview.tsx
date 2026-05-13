import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { StatCard } from "@/components/onevo/StatCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { monitoringKpis, productivityByDept, productivityTrend, monitoringAlerts } from "@/mock/phase2";
import { SeverityBadge } from "@/components/onevo/SeverityBadge";
import { Activity, Cpu, Clock, ShieldAlert, TrendingUp, Eye } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, AreaChart, Area } from "recharts";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/monitoring/overview")({
  component: () => (
    <div>
      <PageHeader
        title="Monitoring overview"
        description="Real-time productivity, activity and policy enforcement across all monitored devices."
        actions={<><Badge variant="outline" className="bg-accent/15 text-accent-foreground border-accent/30">Trial · 9 days left</Badge><Button size="sm" variant="outline">Export report</Button><Button size="sm">Configure policy</Button></>}
      />
      <div className="space-y-5 p-6">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Productivity score" value={`${monitoringKpis.productivityScore}`} delta={monitoringKpis.productivityDelta} icon={TrendingUp} />
          <StatCard label="Avg focus hours" value={`${monitoringKpis.focusHoursAvg}h`} delta={4.1} icon={Clock} />
          <StatCard label="Agents online" value={`${monitoringKpis.agentsOnline}/${monitoringKpis.agentsTotal}`} icon={Cpu} />
          <StatCard label="Open alerts" value={`${monitoringKpis.alertsOpen}`} delta={-12} icon={ShieldAlert} accent="warning" />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div><div className="text-sm font-medium">Productive vs idle time</div><div className="text-xs text-muted-foreground">Last 14 days · all departments</div></div>
              <Badge variant="outline" className="text-[10px]">14d</Badge>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={productivityTrend}>
                <defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.5}/><stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="var(--color-muted-foreground)" />
                <YAxis tick={{ fontSize: 11 }} stroke="var(--color-muted-foreground)" />
                <Tooltip contentStyle={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="productive" stroke="var(--color-primary)" fill="url(#g1)" strokeWidth={2} />
                <Area type="monotone" dataKey="idle" stroke="var(--color-warning)" fill="transparent" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          <Card className="p-4">
            <div className="mb-3"><div className="text-sm font-medium">Alerts feed</div><div className="text-xs text-muted-foreground">Last 24 hours</div></div>
            <div className="space-y-2">
              {monitoringAlerts.slice(0,5).map(a => (
                <div key={a.id} className="flex items-start gap-2 rounded-md border p-2.5">
                  <ShieldAlert className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2"><div className="truncate text-sm font-medium">{a.title}</div><SeverityBadge severity={a.severity} /></div>
                    <div className="text-xs text-muted-foreground">{a.detail}</div>
                  </div>
                </div>
              ))}
              <Link to="/monitoring/alerts" className="block py-1 text-center text-xs font-medium text-primary hover:underline">See all alerts →</Link>
            </div>
          </Card>
        </div>

        <Card className="p-4">
          <div className="mb-3 flex items-center justify-between">
            <div><div className="text-sm font-medium">Productivity by department</div><div className="text-xs text-muted-foreground">% of work time</div></div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-primary" />Productive</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-secondary" />Neutral</span>
              <span className="flex items-center gap-1"><span className="h-2 w-2 rounded bg-warning" />Distracting</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={productivityByDept} layout="vertical" stackOffset="expand">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" horizontal={false} />
              <XAxis type="number" hide />
              <YAxis dataKey="dept" type="category" tick={{ fontSize: 11 }} stroke="var(--color-muted-foreground)" width={100} />
              <Tooltip contentStyle={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="productive" stackId="a" fill="var(--color-primary)" radius={[4,0,0,4]} />
              <Bar dataKey="neutral" stackId="a" fill="var(--color-secondary)" />
              <Bar dataKey="distracting" stackId="a" fill="var(--color-warning)" radius={[0,4,4,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-4">
          <div className="flex items-start gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary"><Eye className="h-4 w-4" /></div>
            <div className="flex-1">
              <div className="text-sm font-medium">Privacy-first monitoring</div>
              <div className="mt-0.5 text-xs text-muted-foreground">All employees can view their own data, screenshots are blurred, and tracking pauses outside configured work hours.</div>
            </div>
            <Link to="/monitoring/privacy" className="text-xs font-medium text-primary hover:underline">Privacy center →</Link>
          </div>
        </Card>
      </div>
    </div>
  ),
});
