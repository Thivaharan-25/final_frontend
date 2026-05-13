import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { StatCard } from "@/components/onevo/StatCard";
import { UserAvatar } from "@/components/onevo/Avatar";
import { Clock, CheckCircle2, AlertTriangle, Plus } from "lucide-react";

export const Route = createFileRoute("/_app/work/timesheets")({ component: TimesheetsPage });

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const me = { name: "Olivia Smith", color: "#00B78E" };

interface Row { project: string; task: string; hours: number[]; }
const myRows: Row[] = [
  { project: "Mobile launch", task: "Sprint planning", hours: [2, 1, 0, 1, 2] },
  { project: "Mobile launch", task: "ENG-403 push token", hours: [4, 5, 6, 4, 3] },
  { project: "Internal", task: "1:1s & reviews", hours: [1, 1, 1, 2, 1] },
  { project: "Compliance", task: "SOC 2 evidence", hours: [0, 1, 1, 1, 0] },
];

const approvalQueue = [
  { who: "Wei Chen", color: "#0EA5E9", week: "May 4 – May 8", hours: 41.5, state: "Pending" },
  { who: "Noah Kim", color: "#F5A623", week: "May 4 – May 8", hours: 38.0, state: "Pending" },
  { who: "Mei Lin", color: "#7C3AED", week: "May 4 – May 8", hours: 44.0, state: "Pending — over 40h" },
];

const discrepancies = [
  { who: "Aarav Sharma", logged: 32, attended: 41, delta: "-9h" },
  { who: "Mei Lin", logged: 44, attended: 38, delta: "+6h" },
];

function TimesheetsPage() {
  const totals = days.map((_, di) => myRows.reduce((s, r) => s + r.hours[di], 0));
  const grand = totals.reduce((a, b) => a + b, 0);
  return (
    <div>
      <PageHeader title="Timesheets" description="Log hours per task and project. Approve at the end of the week." actions={<Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> Log time</Button>} />
      <div className="space-y-5 p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="Hours this week" value={`${grand.toFixed(1)}h`} icon={Clock} delta="of 40h target" deltaType="neutral" />
          <StatCard label="Awaiting approval" value={approvalQueue.length} icon={Clock} delta="3 timesheets" deltaType="neutral" />
          <StatCard label="Approved (last 30d)" value="124" icon={CheckCircle2} delta="98%" deltaType="up" />
          <StatCard label="Discrepancies" value={discrepancies.length} icon={AlertTriangle} delta="vs attendance" deltaType="down" accent="destructive" />
        </div>

        <Tabs defaultValue="mine">
          <TabsList><TabsTrigger value="mine">My timesheet</TabsTrigger><TabsTrigger value="approvals">Approvals</TabsTrigger><TabsTrigger value="discrepancies">Discrepancies</TabsTrigger></TabsList>

          <TabsContent value="mine" className="mt-4">
            <Card className="overflow-hidden">
              <div className="border-b bg-surface px-4 py-3 text-sm font-semibold">Week of May 12 – May 16</div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-surface text-xs">
                    <tr><th className="px-3 py-2 text-left">Project</th><th className="px-3 py-2 text-left">Task</th>{days.map(d => <th key={d} className="px-3 py-2 text-center font-medium text-muted-foreground">{d}</th>)}<th className="px-3 py-2 text-center">Total</th></tr>
                  </thead>
                  <tbody>
                    {myRows.map((r, i) => {
                      const tot = r.hours.reduce((a, b) => a + b, 0);
                      return (
                        <tr key={i} className="border-t">
                          <td className="px-3 py-2 font-medium">{r.project}</td>
                          <td className="px-3 py-2 text-muted-foreground">{r.task}</td>
                          {r.hours.map((h, di) => <td key={di} className="px-3 py-2 text-center tabular-nums">{h || "—"}</td>)}
                          <td className="px-3 py-2 text-center font-semibold tabular-nums">{tot.toFixed(1)}</td>
                        </tr>
                      );
                    })}
                    <tr className="border-t bg-muted/30">
                      <td colSpan={2} className="px-3 py-2 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">Daily total</td>
                      {totals.map((t, di) => <td key={di} className="px-3 py-2 text-center font-semibold tabular-nums">{t.toFixed(1)}</td>)}
                      <td className="px-3 py-2 text-center font-bold text-primary tabular-nums">{grand.toFixed(1)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex items-center justify-between border-t bg-surface px-4 py-3"><div className="flex items-center gap-2 text-xs"><UserAvatar name={me.name} color={me.color} size={20} /><span>{me.name}</span></div><div className="flex gap-2"><Button size="sm" variant="outline">Save draft</Button><Button size="sm">Submit for approval</Button></div></div>
            </Card>
          </TabsContent>

          <TabsContent value="approvals" className="mt-4">
            <Card className="overflow-hidden">
              <div className="divide-y">
                {approvalQueue.map(a => (
                  <div key={a.who} className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3"><UserAvatar name={a.who} color={a.color} size={32} /><div><div className="text-sm font-medium">{a.who}</div><div className="text-xs text-muted-foreground">{a.week} · {a.hours}h</div></div></div>
                    <div className="flex gap-2"><Badge variant="outline" className="text-[10px]">{a.state}</Badge><Button size="sm" variant="outline">Reject</Button><Button size="sm">Approve</Button></div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="discrepancies" className="mt-4">
            <Card className="p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><AlertTriangle className="h-4 w-4 text-warning" /> Time vs attendance discrepancies</div>
              <div className="space-y-2">
                {discrepancies.map(d => (
                  <div key={d.who} className="grid grid-cols-4 items-center gap-3 rounded-md border bg-surface p-2.5 text-sm">
                    <div className="font-medium">{d.who}</div>
                    <div className="text-xs text-muted-foreground">Logged: <b>{d.logged}h</b></div>
                    <div className="text-xs text-muted-foreground">Attendance: <b>{d.attended}h</b></div>
                    <div className="text-right"><Badge variant={d.delta.startsWith("-") ? "destructive" : "outline"} className="text-[10px]">{d.delta}</Badge></div>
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
