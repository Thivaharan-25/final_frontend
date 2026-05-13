import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { OnevoLogo } from "@/components/onevo/Logo";
import { tenant } from "@/mock/data";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/settings/tenant")({
  head: () => ({ meta: [{ title: "Tenant settings — ONEVO" }] }),
  component: TenantSettings,
});

const presetColors = ["#00B78E","#00A3E0","#7C3AED","#F5A623","#EC4899","#10B981","#EF4444"];

function TenantSettings() {
  const [name, setName] = useState(tenant.name);
  const [domain, setDomain] = useState(tenant.domain);
  const [accent, setAccent] = useState(tenant.primary);
  const [modules, setModules] = useState(tenant.modules);

  const apply = () => {
    document.documentElement.style.setProperty("--primary", `oklch(0.69 0.14 167)`);
    toast.success("Tenant settings saved");
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title="Tenant settings" description={`Configure ${tenant.name}'s ONEVO workspace.`}/>

      <Tabs defaultValue="branding">
        <TabsList>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="modules">Modules</TabsTrigger>
          <TabsTrigger value="roles">Roles</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
        </TabsList>

        <TabsContent value="branding" className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="text-base">Brand identity</CardTitle></CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-1.5"><Label>Tenant name</Label><Input value={name} onChange={e=>setName(e.target.value)}/></div>
              <div className="grid gap-1.5"><Label>Workspace domain</Label><Input value={domain} onChange={e=>setDomain(e.target.value)}/></div>
              <div className="grid gap-1.5">
                <Label>Accent color</Label>
                <div className="flex flex-wrap gap-2">
                  {presetColors.map(c => (
                    <button key={c} onClick={()=>setAccent(c)}
                      className={`h-8 w-8 rounded-full ring-2 ring-offset-2 ring-offset-background ${accent===c?"ring-foreground":"ring-transparent"}`}
                      style={{background:c}} aria-label={c}/>
                  ))}
                </div>
              </div>
              <div className="grid gap-1.5">
                <Label>Logo</Label>
                <div className="flex items-center gap-3 rounded-lg border border-dashed p-4">
                  <OnevoLogo size={32}/>
                  <Button variant="outline" size="sm">Upload logo</Button>
                  <span className="text-xs text-muted-foreground">PNG/SVG · max 2MB</span>
                </div>
              </div>
              <div><Button onClick={apply}>Save changes</Button></div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base">Preview</CardTitle></CardHeader>
            <CardContent>
              <div className="rounded-xl p-5 text-white" style={{background: `linear-gradient(135deg, ${accent}, #0f172a)`}}>
                <OnevoLogo size={28}/>
                <h3 className="mt-6 text-lg font-semibold">{name}</h3>
                <p className="text-xs text-white/70">{domain}</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="modules">
          <Card>
            <CardHeader><CardTitle className="text-base">Enabled modules</CardTitle></CardHeader>
            <CardContent className="divide-y">
              {Object.entries(modules).map(([k,v]) => (
                <div key={k} className="flex items-center justify-between py-3">
                  <div>
                    <div className="font-medium capitalize">{k}</div>
                    <div className="text-xs text-muted-foreground">
                      {k === "hr" && "Employees, leave, attendance, performance"}
                      {k === "work" && "Workspaces, projects, tasks"}
                      {k === "chat" && "Channels and direct messages"}
                      {k === "monitoring" && "Productivity and activity insights"}
                      {k === "documents" && "Collaborative documents"}
                      {k === "ai" && "ONEVO AI copilot"}
                    </div>
                  </div>
                  <Switch checked={v} onCheckedChange={(c)=>setModules({...modules, [k]: c})}/>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="roles">
          <Card><CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                <tr><th className="px-4 py-2.5 text-left">Role</th><th className="px-4 py-2.5 text-left">Members</th><th className="px-4 py-2.5 text-left">Scope</th></tr>
              </thead>
              <tbody>
                {[
                  ["Platform Admin","2","All tenants"],
                  ["Tenant Admin","3","Acme Corp"],
                  ["HR Admin","4","HR module"],
                  ["Manager","9","Their team"],
                  ["Employee","30","Self-service"],
                ].map(r => (
                  <tr key={r[0]} className="border-t">
                    <td className="px-4 py-3 font-medium">{r[0]}</td>
                    <td className="px-4 py-3 tabular-nums"><Badge variant="outline">{r[1]}</Badge></td>
                    <td className="px-4 py-3 text-muted-foreground">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="billing">
          <Card>
            <CardHeader><CardTitle className="text-base">Subscription</CardTitle></CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-lg border p-4"><div className="text-xs text-muted-foreground">Plan</div><div className="mt-1 text-lg font-semibold">Enterprise</div></div>
                <div className="rounded-lg border p-4"><div className="text-xs text-muted-foreground">Seats</div><div className="mt-1 text-lg font-semibold tabular-nums">42 / 50</div></div>
                <div className="rounded-lg border p-4"><div className="text-xs text-muted-foreground">Renews</div><div className="mt-1 text-lg font-semibold">Dec 31, 2026</div></div>
              </div>
              <div className="mt-4 flex gap-2"><Button>Manage seats</Button><Button variant="outline">View invoices</Button></div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
