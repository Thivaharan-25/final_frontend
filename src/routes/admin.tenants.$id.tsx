import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { customerTenants, setupStatusLabels, setupStatusStyles, moduleCatalog, setupServices, setupTemplates, platformActivity } from "@/mock/platform";
import { PageHeader } from "@/components/onevo/StatCard";
import { ArrowLeft, Pause, XCircle, CheckCircle2, Mail, PlayCircle, Settings } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/tenants/$id")({
  component: () => {
    const { id } = Route.useParams();
    const t = customerTenants.find(x => x.id === id) ?? customerTenants[0];
    const isActive = t.setupStatus === "active";
    return (
      <div className="p-6 space-y-5">
        <Link to="/admin/tenants" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"><ArrowLeft className="h-3 w-3"/>Back to customers</Link>
        <PageHeader
          title={t.name}
          description={`${t.slug}.onevo.work · ${t.industry} · ${t.country} · ${t.size}`}
          actions={
            <>
              <Button variant="outline" size="sm" onClick={() => toast.success("Owner invite sent to " + t.ownerEmail)}><Mail className="mr-1.5 h-3.5 w-3.5"/>Send owner invite</Button>
              {!isActive && <Button size="sm" onClick={() => toast.success(t.name + " activated")}><PlayCircle className="mr-1.5 h-3.5 w-3.5"/>Activate</Button>}
              <Button variant="outline" size="sm" onClick={() => toast.warning("Tenant suspended")}><Pause className="mr-1.5 h-3.5 w-3.5"/>Suspend</Button>
              <Button variant="outline" size="sm" className="text-destructive" onClick={() => toast.error("Cancellation initiated")}><XCircle className="mr-1.5 h-3.5 w-3.5"/>Cancel</Button>
            </>
          }
        />

        <div className="grid gap-3 md:grid-cols-5">
          <Card className="p-4"><div className="text-xs text-muted-foreground">Setup status</div><Badge variant="outline" className={`mt-1 text-[10px] ${setupStatusStyles[t.setupStatus]}`}>{setupStatusLabels[t.setupStatus]}</Badge></Card>
          <Card className="p-4"><div className="text-xs text-muted-foreground">Core package</div><div className="text-base font-semibold mt-0.5">{t.corePackage}</div></Card>
          <Card className="p-4"><div className="text-xs text-muted-foreground">Add-ons</div><div className="text-base font-semibold mt-0.5">{t.addOns.length}</div></Card>
          <Card className="p-4"><div className="text-xs text-muted-foreground">Setup fee</div><div className="text-base font-semibold mt-0.5">{t.setupFee}</div></Card>
          <Card className="p-4"><div className="text-xs text-muted-foreground">Recurring</div><div className="text-base font-semibold mt-0.5">{t.monthly}</div></Card>
        </div>

        <Tabs defaultValue="overview">
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="commercials">Commercials</TabsTrigger>
            <TabsTrigger value="modules">Modules & Add-ons</TabsTrigger>
            <TabsTrigger value="limits">Usage Limits</TabsTrigger>
            <TabsTrigger value="checklist">Setup Checklist</TabsTrigger>
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="services">Setup Services</TabsTrigger>
            <TabsTrigger value="owner">Owner / Admins</TabsTrigger>
            <TabsTrigger value="health">Health</TabsTrigger>
            <TabsTrigger value="activity">Activity Log</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 grid gap-4 lg:grid-cols-3">
            <Card className="p-4 lg:col-span-2 space-y-3">
              <div className="text-sm font-medium">Implementation summary</div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div><div className="text-muted-foreground">Implementation start</div><div className="font-medium">2026-05-01</div></div>
                <div><div className="text-muted-foreground">Target go-live</div><div className="font-medium">{t.goLive}</div></div>
                <div><div className="text-muted-foreground">Pending tasks</div><div className="font-medium">{t.pendingTasks}</div></div>
                <div><div className="text-muted-foreground">Overdue tasks</div><div className="font-medium text-destructive">{t.overdueTasks}</div></div>
                <div><div className="text-muted-foreground">Owner invite</div><div className="font-medium capitalize">{t.ownerInvite.replace(/_/g," ")}</div></div>
                <div><div className="text-muted-foreground">Health</div><div className="font-medium capitalize">{t.health}</div></div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-sm font-medium mb-2">Owner</div>
              <div className="text-sm">{t.ownerName}</div>
              <div className="text-xs text-muted-foreground">{t.ownerEmail}</div>
              <Badge variant="outline" className="mt-2 text-[10px] capitalize">{t.ownerInvite.replace(/_/g," ")}</Badge>
            </Card>
          </TabsContent>

          <TabsContent value="commercials" className="mt-4">
            <Card className="p-4 space-y-3 text-sm">
              <div className="grid gap-3 md:grid-cols-3">
                <div><div className="text-xs text-muted-foreground">Commercial model</div><div className="font-medium capitalize">{t.commercialModel.replace(/_/g," ")}</div></div>
                <div><div className="text-xs text-muted-foreground">Starter / setup fee</div><div className="font-medium">{t.setupFee}</div></div>
                <div><div className="text-xs text-muted-foreground">Recurring</div><div className="font-medium">{t.monthly}</div></div>
                <div><div className="text-xs text-muted-foreground">Payment mode</div><div className="font-medium">Manual invoice</div></div>
                <div><div className="text-xs text-muted-foreground">Currency</div><div className="font-medium">USD</div></div>
                <div><div className="text-xs text-muted-foreground">Pricing override</div><div className="font-medium">—</div></div>
              </div>
              <div className="pt-2 border-t"><Button size="sm" variant="outline"><Settings className="mr-1.5 h-3.5 w-3.5"/>Edit commercial setup</Button></div>
            </Card>
          </TabsContent>

          <TabsContent value="modules" className="mt-4 space-y-2">
            {moduleCatalog.map(m => {
              const enabled = m.category === "core" || t.addOns.some(a => m.name.includes(a) || a.includes(m.name));
              return (
                <Card key={m.key} className="p-3 flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2"><div className="text-sm font-medium">{m.name}</div>
                      <Badge variant="outline" className="text-[10px]">{m.category === "core" ? "Required" : "Add-on"}</Badge>
                      {m.setupRequired && <Badge variant="outline" className="text-[10px] bg-warning/10 text-warning border-warning/30">Setup required</Badge>}
                    </div>
                    <div className="text-[11px] text-muted-foreground mt-0.5">{m.description} · {m.price}</div>
                  </div>
                  <Switch defaultChecked={enabled} disabled={m.category === "core"}/>
                </Card>
              );
            })}
          </TabsContent>

          <TabsContent value="limits" className="mt-4">
            <Card className="p-4 grid gap-3 md:grid-cols-2 text-sm">
              {[
                ["Employee limit", "100"], ["AI tokens / mo", "500,000"],
                ["Storage", "250 GB"], ["Workspaces", "20"],
                ["Repository integrations", "10"], ["Document storage", "100 GB"],
              ].map(([k,v]) => (
                <div key={k} className="flex justify-between border-b py-2"><span className="text-muted-foreground">{k}</span><span className="font-medium tabular-nums">{v}</span></div>
              ))}
            </Card>
          </TabsContent>

          <TabsContent value="checklist" className="mt-4">
            <Card className="p-4 space-y-2">
              {[
                ["Customer profile complete", true], ["Core package selected", true],
                ["Commercial terms configured", true], ["Add-on modules selected", true],
                ["Usage limits configured", true], ["Templates applied", isActive],
                ["Setup services confirmed", isActive], ["Owner invitation ready", true],
                ["Required configuration complete", isActive], ["Branding configured", isActive],
                ["Ready for go-live", isActive],
              ].map(([label, ok]) => (
                <div key={label as string} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className={`h-4 w-4 ${ok ? "text-success" : "text-muted-foreground/40"}`}/>
                  <span className={ok ? "" : "text-muted-foreground"}>{label as string}</span>
                </div>
              ))}
            </Card>
          </TabsContent>

          <TabsContent value="templates" className="mt-4 space-y-2">
            {setupTemplates.slice(0, 8).map(tp => (
              <Card key={tp.key} className="p-3 flex items-center justify-between">
                <div><div className="text-sm font-medium">{tp.name}</div><div className="text-[11px] text-muted-foreground">{tp.category} · {tp.items} items</div></div>
                <Badge variant="outline" className="text-[10px] bg-success/10 text-success border-success/30">Applied</Badge>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="services" className="mt-4 space-y-2">
            {setupServices.map(s => (
              <Card key={s.key} className="p-3 flex items-center justify-between">
                <div>
                  <div className="text-sm font-medium">{s.name}</div>
                  <div className="text-[11px] text-muted-foreground">{s.relatedModule} · Owner: {s.owner} · {s.checklistItems} items</div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={`text-[10px] ${s.included ? "bg-success/10 text-success border-success/30" : "bg-accent/15 text-accent-foreground border-accent/30"}`}>{s.included ? "Included" : "Paid"}</Badge>
                  <Badge variant="outline" className="text-[10px] capitalize">{s.status.replace(/_/g," ")}</Badge>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="owner" className="mt-4">
            <Card className="p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary font-bold">{t.ownerName.charAt(0)}</div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{t.ownerName}</div>
                  <div className="text-xs text-muted-foreground">{t.ownerEmail}</div>
                </div>
                <Badge variant="outline" className="text-[10px] capitalize">{t.ownerInvite.replace(/_/g," ")}</Badge>
                <Button size="sm" variant="outline" onClick={() => toast.success("Invite resent")}><Mail className="mr-1.5 h-3.5 w-3.5"/>Resend invite</Button>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="health" className="mt-4">
            <Card className="p-4 space-y-2 text-sm">
              <div className="flex justify-between"><span>Tenant uptime (30d)</span><span className="font-mono text-success">99.95%</span></div>
              <div className="flex justify-between"><span>API errors (24h)</span><span className="font-mono">3</span></div>
              <div className="flex justify-between"><span>Storage used</span><span className="font-mono">42 / 250 GB</span></div>
              <div className="flex justify-between"><span>AI tokens used (this mo)</span><span className="font-mono">128,402 / 500,000</span></div>
              <div className="flex justify-between"><span>Active agents</span><span className="font-mono">28 / 30</span></div>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="mt-4">
            <Card className="p-0">
              <div className="divide-y">
                {platformActivity.filter(a => a.tenant === t.name || true).slice(0, 8).map(a => (
                  <div key={a.id} className="flex items-center gap-3 px-4 py-2.5 text-xs">
                    <span className={`h-1.5 w-1.5 rounded-full ${a.severity === "critical" ? "bg-destructive" : a.severity === "warning" ? "bg-warning" : "bg-success"}`}/>
                    <span className="font-medium flex-1">{a.event}</span>
                    <span className="text-muted-foreground">{a.actor}</span>
                    <span className="text-muted-foreground tabular-nums">{new Date(a.at).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    );
  },
});
