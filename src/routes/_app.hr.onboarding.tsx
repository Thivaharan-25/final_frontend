import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/onevo/StatCard";
import { UserAvatar } from "@/components/onevo/Avatar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Clock, AlertTriangle, UserPlus, FileText, Laptop, Calendar, Sparkles, Users } from "lucide-react";

export const Route = createFileRoute("/_app/hr/onboarding")({ component: OnboardingPage });

interface Hire {
  id: string; name: string; role: string; dept: string; manager: string;
  startDate: string; progress: number; overdue: number; stage: "Pre-boarding" | "Day 1" | "Week 1" | "Month 1" | "Complete";
  color: string;
}

const hires: Hire[] = [
  { id: "H-001", name: "Aarav Sharma", role: "Senior Engineer", dept: "Engineering", manager: "Olivia Smith", startDate: "2026-05-18", progress: 35, overdue: 1, stage: "Pre-boarding", color: "#00B78E" },
  { id: "H-002", name: "Priya Patel", role: "Product Designer", dept: "Design", manager: "Liam Johnson", startDate: "2026-05-12", progress: 78, overdue: 0, stage: "Day 1", color: "#7C3AED" },
  { id: "H-003", name: "Noah Kim", role: "Data Scientist", dept: "Engineering", manager: "Olivia Smith", startDate: "2026-05-04", progress: 92, overdue: 0, stage: "Week 1", color: "#0EA5E9" },
  { id: "H-004", name: "Sara Lopez", role: "Account Executive", dept: "Sales", manager: "Carlos Garcia", startDate: "2026-04-20", progress: 100, overdue: 0, stage: "Complete", color: "#EC4899" },
  { id: "H-005", name: "Wei Chen", role: "DevOps Engineer", dept: "Engineering", manager: "Olivia Smith", startDate: "2026-05-25", progress: 12, overdue: 2, stage: "Pre-boarding", color: "#F5A623" },
];

const tasksByOwner = {
  HR: [
    { task: "Send offer letter packet", done: true },
    { task: "Collect signed contract", done: true },
    { task: "Verify ID & right-to-work", done: false, overdue: true },
    { task: "Add to payroll", done: false },
    { task: "Schedule HR welcome call", done: false },
  ],
  IT: [
    { task: "Provision laptop (MacBook Pro 14)", done: true },
    { task: "Create email & SSO accounts", done: true },
    { task: "Install monitoring agent", done: false },
    { task: "Ship hardware to address", done: false, overdue: true },
    { task: "Setup VPN & 2FA", done: false },
  ],
  Manager: [
    { task: "Prepare 30-60-90 plan", done: true },
    { task: "Assign onboarding buddy", done: false },
    { task: "Schedule team intro", done: false },
    { task: "Add to standups & rituals", done: false },
    { task: "First 1:1 booked", done: false },
  ],
};

const documents = [
  { name: "Signed offer letter", status: "Received" },
  { name: "Government ID (passport)", status: "Received" },
  { name: "Tax form W-9", status: "Pending" },
  { name: "Direct deposit form", status: "Pending" },
  { name: "Emergency contact", status: "Received" },
  { name: "NDA", status: "Awaiting signature" },
];

const day1Schedule = [
  { time: "09:00", item: "Welcome breakfast — All Hands café", who: "Buddy" },
  { time: "10:00", item: "HR welcome & paperwork", who: "Aisha (HR)" },
  { time: "11:00", item: "IT setup & device handover", who: "Hiro (IT)" },
  { time: "12:30", item: "Lunch with team", who: "Engineering" },
  { time: "14:00", item: "Manager 1:1 — 30-60-90 plan", who: "Olivia" },
  { time: "15:30", item: "Tooling & repo walkthrough", who: "Buddy" },
  { time: "17:00", item: "Wrap-up & feedback form", who: "HR" },
];

