import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { monitoringAlerts } from "@/mock/phase2";
import { employees } from "@/mock/data";
import { SeverityBadge } from "@/components/onevo/SeverityBadge";
import { UserAvatar } from "@/components/onevo/Avatar";
import { ShieldAlert, Check, EyeOff } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";
import { useState } from "react";

const empMap = Object.fromEntries(employees.map(e => [e.id, e]));

export const Route = createFileRoute("/_app/monitoring/alerts")({
  component: () => {
    const [items, setItems] = useState(monitoringAlerts);
    const ack = (id: string) => { setItems(i => i.map(a => a.id===id?{...a,status:"ack" as const}:a)); toast.success("Alert acknowledged"); };
    const resolve = (id: string) => { setItems(i => i.map(a => a.id===id?{...a,status:"resolved" as const}:a)); toast.success("Alert resolved"); };
    const list = (status: string) => items.filter(a => status==="all" || a.status===status);
    return (
      <div>
        <PageHeader title="Exception alerts" description="Anomalies, policy violations and security events from the monitoring engine."
          actions={<><Button variant="outline" size="sm">Configure rules</Button><Button size="sm">Export CSV</Button></>} />
        <div className="p-6">
          <Tabs defaultValue="open">
            <TabsList>
              <TabsTrigger value="open">Open <Badge variant="outline" className="ml-1.5 text-[10px]">{list("open").length}</Badge></TabsTrigger>
              <TabsTrigger value="ack">Acknowledged</TabsTrigger>
              <TabsTrigger value="resolved">Resolved</TabsTrigger>
              <TabsTrigger value="all">All</TabsTrigger>
            </TabsList>
            {["open","ack","resolved","all"].map(s => (
              <TabsContent key={s} value={s} className="mt-4 space-y-2">
                {list(s).length === 0 ? (
                  <Card className="p-12 text-center text-sm text-muted-foreground">No alerts in this state — nice and quiet 🎉</Card>
                ) : list(s).map(a => {
                  const emp = empMap[a.employeeId];
                  return (
                    <Card key={a.id} className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="grid h-9 w-9 place-items-center rounded-md bg-muted"><ShieldAlert className="h-4 w-4 text-muted-foreground" /></div>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <div className="text-sm font-medium">{a.title}</div>
                            <SeverityBadge severity={a.severity} />
                            <Badge variant="outline" className="text-[10px] capitalize">{a.category}</Badge>
                          </div>
                          <div className="mt-1 text-xs text-muted-foreground">{a.detail}</div>
                          <div className="mt-2 flex items-center gap-2 text-xs">
                            {emp && <><UserAvatar name={emp.name} color={emp.avatarColor} size={20} /><span>{emp.name}</span></>}
                            <span className="text-muted-foreground">· {formatDistanceToNow(new Date(a.at),{addSuffix:true})}</span>
                          </div>
                        </div>
                        {a.status === "open" && (
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={()=>ack(a.id)}><EyeOff className="mr-1.5 h-3.5 w-3.5"/>Acknowledge</Button>
                            <Button size="sm" onClick={()=>resolve(a.id)}><Check className="mr-1.5 h-3.5 w-3.5"/>Resolve</Button>
                          </div>
                        )}
                        {a.status === "ack" && <Button size="sm" onClick={()=>resolve(a.id)}><Check className="mr-1.5 h-3.5 w-3.5"/>Resolve</Button>}
                      </div>
                    </Card>
                  );
                })}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    );
  },
});
