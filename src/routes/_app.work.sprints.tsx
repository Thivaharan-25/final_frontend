import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/onevo/StatCard";
import { UserAvatar } from "@/components/onevo/Avatar";
import { Zap, Target, TrendingUp, Plus, GitBranch } from "lucide-react";

export const Route = createFileRoute("/_app/work/sprints")({ component: SprintsPage });

const sprints = [
  { id: "S-24", name: "Sprint 24 — Mobile launch", state: "Active", points: 47, completed: 31, days: 7, daysLeft: 5 },
  { id: "S-23", name: "Sprint 23 — Polish & QA", state: "Closed", points: 52, completed: 49, days: 14, daysLeft: 0 },
  { id: "S-22", name: "Sprint 22 — Foundations", state: "Closed", points: 38, completed: 38, days: 14, daysLeft: 0 },
];

const backlog = [
  { id: "ENG-412", title: "OAuth scope validation", points: 5, type: "Story" },
  { id: "ENG-413", title: "Push notification deep links", points: 8, type: "Story" },
  { id: "ENG-414", title: "Crash reporter for iOS", points: 3, type: "Bug" },
  { id: "ENG-415", title: "Onboarding screens v2", points: 13, type: "Epic" },
];

const board: Record<string, { id: string; title: string; assignee: string; points: number; color: string }[]> = {
  "To do": [
    { id: "ENG-401", title: "Setup TestFlight build", assignee: "Aarav S.", points: 3, color: "#00B78E" },
    { id: "ENG-402", title: "Localize error strings", assignee: "Mei L.", points: 5, color: "#7C3AED" },
  ],
  "In progress": [
    { id: "ENG-403", title: "Fix push token refresh", assignee: "Wei C.", points: 8, color: "#0EA5E9" },
    { id: "ENG-404", title: "Refactor auth provider", assignee: "Noah K.", points: 5, color: "#F5A623" },
  ],
  "Review": [
    { id: "ENG-405", title: "App Store screenshots", assignee: "Sara L.", points: 2, color: "#EC4899" },
  ],
  "Done": [
    { id: "ENG-406", title: "Sentry integration", assignee: "Wei C.", points: 5, color: "#0EA5E9" },
    { id: "ENG-407", title: "Onboarding flow QA", assignee: "Sara L.", points: 8, color: "#EC4899" },
    { id: "ENG-408", title: "Release notes draft", assignee: "Liam J.", points: 1, color: "#F5A623" },
  ],
};

const burndown = [47, 45, 42, 38, 33, 29, 24, 16];
const ideal = [47, 41, 35, 29, 24, 18, 12, 6];
const velocity = [38, 41, 49, 47];

