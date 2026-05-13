import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { devices, monitoringKpis } from "@/mock/phase2";
import { employees } from "@/mock/data";
import { StatCard } from "@/components/onevo/StatCard";
import { StatusDot } from "@/components/onevo/SeverityBadge";
import { Cpu, Wifi, AlertTriangle, RefreshCw } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const empMap = Object.fromEntries(employees.map(e => [e.id, e]));

export const Route = createFileRoute("/_app/monitoring/agents")({
  component: () => {
    const needsUpdate = devices.filter(d=>d.agentVersion!=="2.4.0");
    const offline = devices.filter(d=>d.status!=="online");
    return (
      <div>
        <PageHeader title="Agent health" description="Health and version of the ONEVO monitoring agent across all enrolled devices."
          actions={<Button variant="outline" size="sm"><RefreshCw className="mr-1.5 h-3.5 w-3.5"/>Push update</Button>} />
        <div className="space-y-4 p-6">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard label="Online agents" value={`${monitoringKpis.agentsOnline}/${monitoringKpis.agentsTotal}`} icon={Wifi} accent="success" />
            <StatCard label="Latest version" value="v2.4.0" hint={`${devices.filter(d=>d.agentVersion==="2.4.0").length} on latest`} icon={Cpu} />
            <StatCard label="Outdated" value={needsUpdate.length} accent="warning" icon={AlertTriangle} />
            <StatCard label="Offline > 1h" value={offline.length} accent="destructive" icon={AlertTriangle} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="p-4">
              <div className="text-sm font-medium">Version distribution</div>
              <div className="mt-3 space-y-3">
                <div>
                  <div className="flex justify-between text-xs"><span>v2.4.0 (latest)</span><span className="tabular-nums">{devices.filter(d=>d.agentVersion==="2.4.0").length}</span></div>
                  <Progress value={(devices.filter(d=>d.agentVersion==="2.4.0").length/devices.length)*100} className="h-2 mt-1" />
                </div>
                <div>
                  <div className="flex justify-between text-xs"><span>v2.3.1</span><span className="tabular-nums">{needsUpdate.length}</span></div>
                  <Progress value={(needsUpdate.length/devices.length)*100} className="h-2 mt-1 [&>div]:bg-warning" />
                </div>
              </div>
            </Card>
            <Card className="p-4">
              <div className="text-sm font-medium">Recent agent events</div>
              <div className="mt-3 space-y-2 text-xs">
                {[
                  { t: "Agent updated", emp: "Liam Smith", d: "DEV-1004 → v2.4.0", at: "12m ago", ok: true },
                  { t: "Agent reconnected", emp: "Mei Lin", d: "Network restored", at: "1h ago", ok: true },
                  { t: "Agent uninstalled", emp: "Diego Garcia", d: "DEV-1018 — flagged", at: "3h ago", ok: false },
                  { t: "Heartbeat missed", emp: "Sofia Lopez", d: "DEV-1011 — investigating", at: "5h ago", ok: false },
                ].map((x,i)=>(
                  <div key={i} className="flex items-center justify-between border-b py-1.5 last:border-0">
                    <div><div className="font-medium">{x.t}</div><div className="text-muted-foreground">{x.emp} · {x.d}</div></div>
                    <Badge variant="outline" className={x.ok?"text-success bg-success/10 border-success/30 text-[10px]":"text-destructive bg-destructive/10 border-destructive/30 text-[10px]"}>{x.at}</Badge>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card className="p-0">
            <div className="border-b px-4 py-3 text-sm font-medium">Agents needing attention</div>
            <Table>
              <TableHeader><TableRow><TableHead>Device</TableHead><TableHead>Owner</TableHead><TableHead>Version</TableHead><TableHead>Last seen</TableHead><TableHead>Status</TableHead><TableHead></TableHead></TableRow></TableHeader>
              <TableBody>
                {[...needsUpdate, ...offline].slice(0, 10).map(d => (
                  <TableRow key={d.id}>
                    <TableCell className="font-mono text-xs">{d.hostname}</TableCell>
                    <TableCell className="text-sm">{empMap[d.employeeId]?.name}</TableCell>
                    <TableCell><Badge variant="outline" className={d.agentVersion==="2.4.0"?"":"border-warning/40 text-warning bg-warning/10"}>v{d.agentVersion}</Badge></TableCell>
                    <TableCell className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(d.lastSeen),{addSuffix:true})}</TableCell>
                    <TableCell><span className="inline-flex items-center gap-1.5 text-xs capitalize"><StatusDot status={d.status}/>{d.status.replace("_"," ")}</span></TableCell>
                    <TableCell className="text-right"><Button size="sm" variant="outline">Resolve</Button></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    );
  },
});
