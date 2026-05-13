import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { exportLogs } from "@/mock/phase2";
import { Download } from "lucide-react";
import { format } from "date-fns";

export const Route = createFileRoute("/_app/compliance/exports")({
  component: () => (
    <div>
      <PageHeader title="Export logs" description="Every data export from this tenant — audited and downloadable for 30 days." />
      <div className="p-6">
        <Card className="p-0">
          <Table>
            <TableHeader><TableRow><TableHead>Time</TableHead><TableHead>Actor</TableHead><TableHead>Scope</TableHead><TableHead>Format</TableHead><TableHead>Size</TableHead><TableHead>Status</TableHead><TableHead></TableHead></TableRow></TableHeader>
            <TableBody>
              {exportLogs.map(e => (
                <TableRow key={e.id}>
                  <TableCell className="text-xs tabular-nums">{format(new Date(e.at),"MMM d HH:mm")}</TableCell>
                  <TableCell className="text-sm">{e.actor}</TableCell>
                  <TableCell className="text-xs">{e.scope}</TableCell>
                  <TableCell><Badge variant="outline" className="text-[10px]">{e.format}</Badge></TableCell>
                  <TableCell className="text-xs tabular-nums">{e.size}</TableCell>
                  <TableCell><Badge variant="outline" className={e.status==="completed"?"bg-success/10 text-success border-success/30 text-[10px]":"bg-warning/10 text-warning border-warning/30 text-[10px]"}>{e.status.replace("_"," ")}</Badge></TableCell>
                  <TableCell className="text-right">{e.status==="completed" && <Button size="sm" variant="ghost"><Download className="h-3.5 w-3.5"/></Button>}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  ),
});
