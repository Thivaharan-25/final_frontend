import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { workflows } from "@/mock/phase2";
import { StatCard } from "@/components/onevo/StatCard";
import { Workflow, Plus, Clock, Activity, Pause, FileText } from "lucide-react";

const statusCfg: Record<string, string> = {
  active: "bg-success/10 text-success border-success/30",
  draft: "bg-muted text-muted-foreground",
  paused: "bg-warning/10 text-warning border-warning/30",
};

export const Route = createFileRoute("/_app/workflows/")({
  component: () => (
    <div>
      <PageHeader title="Workflow automation" description="Approval flows, escalations and SLAs across HR, Finance and IT."
        actions={<><Button variant="outline" size="sm"><FileText className="mr-1.5 h-3.5 w-3.5"/>Templates</Button><Link to="/workflows/builder"><Button size="sm"><Plus className="mr-1.5 h-3.5 w-3.5"/>New workflow</Button></Link></>} />
      <div className="space-y-4 p-6">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="Active workflows" value={workflows.filter(w=>w.status==="active").length} icon={Workflow} />
          <StatCard label="Runs (30d)" value={workflows.reduce((a,w)=>a+w.runs30d,0)} icon={Activity} delta={14} />
          <StatCard label="Avg cycle time" value="6h 12m" icon={Clock} delta={-8} />
          <StatCard label="SLA breaches" value="3" accent="warning" icon={Pause} />
        </div>

        <Card className="p-0">
          <div className="border-b px-4 py-3 text-sm font-medium">All workflows</div>
          <Table>
            <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Trigger</TableHead><TableHead>Steps</TableHead><TableHead>Owner</TableHead><TableHead>Runs (30d)</TableHead><TableHead>Avg time</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
            <TableBody>
              {workflows.map(w => (
                <TableRow key={w.id} className="cursor-pointer hover:bg-muted/40">
                  <TableCell className="font-medium"><Link to="/workflows/$id" params={{id:w.id}} className="hover:underline">{w.name}</Link></TableCell>
                  <TableCell className="text-xs text-muted-foreground">{w.trigger}</TableCell>
                  <TableCell className="tabular-nums">{w.steps}</TableCell>
                  <TableCell><Badge variant="outline" className="text-[10px]">{w.owner}</Badge></TableCell>
                  <TableCell className="tabular-nums">{w.runs30d}</TableCell>
                  <TableCell className="text-xs">{w.avgTime}</TableCell>
                  <TableCell><Badge variant="outline" className={`text-[10px] capitalize ${statusCfg[w.status]}`}>{w.status}</Badge></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  ),
});
