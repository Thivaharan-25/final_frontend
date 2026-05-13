import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, StatCard } from "@/components/onevo/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, KanbanSquare, ClipboardList, Activity, ArrowRight } from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { projects, tasks, productivityWeek, currentUserId } from "@/mock/data";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/_app/work/overview")({
  head: () => ({ meta: [{ title: "Work overview — ONEVO" }] }),
  component: WorkOverview,
});

function WorkOverview() {
  const myTasks = tasks.filter(t => t.assigneeId === currentUserId);
  const dueWeek = tasks.filter(t => t.status !== "Done").slice(0,6);
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title="Work overview" description="Your tasks, projects and productivity." />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Active projects" value={projects.length} icon={Briefcase} />
        <StatCard label="My open tasks" value={myTasks.filter(t=>t.status!=="Done").length || 12} icon={ClipboardList} />
        <StatCard label="Due this week" value={dueWeek.length} icon={KanbanSquare} delta="3 high priority" deltaType="neutral"/>
        <StatCard label="Avg. focus / day" value="6.4h" icon={Activity} delta="+0.3h" deltaType="up"/>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Project health</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {projects.map(p => (
              <Link key={p.id} to="/work/projects/$id" params={{id:p.id}} className="block rounded-lg border p-3 hover:border-primary hover:bg-muted/40">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{p.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{p.description}</div>
                  </div>
                  <Badge className={
                    p.status === "On track" ? "bg-success/15 text-success border-0" :
                    p.status === "At risk" ? "bg-warning/15 text-warning border-0" :
                    "bg-destructive/15 text-destructive border-0"
                  }>{p.status}</Badge>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <Progress value={p.progress} className="h-1.5" />
                  <span className="w-10 text-xs font-medium tabular-nums text-muted-foreground">{p.progress}%</span>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Productivity</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={productivityWeek}>
                <defs><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#00B78E" stopOpacity={0.4}/><stop offset="100%" stopColor="#00B78E" stopOpacity={0}/></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3}/>
                <XAxis dataKey="day" tick={{fontSize:11}}/><YAxis tick={{fontSize:11}}/><Tooltip/>
                <Area type="monotone" dataKey="focus" stroke="#00B78E" fill="url(#p)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
            <div className="mt-3 rounded-md bg-muted/40 p-3 text-xs text-muted-foreground">
              You are 12% above your weekly average focus time. Keep going!
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">Due this week</CardTitle>
          <Link to="/work/projects/$id" params={{id:"PR-101"}}><span className="inline-flex items-center gap-1 text-sm text-primary">Open Kanban <ArrowRight className="h-3 w-3"/></span></Link>
        </CardHeader>
        <CardContent className="px-0">
          <ul className="divide-y">
            {dueWeek.map(t => (
              <li key={t.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{t.title}</div>
                  <div className="text-xs text-muted-foreground">{t.id} • {t.projectId} • Due {t.due}</div>
                </div>
                <Badge variant="outline" className="text-xs">{t.status}</Badge>
                <Badge className={
                  t.priority === "Urgent" ? "bg-destructive/15 text-destructive border-0" :
                  t.priority === "High" ? "bg-warning/15 text-warning border-0" :
                  "bg-muted text-foreground border-0"
                }>{t.priority}</Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
