import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Mail, MessageSquare, Bell, Smartphone, Moon } from "lucide-react";

export const Route = createFileRoute("/_app/settings/notifications")({ component: NotificationsPage });

const categories = [
  { name: "Mentions & replies", desc: "When someone @mentions you or replies in chat" },
  { name: "Task assignments", desc: "Tasks assigned to you or your team" },
  { name: "Leave & approvals", desc: "Pending approvals and approval decisions" },
  { name: "Onboarding", desc: "New-hire checklists assigned to you" },
  { name: "Monitoring alerts", desc: "Policy violations and after-hours alerts" },
  { name: "Compliance & audit", desc: "GDPR requests, retention reminders" },
  { name: "Subscription & billing", desc: "Invoices, plan limits, usage warnings" },
];

const channels = ["In-app", "Email", "Mobile push", "Slack"] as const;

const tenantTemplates = [
  { id: "leave-approved", name: "Leave approved", lastEdited: "3 weeks ago", channels: ["Email","In-app"] },
  { id: "invite", name: "User invitation", lastEdited: "1 month ago", channels: ["Email"] },
  { id: "policy-violation", name: "Monitoring policy violation", lastEdited: "2 days ago", channels: ["Email","Slack"] },
  { id: "weekly-digest", name: "Weekly leadership digest", lastEdited: "Yesterday", channels: ["Email"] },
];

function NotificationsPage() {
  const [matrix, setMatrix] = useState<Record<string, Record<string, boolean>>>(() => {
    const m: Record<string, Record<string, boolean>> = {};
    categories.forEach(c => {
      m[c.name] = { "In-app": true, "Email": c.name !== "Mentions & replies", "Mobile push": c.name === "Mentions & replies" || c.name === "Monitoring alerts", "Slack": false };
    });
    return m;
  });

  return (
    <div>
      <PageHeader title="Notifications" description="Per-user preferences and tenant-wide notification templates." />
      <div className="space-y-5 p-6">
        <Tabs defaultValue="prefs">
          <TabsList><TabsTrigger value="prefs">My preferences</TabsTrigger><TabsTrigger value="templates">Tenant templates</TabsTrigger><TabsTrigger value="quiet">Quiet hours</TabsTrigger></TabsList>

          <TabsContent value="prefs" className="mt-4 space-y-4">
            <Card className="overflow-hidden">
              <div className="grid grid-cols-[2fr_repeat(4,_1fr)] border-b bg-surface px-4 py-2 text-xs font-medium text-muted-foreground">
                <div>Category</div>
                {channels.map(c => (
                  <div key={c} className="text-center inline-flex items-center justify-center gap-1">
                    {c === "In-app" && <Bell className="h-3 w-3" />}{c === "Email" && <Mail className="h-3 w-3" />}{c === "Mobile push" && <Smartphone className="h-3 w-3" />}{c === "Slack" && <MessageSquare className="h-3 w-3" />}
                    {c}
                  </div>
                ))}
              </div>
              <div className="divide-y">
                {categories.map(cat => (
                  <div key={cat.name} className="grid grid-cols-[2fr_repeat(4,_1fr)] items-center px-4 py-3">
                    <div><div className="text-sm font-medium">{cat.name}</div><div className="text-xs text-muted-foreground">{cat.desc}</div></div>
                    {channels.map(c => (
                      <div key={c} className="flex justify-center">
                        <Switch checked={matrix[cat.name]?.[c] ?? false} onCheckedChange={(v) => setMatrix(m => ({ ...m, [cat.name]: { ...m[cat.name], [c]: v } }))} />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-sm font-semibold">Daily digest</div>
              <p className="mt-0.5 text-xs text-muted-foreground">Bundle non-urgent notifications into a single email at a time of your choosing.</p>
              <div className="mt-3 flex items-center gap-3"><Switch defaultChecked /><span className="text-sm">Send daily digest at 09:00</span></div>
            </Card>
          </TabsContent>

          <TabsContent value="templates" className="mt-4">
            <Card className="overflow-hidden">
              <div className="border-b bg-surface px-4 py-3 text-sm font-semibold">Tenant notification templates</div>
              <div className="divide-y">
                {tenantTemplates.map(t => (
                  <div key={t.id} className="flex items-center justify-between px-4 py-3">
                    <div><div className="text-sm font-medium">{t.name}</div><div className="text-xs text-muted-foreground">Edited {t.lastEdited}</div></div>
                    <div className="flex items-center gap-2">
                      {t.channels.map(c => <Badge key={c} variant="outline" className="text-[10px]">{c}</Badge>)}
                      <Button size="sm" variant="outline">Edit</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="quiet" className="mt-4">
            <Card className="p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Moon className="h-4 w-4 text-primary" /> Quiet hours</div>
              <p className="text-xs text-muted-foreground">Mute non-urgent notifications outside working hours. Critical alerts always come through.</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-md border bg-surface p-3 text-sm"><div className="text-muted-foreground text-xs">Start</div><div className="font-semibold">19:00</div></div>
                <div className="rounded-md border bg-surface p-3 text-sm"><div className="text-muted-foreground text-xs">End</div><div className="font-semibold">08:30</div></div>
              </div>
              <div className="mt-3 flex items-center gap-3"><Switch defaultChecked /><span className="text-sm">Snooze on weekends</span></div>
              <div className="mt-2 flex items-center gap-3"><Switch /><span className="text-sm">Always allow critical monitoring alerts</span></div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
