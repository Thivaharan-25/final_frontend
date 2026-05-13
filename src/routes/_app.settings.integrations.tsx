import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { integrations } from "@/mock/phase2";
import { CheckCircle2, AlertTriangle, Plug, KeyRound, Webhook } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export const Route = createFileRoute("/_app/settings/integrations")({
  component: () => (
    <div>
      <PageHeader title="Integrations" description="Connect ONEVO to your existing tools and services." />
      <div className="space-y-5 p-6">
        <div className="grid gap-3 md:grid-cols-3">
          <Link to="/settings/api-keys"><Card className="p-4 hover:border-primary cursor-pointer"><KeyRound className="h-5 w-5 text-primary"/><div className="mt-2 text-sm font-medium">API keys</div><div className="text-xs text-muted-foreground">3 active keys</div></Card></Link>
          <Link to="/settings/webhooks"><Card className="p-4 hover:border-primary cursor-pointer"><Webhook className="h-5 w-5 text-primary"/><div className="mt-2 text-sm font-medium">Webhooks</div><div className="text-xs text-muted-foreground">3 endpoints · 1 failing</div></Card></Link>
          <Card className="p-4"><Plug className="h-5 w-5 text-primary"/><div className="mt-2 text-sm font-medium">Marketplace</div><div className="text-xs text-muted-foreground">Browse 80+ integrations</div></Card>
        </div>

        <div>
          <div className="mb-3 text-sm font-medium">Connected services</div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {integrations.map(i => (
              <Card key={i.key} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-md text-white text-xs font-bold" style={{ background: i.iconBg }}>{i.name.charAt(0)}</div>
                    <div><div className="text-sm font-medium">{i.name}</div><div className="text-xs text-muted-foreground">{i.category}</div></div>
                  </div>
                  {i.status==="connected" && <Badge variant="outline" className="bg-success/10 text-success border-success/30 text-[10px]"><CheckCircle2 className="mr-1 h-3 w-3"/>Connected</Badge>}
                  {i.status==="error" && <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30 text-[10px]"><AlertTriangle className="mr-1 h-3 w-3"/>Error</Badge>}
                  {i.status==="disconnected" && <Badge variant="outline" className="text-[10px]">Disconnected</Badge>}
                </div>
                <div className="mt-2 text-xs text-muted-foreground">{i.description}</div>
                {i.lastSync && (
                  <div className="mt-3 rounded-md bg-muted/40 p-2 text-xs">
                    <div className="text-muted-foreground">Last sync · {formatDistanceToNow(new Date(i.lastSync),{addSuffix:true})}</div>
                    <div className={i.status==="error"?"font-medium text-destructive mt-0.5":"font-medium mt-0.5"}>{i.lastSyncResult}</div>
                  </div>
                )}
                <div className="mt-3 flex gap-2">
                  {i.status==="connected" && <><Button size="sm" variant="outline" className="flex-1">Configure</Button><Button size="sm" variant="ghost" className="text-destructive">Disconnect</Button></>}
                  {i.status==="error" && <Button size="sm" className="flex-1">Reconnect</Button>}
                  {i.status==="disconnected" && <Button size="sm" className="flex-1">Connect</Button>}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  ),
});
