import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { UserAvatar } from "@/components/onevo/Avatar";
import { AlertTriangle, Plus, Building2 } from "lucide-react";

export const Route = createFileRoute("/_app/hr/org")({ component: OrgPage });

interface Node { name: string; role: string; color: string; reports?: Node[]; }
const tree: Node = {
  name: "Carlos Garcia", role: "CEO", color: "#EC4899",
  reports: [
    { name: "Olivia Smith", role: "VP Engineering", color: "#00B78E", reports: [
      { name: "Wei Chen", role: "DevOps Lead", color: "#0EA5E9" },
      { name: "Noah Kim", role: "Data Lead", color: "#F5A623" },
      { name: "Aarav Sharma", role: "Mobile Lead", color: "#10B981" },
    ]},
    { name: "Liam Johnson", role: "Head of Design", color: "#F97316", reports: [
      { name: "Mei Lin", role: "Sr Designer", color: "#7C3AED" },
    ]},
    { name: "Aisha Khan", role: "Head of HR", color: "#7C3AED" },
    { name: "Sara Lopez", role: "VP Sales", color: "#EC4899" },
    { name: "Hiro Tanaka", role: "Head of IT", color: "#0EA5E9" },
  ],
};

const departments = [
  { name: "Engineering", head: "Olivia Smith", count: 24 },
  { name: "Design", head: "Liam Johnson", count: 6 },
  { name: "Sales", head: "Sara Lopez", count: 12 },
  { name: "HR", head: "Aisha Khan", count: 4 },
  { name: "Finance", head: "—", count: 3 },
  { name: "IT", head: "Hiro Tanaka", count: 5 },
];

function NodeCard({ n }: { n: Node }) {
  return (
    <div className="flex flex-col items-center">
      <Card className="flex w-44 items-center gap-2 p-2.5">
        <UserAvatar name={n.name} color={n.color} size={32} />
        <div className="min-w-0"><div className="truncate text-sm font-medium">{n.name}</div><div className="truncate text-xs text-muted-foreground">{n.role}</div></div>
      </Card>
      {n.reports && (
        <>
          <div className="my-2 h-4 w-px bg-border" />
          <div className="flex gap-3 border-t border-dashed pt-3">
            {n.reports.map(r => <NodeCard key={r.name} n={r} />)}
          </div>
        </>
      )}
    </div>
  );
}

function OrgPage() {
  return (
    <div>
      <PageHeader title="Organization" description="Departments, reporting lines, and locations." actions={<Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> Add department</Button>} />
      <div className="space-y-5 p-6">
        <div className="flex items-start gap-3 rounded-lg border border-warning/30 bg-warning/5 p-3">
          <AlertTriangle className="mt-0.5 h-4 w-4 text-warning" />
          <div className="flex-1 text-xs"><b className="text-foreground">Heads up:</b> Reassigning a manager will reroute 14 pending leave approvals and update access for 3 monitoring policies. Changes preview before commit.</div>
        </div>

        <Tabs defaultValue="chart">
          <TabsList><TabsTrigger value="chart">Org chart</TabsTrigger><TabsTrigger value="depts">Departments</TabsTrigger><TabsTrigger value="locations">Locations</TabsTrigger></TabsList>

          <TabsContent value="chart" className="mt-4">
            <Card className="overflow-x-auto p-6"><div className="grid place-items-center min-w-[820px]"><NodeCard n={tree} /></div></Card>
          </TabsContent>

          <TabsContent value="depts" className="mt-4">
            <Card className="overflow-hidden">
              <div className="divide-y">
                {departments.map(d => (
                  <div key={d.name} className="flex items-center justify-between px-4 py-3">
                    <div className="flex items-center gap-3"><Building2 className="h-4 w-4 text-muted-foreground" /><div><div className="text-sm font-medium">{d.name}</div><div className="text-xs text-muted-foreground">Head: {d.head}</div></div></div>
                    <div className="flex items-center gap-2"><Badge variant="outline" className="text-[10px]">{d.count} people</Badge><Button size="sm" variant="outline">Edit team</Button></div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="locations" className="mt-4">
            <div className="grid gap-3 md:grid-cols-3">
              {[
                { city: "Bangalore, IN", entity: "ONEVO India Pvt Ltd", count: 22 },
                { city: "San Francisco, US", entity: "ONEVO Inc.", count: 14 },
                { city: "London, UK", entity: "ONEVO UK Ltd", count: 9 },
                { city: "Berlin, DE", entity: "ONEVO GmbH", count: 6 },
                { city: "Remote", entity: "—", count: 3 },
              ].map(l => (
                <Card key={l.city} className="p-4"><div className="text-sm font-semibold">{l.city}</div><div className="text-xs text-muted-foreground">{l.entity}</div><Badge variant="outline" className="mt-2 text-[10px]">{l.count} employees</Badge></Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
