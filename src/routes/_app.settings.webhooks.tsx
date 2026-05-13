import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { webhooks, webhookDeliveries } from "@/mock/phase2";
import { Plus, AlertTriangle, CheckCircle2 } from "lucide-react";
import { formatDistanceToNow, format } from "date-fns";

export const Route = createFileRoute("/_app/settings/webhooks")({
  component: () => (
    <div>
      <PageHeader title="Webhooks" description="HTTP callbacks for events in your tenant."
        actions={<Button size="sm"><Plus className="mr-1.5 h-3.5 w-3.5"/>Add webhook</Button>} />
      <div className="space-y-4 p-6">
        <div className="grid gap-3 md:grid-cols-3">
          {webhooks.map(w => (
            <Card key={w.id} className="p-4">
              <div className="flex items-start justify-between"><div className="font-mono text-xs truncate">{w.url}</div>
                {w.status==="active" ? <Badge variant="outline" className="bg-success/10 text-success border-success/30 text-[10px]"><CheckCircle2 className="mr-1 h-3 w-3"/>Active</Badge>
                  : <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/30 text-[10px]"><AlertTriangle className="mr-1 h-3 w-3"/>Failing</Badge>}
              </div>
              <div className="mt-2 flex flex-wrap gap-1">{w.events.map(e=><Badge key={e} variant="outline" className="text-[10px] font-mono">{e}</Badge>)}</div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded bg-muted/40 p-2"><div className="text-muted-foreground">Last delivery</div><div className="font-medium">{formatDistanceToNow(new Date(w.lastDelivery),{addSuffix:true})}</div></div>
                <div className="rounded bg-muted/40 p-2"><div className="text-muted-foreground">Success rate</div><div className={`font-medium ${w.successRate<80?"text-destructive":""}`}>{w.successRate}%</div></div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-0">
          <div className="border-b px-4 py-3 text-sm font-medium">Delivery logs</div>
          <Table>
            <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Event</TableHead><TableHead>Webhook</TableHead><TableHead>Status</TableHead><TableHead>Code</TableHead><TableHead>Duration</TableHead><TableHead>Time</TableHead></TableRow></TableHeader>
            <TableBody>
              {webhookDeliveries.map(d => (
                <TableRow key={d.id}>
                  <TableCell className="font-mono text-xs">{d.id}</TableCell>
                  <TableCell className="font-mono text-xs">{d.event}</TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">{d.webhookId}</TableCell>
                  <TableCell><Badge variant="outline" className={d.status==="delivered"?"bg-success/10 text-success border-success/30 text-[10px]":"bg-destructive/10 text-destructive border-destructive/30 text-[10px]"}>{d.status}</Badge></TableCell>
                  <TableCell className={`font-mono text-xs ${d.code>=400?"text-destructive":""}`}>{d.code}</TableCell>
                  <TableCell className="text-xs tabular-nums">{d.durationMs}ms</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{format(new Date(d.at),"HH:mm")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  ),
});
