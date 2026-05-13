import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { activityFeed, activityHeatmap } from "@/mock/phase2";
import { employees } from "@/mock/data";
import { UserAvatar } from "@/components/onevo/Avatar";
import { AppWindow, Globe, Pause, LogIn, Camera, ShieldAlert, Search } from "lucide-react";
import { useState } from "react";
import { format } from "date-fns";

const typeIcon = { app: AppWindow, url: Globe, idle: Pause, login: LogIn, screenshot: Camera, policy: ShieldAlert };
const catColor = {
  productive: "bg-primary/15 text-primary border-primary/30",
  neutral: "bg-secondary text-secondary-foreground border-transparent",
  distracting: "bg-warning/15 text-warning border-warning/30",
  system: "bg-muted text-muted-foreground border-transparent",
};

function ActivityPage() {
  const [filter, setFilter] = useState("all");
  const [q, setQ] = useState("");
  const empMap = Object.fromEntries(employees.map(e => [e.id, e]));
  const filtered = activityFeed.filter(e =>
    (filter === "all" || e.category === filter) &&
    (!q || empMap[e.employeeId]?.name.toLowerCase().includes(q.toLowerCase()) || e.detail.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div>
      <PageHeader title="Activity timeline" description="Per-employee minute-level activity feed across apps, URLs, idle, and policy events." />
      <div className="space-y-4 p-6">
        <div className="grid gap-3 md:grid-cols-[1fr_auto_auto]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search employee or activity…" className="pl-9" />
          </div>
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              <SelectItem value="productive">Productive</SelectItem>
              <SelectItem value="neutral">Neutral</SelectItem>
              <SelectItem value="distracting">Distracting</SelectItem>
              <SelectItem value="system">System</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="today">
            <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Card className="p-4">
          <div className="mb-3 text-sm font-medium">Active hours heatmap · last 7 days</div>
          <div className="overflow-x-auto">
            <div className="inline-grid gap-1" style={{ gridTemplateColumns: "60px repeat(24, 18px)" }}>
              <div></div>
              {Array.from({length:24}).map((_,h)=><div key={h} className="text-center text-[10px] text-muted-foreground">{h}</div>)}
              {activityHeatmap.map(row => (
                <>
                  <div className="text-xs text-muted-foreground self-center">{row.day}</div>
                  {row.hours.map((v,h) => (
                    <div key={h} className="h-4 w-4 rounded-sm" style={{ background: `color-mix(in oklab, var(--color-primary) ${v}%, var(--color-muted))` }} title={`${row.day} ${h}:00 — ${v}% active`} />
                  ))}
                </>
              ))}
            </div>
          </div>
        </Card>

        <Card className="p-0">
          <div className="border-b px-4 py-3 text-sm font-medium">Live activity · {filtered.length} events</div>
          <div className="divide-y">
            {filtered.slice(0, 30).map(e => {
              const Icon = typeIcon[e.type];
              const emp = empMap[e.employeeId];
              return (
                <div key={e.id} className="flex items-center gap-3 px-4 py-3">
                  <div className="grid h-8 w-8 place-items-center rounded-md bg-muted text-muted-foreground"><Icon className="h-4 w-4" /></div>
                  <UserAvatar name={emp?.name ?? ""} color={emp?.avatarColor ?? "#888"} size={28} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{emp?.name}</span>
                      <Badge variant="outline" className={`text-[10px] ${catColor[e.category]}`}>{e.category}</Badge>
                    </div>
                    <div className="truncate text-xs text-muted-foreground">{e.detail}{e.durationMin && ` · ${e.durationMin}m`}</div>
                  </div>
                  <div className="text-right text-xs text-muted-foreground">{format(new Date(e.at), "HH:mm")}</div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/_app/monitoring/activity")({ component: ActivityPage });
