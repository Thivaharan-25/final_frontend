import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Check, X, ShieldCheck, Plus, Users } from "lucide-react";

export const Route = createFileRoute("/_app/settings/roles")({ component: RolesPage });

const roles = [
  { id: "tenant_owner", name: "Tenant Owner", users: 2, system: true, desc: "Full access including billing, plan, suspend tenant" },
  { id: "hr_admin", name: "HR Admin", users: 5, system: true, desc: "Manage employees, leave, attendance, onboarding" },
  { id: "it_admin", name: "IT Admin", users: 3, system: true, desc: "Devices, integrations, monitoring agents, API keys" },
  { id: "manager", name: "Manager", users: 18, system: true, desc: "Manage their team's work, leave approvals, reviews" },
  { id: "employee", name: "Employee", users: 142, system: true, desc: "Self-service, work tasks, time, leave requests" },
  { id: "finance", name: "Finance / Billing Admin", users: 2, system: false, desc: "Custom — invoices, payment methods, plan usage" },
  { id: "auditor", name: "External Auditor (read-only)", users: 1, system: false, desc: "Custom — read access to compliance modules only" },
];

const modules = ["Dashboard","HR — employees","HR — leave","HR — attendance","Onboarding","Work — workspaces","Work — sprints","Documents","Monitoring","Compliance","Reports","Billing","Users & roles","API & webhooks"];
const perms = ["View","Create","Edit","Delete","Approve","Export"];

const matrix: Record<string, Record<string, boolean[]>> = {};
roles.forEach(r => {
  matrix[r.id] = {};
  modules.forEach((m, mi) => {
    matrix[r.id][m] = perms.map((_, pi) => {
      if (r.id === "tenant_owner") return true;
      if (r.id === "employee") return pi === 0 || (pi === 1 && (m.includes("leave") || m.includes("Work")));
      if (r.id === "hr_admin") return m.startsWith("HR") || m === "Onboarding" || m === "Documents" || m === "Reports" || pi <= 2;
      if (r.id === "it_admin") return m === "Monitoring" || m === "API & webhooks" || pi === 0;
      if (r.id === "manager") return pi <= (m.includes("leave") ? 4 : 2);
      if (r.id === "finance") return m === "Billing" || (pi === 0 && (m === "Reports" || m === "Dashboard"));
      if (r.id === "auditor") return pi === 0 && (m === "Compliance" || m === "Reports" || m === "Dashboard");
      return false;
    });
  });
});

function RolesPage() {
  const [selected, setSelected] = useState(roles[3]);
  return (
    <div>
      <PageHeader
        title="Roles & permissions"
        description="System and custom roles with granular permission matrix."
        actions={<Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> New custom role</Button>}
      />
      <div className="space-y-4 p-6">
        <div className="grid gap-4 md:grid-cols-[280px_1fr]">
          <Card className="p-2">
            <div className="px-2 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Roles</div>
            {roles.map(r => (
              <button key={r.id} onClick={() => setSelected(r)} className={`flex w-full items-start gap-2 rounded-md px-2 py-2 text-left transition ${selected.id === r.id ? "bg-primary/10 text-primary" : "hover:bg-muted/40"}`}>
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-sm font-medium">{r.name}{!r.system && <Badge variant="outline" className="text-[9px]">Custom</Badge>}</div>
                  <div className="text-[11px] text-muted-foreground"><Users className="mr-1 inline h-3 w-3" />{r.users} users</div>
                </div>
              </button>
            ))}
          </Card>

          <div className="space-y-4">
            <Card className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-base font-semibold">{selected.name}</div>
                  <div className="text-xs text-muted-foreground">{selected.desc}</div>
                </div>
                <div className="flex gap-2"><Button size="sm" variant="outline">Duplicate</Button>{!selected.system && <Button size="sm" variant="destructive">Delete</Button>}</div>
              </div>
            </Card>

            <Tabs defaultValue="matrix">
              <TabsList><TabsTrigger value="matrix">Permission matrix</TabsTrigger><TabsTrigger value="effective">Effective permissions</TabsTrigger></TabsList>
              <TabsContent value="matrix" className="mt-3">
                <Card className="overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-surface text-xs">
                        <tr><th className="px-3 py-2 text-left">Module</th>{perms.map(p => <th key={p} className="px-3 py-2 text-center font-medium text-muted-foreground">{p}</th>)}</tr>
                      </thead>
                      <tbody>
                        {modules.map(m => (
                          <tr key={m} className="border-t">
                            <td className="px-3 py-2 font-medium">{m}</td>
                            {(matrix[selected.id]?.[m] ?? []).map((on, i) => (
                              <td key={i} className="px-3 py-2 text-center">
                                {on ? <Check className="mx-auto h-4 w-4 text-primary" /> : <X className="mx-auto h-4 w-4 text-muted-foreground/40" />}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </Card>
              </TabsContent>
              <TabsContent value="effective" className="mt-3">
                <Card className="p-4">
                  <div className="mb-2 text-sm font-semibold">Effective permissions for a {selected.name}</div>
                  <p className="mb-3 text-xs text-muted-foreground">Computed from base role + group inheritance + custom overrides.</p>
                  <div className="grid grid-cols-2 gap-1.5 text-xs">
                    {modules.flatMap(m => perms.map((p, pi) => (matrix[selected.id]?.[m]?.[pi] ? `${m} · ${p}` : null)).filter(Boolean) as string[]).slice(0, 24).map(s => (
                      <div key={s} className="rounded border bg-muted/30 px-2 py-1">{s}</div>
                    ))}
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
