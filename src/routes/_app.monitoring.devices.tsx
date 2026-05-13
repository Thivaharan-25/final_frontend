import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { devices } from "@/mock/phase2";
import { employees } from "@/mock/data";
import { StatusDot } from "@/components/onevo/SeverityBadge";
import { StatCard } from "@/components/onevo/StatCard";
import { Cpu, Wifi, AlertTriangle, Download } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const empMap = Object.fromEntries(employees.map(e => [e.id, e]));

export const Route = createFileRoute("/_app/monitoring/devices")({
  component: () => {
    const online = devices.filter(d=>d.status==="online").length;
    const needs = devices.filter(d=>d.status==="needs_update").length;
    const offline = devices.filter(d=>d.status==="offline").length;
    return (
      <div>
        <PageHeader title="Device tracking" description="Monitored corporate devices, agent status and resource utilisation."
          actions={<Button variant="outline" size="sm"><Download className="mr-1.5 h-3.5 w-3.5"/>Enrollment kit</Button>} />
        <div className="space-y-4 p-6">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <StatCard label="Total devices" value={devices.length} icon={Cpu} />
            <StatCard label="Online" value={online} icon={Wifi} accent="success" />
            <StatCard label="Needs update" value={needs} icon={AlertTriangle} accent="warning" />
            <StatCard label="Offline" value={offline} accent="destructive" icon={AlertTriangle} />
          </div>

          <Card className="p-0">
            <div className="border-b px-4 py-3 flex items-center justify-between"><div className="text-sm font-medium">Devices</div><Badge variant="outline" className="text-[10px]">{devices.length} total</Badge></div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Hostname</TableHead><TableHead>Owner</TableHead><TableHead>OS</TableHead>
                  <TableHead>Agent</TableHead><TableHead>Last seen</TableHead><TableHead>CPU</TableHead><TableHead>RAM</TableHead><TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {devices.map(d => (
                  <TableRow key={d.id}>
                    <TableCell className="font-mono text-xs">{d.hostname}</TableCell>
                    <TableCell className="text-sm">{empMap[d.employeeId]?.name}</TableCell>
                    <TableCell className="text-xs">{d.os}</TableCell>
                    <TableCell><Badge variant="outline" className={`text-[10px] ${d.agentVersion==="2.4.0"?"":"border-warning/40 text-warning bg-warning/10"}`}>v{d.agentVersion}</Badge></TableCell>
                    <TableCell className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(d.lastSeen),{addSuffix:true})}</TableCell>
                    <TableCell className="w-24"><Progress value={d.cpu} className="h-1.5" /></TableCell>
                    <TableCell className="w-24"><Progress value={d.ram} className="h-1.5" /></TableCell>
                    <TableCell><span className="inline-flex items-center gap-1.5 text-xs capitalize"><StatusDot status={d.status} />{d.status.replace("_"," ")}</span></TableCell>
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
