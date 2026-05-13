import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { policyOverrides } from "@/mock/phase2";
import { employees } from "@/mock/data";
import { UserAvatar } from "@/components/onevo/Avatar";
import { Plus, ShieldCheck, ShieldOff } from "lucide-react";

const empMap = Object.fromEntries(employees.map(e => [e.id, e]));

export const Route = createFileRoute("/_app/monitoring/overrides")({
  component: () => (
    <div>
      <PageHeader title="Per-employee policy overrides" description="Override the tenant default for specific employees — leadership, contractors, leave, etc."
        actions={<Button size="sm"><Plus className="mr-1.5 h-3.5 w-3.5"/>Add override</Button>} />
      <div className="grid gap-4 p-6 md:grid-cols-2">
        {policyOverrides.map(o => {
          const e = empMap[o.employeeId];
          return (
            <Card key={o.employeeId} className="p-4">
              <div className="flex items-start gap-3">
                <UserAvatar name={e.name} color={e.avatarColor} size={40} />
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <div className="text-sm font-medium">{e.name}</div>
                    <Badge variant="outline" className="text-[10px]">{e.title}</Badge>
                  </div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{o.reason}</div>
                </div>
                <Button variant="ghost" size="sm">Edit</Button>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                <Setting on={o.screenshots} label="Screenshots" />
                <Setting on={o.urlTracking} label="URL tracking" />
                <Setting on={o.idle} label="Idle" />
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  ),
});

function Setting({ on, label }: { on: boolean; label: string }) {
  return (
    <div className={`rounded-md border p-2 text-center text-xs ${on?"bg-success/5 border-success/20":"bg-muted/50 border-border"}`}>
      {on ? <ShieldCheck className="mx-auto mb-1 h-4 w-4 text-success" /> : <ShieldOff className="mx-auto mb-1 h-4 w-4 text-muted-foreground" />}
      <div className="font-medium">{label}</div>
      <div className="text-muted-foreground">{on?"on":"off"}</div>
    </div>
  );
}
