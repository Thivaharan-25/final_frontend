import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { gdprRequests } from "@/mock/phase2";
import { employees } from "@/mock/data";
import { Plus, Download } from "lucide-react";

const empMap = Object.fromEntries(employees.map(e => [e.id, e]));
const statusCfg: Record<string, string> = {
  completed: "bg-success/10 text-success border-success/30",
  in_review: "bg-warning/10 text-warning border-warning/30",
};

export const Route = createFileRoute("/_app/compliance/gdpr")({
  component: () => (
    <div>
      <PageHeader title="GDPR / Data subject requests" description="Export, delete or rectify employee data on request."
        actions={<Button size="sm"><Plus className="mr-1.5 h-3.5 w-3.5"/>New request</Button>} />
      <div className="p-6">
        <Card className="p-0">
          <Table>
            <TableHeader><TableRow><TableHead>Request</TableHead><TableHead>Type</TableHead><TableHead>Subject</TableHead><TableHead>Date</TableHead><TableHead>Size</TableHead><TableHead>Status</TableHead><TableHead></TableHead></TableRow></TableHeader>
            <TableBody>
              {gdprRequests.map(r => (
                <TableRow key={r.id}>
                  <TableCell className="font-mono text-xs">{r.id}</TableCell>
                  <TableCell><Badge variant="outline" className="text-[10px]">{r.type}</Badge></TableCell>
                  <TableCell className="text-sm">{empMap[r.subjectId]?.name ?? r.subjectId}</TableCell>
                  <TableCell className="text-xs">{r.at}</TableCell>
                  <TableCell className="text-xs tabular-nums">{r.sizeMb} MB</TableCell>
                  <TableCell><Badge variant="outline" className={`text-[10px] capitalize ${statusCfg[r.status]??""}`}>{r.status.replace("_"," ")}</Badge></TableCell>
                  <TableCell className="text-right">{r.status==="completed" && <Button size="sm" variant="outline"><Download className="mr-1 h-3 w-3"/>Bundle</Button>}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  ),
});
