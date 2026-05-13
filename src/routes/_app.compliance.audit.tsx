import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { auditLogs } from "@/mock/phase2";
import { employees } from "@/mock/data";
import { SeverityBadge } from "@/components/onevo/SeverityBadge";
import { Search, Download } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";

const empMap = Object.fromEntries(employees.map(e => [e.id, e]));

export const Route = createFileRoute("/_app/compliance/audit")({
  component: () => {
    const [q, setQ] = useState("");
    const [mod, setMod] = useState("all");
    const [sev, setSev] = useState("all");
    const filtered = auditLogs.filter(a =>
      (mod==="all"||a.module===mod) && (sev==="all"||a.severity===sev) &&
      (!q || a.event.includes(q) || empMap[a.actorId]?.name.toLowerCase().includes(q.toLowerCase()))
    );
    return (
      <div>
        <PageHeader title="Audit log" description="Immutable, tamper-evident log of every privileged action across this tenant."
          actions={<Button variant="outline" size="sm"><Download className="mr-1.5 h-3.5 w-3.5"/>Export CSV</Button>} />
        <div className="space-y-4 p-6">
          <Card className="p-3">
            <div className="grid gap-2 md:grid-cols-[1fr_auto_auto_auto]">
              <div className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" /><Input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by user or event…" className="pl-9 h-9" /></div>
              <Select value={mod} onValueChange={setMod}><SelectTrigger className="w-36 h-9"><SelectValue/></SelectTrigger><SelectContent>
                <SelectItem value="all">All modules</SelectItem><SelectItem value="HR">HR</SelectItem><SelectItem value="Auth">Auth</SelectItem>
                <SelectItem value="Settings">Settings</SelectItem><SelectItem value="Monitoring">Monitoring</SelectItem><SelectItem value="Work">Work</SelectItem>
              </SelectContent></Select>
              <Select value={sev} onValueChange={setSev}><SelectTrigger className="w-36 h-9"><SelectValue/></SelectTrigger><SelectContent>
                <SelectItem value="all">All severity</SelectItem><SelectItem value="info">Info</SelectItem>
                <SelectItem value="medium">Medium</SelectItem><SelectItem value="high">High</SelectItem><SelectItem value="critical">Critical</SelectItem>
              </SelectContent></Select>
              <Select defaultValue="7d"><SelectTrigger className="w-32 h-9"><SelectValue/></SelectTrigger><SelectContent>
                <SelectItem value="24h">Last 24h</SelectItem><SelectItem value="7d">Last 7 days</SelectItem><SelectItem value="30d">Last 30 days</SelectItem>
              </SelectContent></Select>
            </div>
          </Card>

          <Card className="p-0">
            <Table>
              <TableHeader><TableRow><TableHead>Time</TableHead><TableHead>Actor</TableHead><TableHead>Module</TableHead><TableHead>Event</TableHead><TableHead>Severity</TableHead><TableHead>IP</TableHead></TableRow></TableHeader>
              <TableBody>
                {filtered.slice(0,40).map(a => (
                  <TableRow key={a.id}>
                    <TableCell className="text-xs tabular-nums">{format(new Date(a.at),"MMM d HH:mm")}</TableCell>
                    <TableCell className="text-sm">{empMap[a.actorId]?.name}</TableCell>
                    <TableCell><span className="rounded bg-muted px-2 py-0.5 text-[10px] font-medium">{a.module}</span></TableCell>
                    <TableCell className="font-mono text-xs">{a.event}</TableCell>
                    <TableCell><SeverityBadge severity={a.severity} /></TableCell>
                    <TableCell className="font-mono text-xs text-muted-foreground">{a.ip}</TableCell>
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