function OnboardingPage() {
  const [selected, setSelected] = useState<Hire | null>(null);
  const [wizardOpen, setWizardOpen] = useState(false);
  const overdue = hires.reduce((s, h) => s + h.overdue, 0);

  return (
    <div>
      <PageHeader
        title="Onboarding"
        description="Track new hires from offer signed through their first 90 days."
        actions={
          <Dialog open={wizardOpen} onOpenChange={setWizardOpen}>
            <DialogTrigger asChild><Button className="gap-2"><UserPlus className="h-4 w-4" /> Start new-hire wizard</Button></DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader><DialogTitle>New-hire wizard</DialogTitle></DialogHeader>
              <div className="space-y-3 py-2">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5"><Label>Full name</Label><Input placeholder="Jane Doe" /></div>
                  <div className="space-y-1.5"><Label>Work email</Label><Input placeholder="jane@acme.com" /></div>
                  <div className="space-y-1.5"><Label>Role</Label><Input placeholder="Senior Engineer" /></div>
                  <div className="space-y-1.5"><Label>Department</Label><Input placeholder="Engineering" /></div>
                  <div className="space-y-1.5"><Label>Manager</Label><Input placeholder="Olivia Smith" /></div>
                  <div className="space-y-1.5"><Label>Start date</Label><Input type="date" /></div>
                </div>
                <div className="rounded-md border bg-muted/30 p-3 text-xs text-muted-foreground">
                  ONEVO will auto-create HR, IT, and Manager checklists from the <b>Engineering Standard</b> template
                  and notify owners over Slack & email.
                </div>
              </div>
              <DialogFooter><Button variant="outline" onClick={() => setWizardOpen(false)}>Cancel</Button><Button onClick={() => setWizardOpen(false)}>Create onboarding</Button></DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />
      <div className="space-y-5 p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="Active onboardings" value={hires.filter(h => h.stage !== "Complete").length} icon={Users} delta="+2 vs last month" deltaType="up" />
          <StatCard label="Avg. completion" value="74%" icon={CheckCircle2} delta="+6 pts" deltaType="up" />
          <StatCard label="Overdue tasks" value={overdue} icon={AlertTriangle} delta="needs attention" deltaType="down" accent="destructive" />
          <StatCard label="Avg. days to productive" value="18d" icon={Sparkles} delta="-3d vs Q1" deltaType="up" />
        </div>

        {overdue > 0 && (
          <div className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4">
            <AlertTriangle className="mt-0.5 h-5 w-5 text-destructive" />
            <div className="flex-1">
              <div className="text-sm font-semibold">{overdue} overdue onboarding tasks across {hires.filter(h => h.overdue > 0).length} new hires</div>
              <div className="text-xs text-muted-foreground">Owners have been pinged. Escalation reminder fires in 24h.</div>
            </div>
            <Button size="sm" variant="outline">View overdue</Button>
          </div>
        )}

        <Card className="overflow-hidden">
          <div className="border-b bg-surface px-4 py-3 text-sm font-semibold">New-hire pipeline</div>
          <div className="divide-y">
            {hires.map(h => (
              <Sheet key={h.id} onOpenChange={(o) => o && setSelected(h)}>
                <SheetTrigger asChild>
                  <button className="grid w-full grid-cols-[auto_1.5fr_1fr_1fr_1.5fr_auto] items-center gap-4 px-4 py-3 text-left transition hover:bg-muted/30">
                    <UserAvatar name={h.name} color={h.color} size={36} />
                    <div>
                      <div className="text-sm font-medium">{h.name}</div>
                      <div className="text-xs text-muted-foreground">{h.role} · {h.dept}</div>
                    </div>
                    <div className="text-xs"><div className="text-muted-foreground">Manager</div><div>{h.manager}</div></div>
                    <div className="text-xs"><div className="text-muted-foreground">Start date</div><div>{new Date(h.startDate).toLocaleDateString()}</div></div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-xs"><span className="text-muted-foreground">{h.stage}</span><span className="font-medium">{h.progress}%</span></div>
                      <Progress value={h.progress} className="h-1.5" />
                    </div>
                    <div className="flex items-center gap-2">
                      {h.overdue > 0 && <Badge variant="destructive" className="text-[10px]">{h.overdue} overdue</Badge>}
                      <Badge variant="outline" className="text-[10px]">{h.stage}</Badge>
                    </div>
                  </button>
                </SheetTrigger>
                {selected && (
                  <SheetContent className="w-full overflow-y-auto sm:max-w-2xl">
                    <SheetHeader><SheetTitle className="flex items-center gap-3"><UserAvatar name={selected.name} color={selected.color} size={40} /><div><div>{selected.name}</div><div className="text-xs font-normal text-muted-foreground">{selected.role} · starts {new Date(selected.startDate).toLocaleDateString()}</div></div></SheetTitle></SheetHeader>
                    <div className="mt-4 space-y-4">
                      <div className="rounded-lg border bg-muted/30 p-3">
                        <div className="mb-1 flex items-center justify-between text-xs"><span>Onboarding progress</span><span className="font-semibold">{selected.progress}%</span></div>
                        <Progress value={selected.progress} className="h-2" />
                      </div>

                      <Tabs defaultValue="checklist">
                        <TabsList className="grid w-full grid-cols-3">
                          <TabsTrigger value="checklist">Checklists</TabsTrigger>
                          <TabsTrigger value="documents">Documents</TabsTrigger>
                          <TabsTrigger value="day1">Day-1 schedule</TabsTrigger>
                        </TabsList>
                        <TabsContent value="checklist" className="mt-3 space-y-3">
                          {(["HR", "IT", "Manager"] as const).map(owner => (
                            <Card key={owner} className="p-3">
                              <div className="mb-2 flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm font-semibold">
                                  {owner === "HR" && <Users className="h-4 w-4 text-primary" />}
                                  {owner === "IT" && <Laptop className="h-4 w-4 text-secondary" />}
                                  {owner === "Manager" && <Sparkles className="h-4 w-4 text-accent" />}
                                  {owner} tasks
                                </div>
                                <Badge variant="outline" className="text-[10px]">{tasksByOwner[owner].filter(t => t.done).length}/{tasksByOwner[owner].length}</Badge>
                              </div>
                              <div className="space-y-1.5">
                                {tasksByOwner[owner].map(t => (
                                  <div key={t.task} className="flex items-center gap-2 text-xs">
                                    <CheckCircle2 className={`h-3.5 w-3.5 ${t.done ? "text-primary" : "text-muted-foreground/40"}`} />
                                    <span className={t.done ? "text-muted-foreground line-through" : ""}>{t.task}</span>
                                    {"overdue" in t && t.overdue && <Badge variant="destructive" className="ml-auto text-[10px]">Overdue</Badge>}
                                  </div>
                                ))}
                              </div>
                            </Card>
                          ))}
                        </TabsContent>
                        <TabsContent value="documents" className="mt-3 space-y-2">
                          {documents.map(d => (
                            <div key={d.name} className="flex items-center justify-between rounded-md border bg-surface p-2.5">
                              <div className="flex items-center gap-2 text-sm"><FileText className="h-4 w-4 text-muted-foreground" />{d.name}</div>
                              <Badge variant={d.status === "Received" ? "default" : "outline"} className="text-[10px]">{d.status}</Badge>
                            </div>
                          ))}
                        </TabsContent>
                        <TabsContent value="day1" className="mt-3">
                          <Card className="p-3">
                            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Calendar className="h-4 w-4" /> Day-1 schedule</div>
                            <div className="space-y-2">
                              {day1Schedule.map(s => (
                                <div key={s.time} className="grid grid-cols-[60px_1fr_auto] items-center gap-3 rounded-md border bg-surface p-2.5 text-xs">
                                  <div className="font-mono font-semibold text-primary">{s.time}</div>
                                  <div>{s.item}</div>
                                  <Badge variant="outline" className="text-[10px]">{s.who}</Badge>
                                </div>
                              ))}
                            </div>
                          </Card>
                        </TabsContent>
                      </Tabs>
                    </div>
                  </SheetContent>
                )}
              </Sheet>
            ))}
          </div>
        </Card>

        <div className="grid gap-4 lg:grid-cols-2">
          <Card className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-semibold">Onboarding templates</div>
              <Button size="sm" variant="outline">Manage</Button>
            </div>
            <div className="space-y-2 text-sm">
              {[
                { name: "Engineering — Standard", count: 24, owner: "HR + Eng Manager" },
                { name: "Sales — Quota carrying", count: 12, owner: "Sales Ops" },
                { name: "Executive onboarding", count: 5, owner: "Tenant Owner" },
                { name: "Contractor (limited access)", count: 8, owner: "HR" },
              ].map(t => (
                <div key={t.name} className="flex items-center justify-between rounded-md border bg-surface p-2.5">
                  <div><div className="font-medium">{t.name}</div><div className="text-xs text-muted-foreground">{t.owner}</div></div>
                  <Badge variant="outline">{t.count} tasks</Badge>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Clock className="h-4 w-4 text-primary" /> Upcoming start dates</div>
            <div className="space-y-2">
              {hires.filter(h => h.stage === "Pre-boarding").map(h => (
                <div key={h.id} className="flex items-center gap-3 rounded-md border bg-surface p-2.5">
                  <UserAvatar name={h.name} color={h.color} size={32} />
                  <div className="flex-1"><div className="text-sm font-medium">{h.name}</div><div className="text-xs text-muted-foreground">{h.role}</div></div>
                  <div className="text-xs text-right"><div className="font-semibold">{new Date(h.startDate).toLocaleDateString()}</div><div className="text-muted-foreground">{Math.ceil((new Date(h.startDate).getTime() - Date.now()) / 86400000)} days</div></div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
