import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, StatCard } from "@/components/onevo/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Users, Clock, AlertTriangle } from "lucide-react";
import {
  Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { attendanceWeek, employees } from "@/mock/data";

export const Route = createFileRoute("/_app/hr/attendance")({
  head: () => ({ meta: [{ title: "Attendance — ONEVO" }] }),
  component: AttendancePage,
});

function AttendancePage() {
  // 6 weeks heat map
  const weeks = 6;
  const days = ["S","M","T","W","T","F","S"];
  const heat = Array.from({ length: weeks }, () => Array.from({ length: 7 }, () => Math.random()));

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title="Attendance" description="Today's attendance, weekly trend and exceptions." />

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Present today" value="38 / 42" icon={Users} delta="90.5%" deltaType="up" />
        <StatCard label="Average hours" value="8h 12m" icon={Clock} delta="+0:08" deltaType="up" />
        <StatCard label="Late arrivals" value={3} icon={AlertTriangle} delta="-2 vs last wk" deltaType="up" />
        <StatCard label="Remote today" value={14} icon={Activity} hint="33% of present" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">This week</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={attendanceWeek}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3}/>
                <XAxis dataKey="day"/><YAxis/>
                <Tooltip />
                <Bar dataKey="present" stackId="a" fill="#00B78E" radius={[0,0,0,0]} />
                <Bar dataKey="absent" stackId="a" fill="#F1F5F9" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Exceptions today</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {employees.slice(0,4).map((e,i) => (
              <div key={e.id} className="flex items-center justify-between rounded-md border p-2.5">
                <div>
                  <div className="text-sm font-medium">{e.name}</div>
                  <div className="text-xs text-muted-foreground">{e.department}</div>
                </div>
                <Badge className={i % 2 === 0 ? "bg-warning/15 text-warning border-0" : "bg-destructive/15 text-destructive border-0"}>
                  {i % 2 === 0 ? "Late 28m" : "Absent"}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader><CardTitle className="text-base">Last 6 weeks heatmap</CardTitle></CardHeader>
        <CardContent>
          <div className="overflow-auto">
            <div className="inline-grid grid-flow-col grid-rows-7 gap-1.5">
              {heat.flatMap((week, w) => week.map((v, d) => (
                <div key={`${w}-${d}`}
                  className="h-5 w-5 rounded-sm"
                  title={`Week ${w+1}, ${days[d]} — ${(v*100).toFixed(0)}%`}
                  style={{ background: `oklch(0.69 0.14 167 / ${0.15 + v * 0.7})` }}
                />
              )))}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
              <span>Less</span>
              {[0.15,0.35,0.55,0.75,0.95].map(o => <span key={o} className="h-3 w-3 rounded-sm" style={{background:`oklch(0.69 0.14 167 / ${o})`}}/>)}
              <span>More</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