function SprintsPage() {
  const [active, setActive] = useState(sprints[0]);
  return (
    <div>
      <PageHeader title="Sprints" description="Plan, track, and review iterations across teams." actions={<Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> New sprint</Button>} />
      <div className="space-y-5 p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="Active sprint" value={active.name.split("—")[0]} icon={Zap} delta={`${active.daysLeft} days left`} deltaType="neutral" />
          <StatCard label="Committed points" value={active.points} icon={Target} delta={`${active.completed} done`} deltaType="up" />
          <StatCard label="Velocity (avg 3)" value={Math.round(velocity.slice(-3).reduce((a, b) => a + b, 0) / 3)} icon={TrendingUp} delta="↑ 4 vs Q1" deltaType="up" />
          <StatCard label="Carry-over risk" value="Medium" icon={GitBranch} delta="2 stories at risk" deltaType="down" />
        </div>

        <Tabs defaultValue="board">
          <TabsList><TabsTrigger value="board">Active board</TabsTrigger><TabsTrigger value="planning">Planning</TabsTrigger><TabsTrigger value="report">Sprint report</TabsTrigger></TabsList>

          <TabsContent value="board" className="mt-4">
            <div className="grid gap-3 md:grid-cols-4">
              {Object.entries(board).map(([col, items]) => (
                <Card key={col} className="bg-muted/30 p-3">
                  <div className="mb-3 flex items-center justify-between"><div className="text-sm font-semibold">{col}</div><Badge variant="outline" className="text-[10px]">{items.length}</Badge></div>
                  <div className="space-y-2">
                    {items.map(t => (
                      <Card key={t.id} className="p-3">
                        <div className="text-[11px] text-muted-foreground">{t.id}</div>
                        <div className="mt-0.5 text-sm font-medium leading-snug">{t.title}</div>
                        <div className="mt-2 flex items-center justify-between">
                          <UserAvatar name={t.assignee} color={t.color} size={22} />
                          <Badge variant="outline" className="text-[10px]">{t.points} pts</Badge>
                        </div>
                      </Card>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="planning" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="p-4">
                <div className="mb-2 flex items-center justify-between"><div className="text-sm font-semibold">Backlog</div><span className="text-xs text-muted-foreground">{backlog.reduce((s, b) => s + b.points, 0)} points</span></div>
                <div className="space-y-2">
                  {backlog.map(b => (
                    <div key={b.id} className="flex items-center gap-3 rounded-md border bg-surface p-2.5">
                      <Badge variant="outline" className="text-[10px]">{b.type}</Badge>
                      <div className="flex-1"><div className="text-[11px] text-muted-foreground">{b.id}</div><div className="text-sm">{b.title}</div></div>
                      <Badge className="border-0 bg-primary/15 text-primary text-[10px]">{b.points} pts</Badge>
                      <Button size="sm" variant="ghost" className="h-7 text-xs">→ Sprint</Button>
                    </div>
                  ))}
                </div>
              </Card>
              <Card className="p-4">
                <div className="mb-2 text-sm font-semibold">Sprint capacity</div>
                <div className="space-y-3">
                  {[
                    { name: "Wei Chen", color: "#0EA5E9", cap: 13, used: 13 },
                    { name: "Noah Kim", color: "#F5A623", cap: 10, used: 5 },
                    { name: "Aarav Sharma", color: "#00B78E", cap: 13, used: 3 },
                    { name: "Mei Lin", color: "#7C3AED", cap: 8, used: 5 },
                  ].map(p => (
                    <div key={p.name}>
                      <div className="mb-1 flex items-center justify-between text-xs"><span className="flex items-center gap-2"><UserAvatar name={p.name} color={p.color} size={20} />{p.name}</span><span>{p.used}/{p.cap} pts</span></div>
                      <Progress value={(p.used / p.cap) * 100} className="h-1.5" />
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="report" className="mt-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="p-4">
                <div className="mb-3 flex items-center justify-between"><div className="text-sm font-semibold">Burndown</div><Badge variant="outline" className="text-[10px]">{active.name.split("—")[0]}</Badge></div>
                <div className="relative h-[200px]">
                  <svg viewBox="0 0 320 180" className="h-full w-full">
                    <polyline fill="none" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" strokeDasharray="4 4" points={ideal.map((v, i) => `${(i/(ideal.length-1))*300+10},${170 - (v/47)*150}`).join(" ")} />
                    <polyline fill="none" className="text-primary" stroke="currentColor" strokeWidth="2.5" points={burndown.map((v, i) => `${(i/(burndown.length-1))*300+10},${170 - (v/47)*150}`).join(" ")} />
                  </svg>
                </div>
                <div className="mt-2 flex gap-4 text-[11px] text-muted-foreground"><span>━ Actual</span><span>┄ Ideal</span></div>
              </Card>
              <Card className="p-4">
                <div className="mb-3 text-sm font-semibold">Velocity (last 4 sprints)</div>
                <div className="flex h-[180px] items-end gap-3">
                  {velocity.map((v, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center">
                      <div className="w-full rounded-t bg-primary/80" style={{ height: `${(v/55)*100}%` }} />
                      <div className="mt-1 text-[11px] font-medium">{v}</div>
                      <div className="text-[10px] text-muted-foreground">S{21+i}</div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
            <Card className="mt-4 p-4">
              <div className="mb-2 text-sm font-semibold">Sprint history</div>
              <div className="divide-y">
                {sprints.map(s => (
                  <div key={s.id} className="flex items-center justify-between py-2.5">
                    <div><div className="text-sm font-medium">{s.name}</div><div className="text-xs text-muted-foreground">{s.completed}/{s.points} pts · {s.days}d</div></div>
                    <Badge variant={s.state === "Active" ? "default" : "outline"} className="text-[10px]">{s.state}</Badge>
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
