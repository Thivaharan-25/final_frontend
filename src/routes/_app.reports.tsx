import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StatCard } from "@/components/onevo/StatCard";
import { BarChart3, Users, Activity, ClipboardList, Eye, Receipt, Sparkles, Download, Star, Search, FileSpreadsheet, FileText } from "lucide-react";

export const Route = createFileRoute("/_app/reports")({ component: ReportsPage });

const categories = [
  { id: "hr", name: "HR", icon: Users, count: 12, color: "text-primary" },
  { id: "attendance", name: "Attendance", icon: Activity, count: 8, color: "text-secondary" },
  { id: "leave", name: "Leave", icon: ClipboardList, count: 6, color: "text-accent" },
  { id: "work", name: "Work productivity", icon: BarChart3, count: 14, color: "text-primary" },
  { id: "monitoring", name: "Monitoring", icon: Eye, count: 9, color: "text-warning" },
  { id: "billing", name: "Subscription & usage", icon: Receipt, count: 5, color: "text-secondary" },
];

const reports: Record<string, { name: string; desc: string; type: string; updated: string }[]> = {
  hr: [
    { name: "Headcount snapshot", desc: "Active, joiners, leavers by department", type: "Pivot", updated: "Today" },
    { name: "Diversity & inclusion", desc: "Aggregated and anonymized D&I metrics", type: "Dashboard", updated: "Yesterday" },
    { name: "Turnover & attrition", desc: "Voluntary vs involuntary, rolling 12 mo", type: "Trend", updated: "1 week ago" },
    { name: "Tenure distribution", desc: "By department and seniority", type: "Histogram", updated: "3 days ago" },
  ],
  attendance: [
    { name: "Daily attendance", desc: "Present, late, absent by team", type: "Table", updated: "Today" },
    { name: "Late arrivals trend", desc: "Threshold > 15 min, last 30 days", type: "Trend", updated: "Today" },
    { name: "Overtime hours", desc: "Approved + unapproved overtime", type: "Pivot", updated: "Yesterday" },
  ],
  leave: [
    { name: "Leave balance", desc: "Accrued, used, pending across types", type: "Table", updated: "Today" },
    { name: "Pending approvals aging", desc: "How long leaves wait by approver", type: "Trend", updated: "Today" },
  ],
  work: [
    { name: "Sprint velocity", desc: "Story points completed per sprint", type: "Trend", updated: "Today" },
    { name: "Tasks completed", desc: "By assignee, project, workspace", type: "Pivot", updated: "Today" },
    { name: "Cycle time", desc: "Time from In Progress → Done", type: "Histogram", updated: "Yesterday" },
    { name: "OKR progress", desc: "Key result completion %", type: "Dashboard", updated: "Today" },
  ],
  monitoring: [
    { name: "Productive hours", desc: "Active vs idle vs break, by team", type: "Trend", updated: "Today" },
    { name: "Top apps & sites", desc: "Aggregated, privacy-respecting", type: "Pivot", updated: "Today" },
    { name: "Policy violations", desc: "Allowlist breaches, after-hours", type: "Table", updated: "1 hour ago" },
  ],
  billing: [
    { name: "Seat utilization", desc: "Licensed vs active vs invited", type: "Dashboard", updated: "Today" },
    { name: "AI token consumption", desc: "By module, by user", type: "Trend", updated: "Today" },
    { name: "Storage growth", desc: "Forecast vs plan limit", type: "Trend", updated: "Today" },
  ],
};

const saved = [
  { name: "Weekly leadership digest", schedule: "Mon 09:00", recipients: 5 },
  { name: "Engineering velocity", schedule: "Fri 17:00", recipients: 12 },
  { name: "HR monthly KPI pack", schedule: "1st of month", recipients: 4 },
];

const exportsHistory = [
  { name: "Headcount snapshot — Q2", who: "Aisha Khan", when: "2 hours ago", format: "XLSX" },
  { name: "Sprint velocity — May", who: "Olivia Smith", when: "Yesterday", format: "PDF" },
  { name: "Leave balance — full org", who: "HR Bot (scheduled)", when: "3 days ago", format: "CSV" },
];

