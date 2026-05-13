import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Plus, Flag, Rocket } from "lucide-react";

export const Route = createFileRoute("/_app/work/roadmap")({ component: RoadmapPage });

const months = ["May", "Jun", "Jul", "Aug", "Sep", "Oct"];

interface Item { id: string; name: string; team: string; start: number; span: number; status: "Planned" | "In progress" | "Shipped" | "At risk"; color: string; }

const epics: Item[] = [
  { id: "E-01", name: "Mobile app GA", team: "Mobile", start: 0, span: 2, status: "In progress", color: "bg-primary" },
  { id: "E-02", name: "Monitoring agent v2", team: "Platform", start: 1, span: 3, status: "In progress", color: "bg-secondary" },
  { id: "E-03", name: "AI report summaries", team: "AI", team2: undefined, start: 2, span: 2, status: "Planned", color: "bg-accent" } as Item,
  { id: "E-04", name: "SOC 2 Type II", team: "Compliance", start: 0, span: 5, status: "In progress", color: "bg-warning" },
  { id: "E-05", name: "Integrations marketplace", team: "Platform", start: 3, span: 3, status: "Planned", color: "bg-primary" },
  { id: "E-06", name: "Workflow builder GA", team: "Work", start: 1, span: 2, status: "At risk", color: "bg-destructive" },
];

const milestones = [
  { name: "Mobile app GA", date: "May 28", state: "On track" },
  { name: "SOC 2 audit kickoff", date: "Jun 10", state: "Done" },
  { name: "Customer Conference", date: "Sep 18", state: "Planned" },
];

const releases = [
  { v: "v3.4.0", date: "May 06", items: ["AI inbox triage","Sprint capacity"], state: "Shipped" },
  { v: "v3.5.0", date: "May 22", items: ["Onboarding wizard","Document e-sign"], state: "RC" },
  { v: "v3.6.0", date: "Jun 12", items: ["Mobile GA","Roadmap module"], state: "Planned" },
];

const statusColor: Record<Item["status"], string> = {
  "Planned": "bg-muted text-muted-foreground",
  "In progress": "bg-primary/15 text-primary",
  "Shipped": "bg-secondary/15 text-secondary",
  "At risk": "bg-destructive/15 text-destructive",
};

function RoadmapPage() {
  return (
    <div>
      <PageHeader title="Roadmap" description="Epics, milestones, and releases across the next 6 months." actions={<Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> New epic</Button>} />
      <div className="space-y-5 p-6">
        <Tabs defaultValue="timeline">
          <TabsList><TabsTrigger value="timeline">Timeline</TabsTrigger><TabsTrigger value="milestones">Milestones</TabsTrigger><TabsTrigger value="releases">Releases</TabsTrigger></TabsList>
          <TabsContent value="timeline" className="mt-4">
            <Card className="overflow-x-auto p-4">
              <div className="min-w-[760px]">
                <div className="grid grid-cols-6 border-b pb-2 text-xs font-medium text-muted-foreground">
                  {months.map(m => <div key={m} className="px-2">{m} 2026</div>)}
                </div>
                <div className="mt-3 space-y-3">
                  {epics.map(e => (
                    <div key={e.id} className="grid grid-cols-6 items-center gap-1">
                      {Array.from({ length: 6 }).map((_, i) => {
                        if (i === e.start) {
                          return (
                            <div key={i} className={`relative col-span-${e.span} rounded-md ${e.color} px-3 py-2 text-xs text-white shadow-sm`} style={{ gridColumn: `span ${e.span}` }}>
                              <div className="font-medium">{e.name}</div>
                              <div className="text-[10px] opacity-80">{e.team} · {e.id}</div>
                            </div>
                          );
                        }
                        if (i > e.start && i < e.start + e.span) return null;
                        return <div key={i} className="h-10 rounded-md border border-dashed border-muted/40" />;
                      })}
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {(["Planned","In progress","Shipped","At risk"] as const).map(s => (
                    <Badge key={s} className={`${statusColor[s]} border-0 text-[10px]`}>{s}</Badge>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="milestones" className="mt-4">
            <Card className="p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Flag className="h-4 w-4 text-primary" /> Key milestones</div>
              <div className="space-y-2">
                {milestones.map(m => (
                  <div key={m.name} className="flex items-center justify-between rounded-md border bg-surface p-3">
                    <div className="flex items-center gap-3"><Flag className="h-4 w-4 text-primary" /><div><div className="text-sm font-medium">{m.name}</div><div className="text-xs text-muted-foreground">{m.date}, 2026</div></div></div>
                    <Badge variant="outline" className="text-[10px]">{m.state}</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="releases" className="mt-4">
            <div className="grid gap-4 md:grid-cols-3">
              {releases.map(r => (
                <Card key={r.v} className="p-4">
                  <div className="flex items-center justify-between"><div className="flex items-center gap-2 text-sm font-semibold"><Rocket className="h-4 w-4 text-primary" />{r.v}</div><Badge variant="outline" className="text-[10px]">{r.state}</Badge></div>
                  <div className="mt-1 text-xs text-muted-foreground">{r.date}, 2026</div>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    {r.items.map(i => <li key={i} className="flex items-start gap-2"><span className="mt-1.5 inline-block h-1 w-1 rounded-full bg-primary" />{i}</li>)}
                  </ul>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