function ReportsPage() {
  const [cat, setCat] = useState("hr");
  return (
    <div>
      <PageHeader
        title="Reports & analytics"
        description="Pre-built reports and saved views across HR, work, monitoring, and billing."
        actions={
          <>
            <Button size="sm" variant="outline" className="gap-1.5"><Sparkles className="h-4 w-4 text-primary" /> AI summarize</Button>
            <Button size="sm" className="gap-1.5"><FileSpreadsheet className="h-4 w-4" /> Build report</Button>
          </>
        }
      />
      <div className="space-y-5 p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="Total reports" value={54} icon={BarChart3} delta="6 new this month" deltaType="up" />
          <StatCard label="Scheduled" value={saved.length} icon={ClipboardList} delta="3 active" deltaType="neutral" />
          <StatCard label="Exports (30d)" value="412" icon={Download} delta="+18%" deltaType="up" />
          <StatCard label="AI summaries used" value="124" icon={Sparkles} delta="62k tokens" deltaType="neutral" />
        </div>

        <Tabs defaultValue="catalog">
          <TabsList>
            <TabsTrigger value="catalog">Catalog</TabsTrigger>
            <TabsTrigger value="saved">Saved & scheduled</TabsTrigger>
            <TabsTrigger value="exports">Export center</TabsTrigger>
          </TabsList>

          <TabsContent value="catalog" className="mt-4">
            <div className="grid gap-4 md:grid-cols-[260px_1fr]">
              <Card className="p-2">
                <div className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Categories</div>
                {categories.map(c => (
                  <button key={c.id} onClick={() => setCat(c.id)} className={`flex w-full items-center justify-between rounded-md px-2 py-2 text-sm transition ${cat === c.id ? "bg-primary/10 text-primary" : "hover:bg-muted/40"}`}>
                    <span className="flex items-center gap-2"><c.icon className={`h-4 w-4 ${c.color}`} />{c.name}</span>
                    <span className="text-xs text-muted-foreground">{c.count}</span>
                  </button>
                ))}
              </Card>

              <Card className="overflow-hidden">
                <div className="flex items-center justify-between border-b bg-surface px-4 py-3">
                  <div className="text-sm font-semibold">{categories.find(c => c.id === cat)?.name} reports</div>
                  <div className="relative"><Search className="absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" /><Input className="h-8 w-56 pl-7 text-xs" placeholder="Search…" /></div>
                </div>
                <div className="divide-y">
                  {(reports[cat] ?? []).map(r => (
                    <div key={r.name} className="flex items-center justify-between gap-4 px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary"><BarChart3 className="h-4 w-4" /></div>
                        <div><div className="text-sm font-medium">{r.name}</div><div className="text-xs text-muted-foreground">{r.desc}</div></div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-[10px]">{r.type}</Badge>
                        <span className="text-xs text-muted-foreground">{r.updated}</span>
                        <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Star className="h-4 w-4" /></Button>
                        <Button size="sm" variant="outline" className="h-7 text-xs">Open</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="saved" className="mt-4">
            <Card className="overflow-hidden">
              <div className="border-b bg-surface px-4 py-3 text-sm font-semibold">Scheduled reports</div>
              <div className="divide-y">
                {saved.map(s => (
                  <div key={s.name} className="flex items-center justify-between px-4 py-3">
                    <div><div className="text-sm font-medium">{s.name}</div><div className="text-xs text-muted-foreground">Runs {s.schedule} · {s.recipients} recipients</div></div>
                    <div className="flex gap-2"><Button size="sm" variant="outline">Edit</Button><Button size="sm" variant="ghost">Run now</Button></div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="exports" className="mt-4">
            <Card className="overflow-hidden">
              <div className="flex items-center justify-between border-b bg-surface px-4 py-3"><div className="text-sm font-semibold">Recent exports</div><Button size="sm" variant="outline" className="gap-1.5"><Download className="h-3.5 w-3.5" /> New export</Button></div>
              <div className="divide-y">
                {exportsHistory.map(e => (
                  <div key={e.name} className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3"><FileText className="h-4 w-4 text-muted-foreground" /><div><div className="text-sm font-medium">{e.name}</div><div className="text-xs text-muted-foreground">{e.who} · {e.when}</div></div></div>
                    <div className="flex items-center gap-2"><Badge variant="outline" className="text-[10px]">{e.format}</Badge><Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Download className="h-4 w-4" /></Button></div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
