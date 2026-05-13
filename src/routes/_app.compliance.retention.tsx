import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { retentionPolicies } from "@/mock/phase2";
import { Lock } from "lucide-react";

export const Route = createFileRoute("/_app/compliance/retention")({
  component: () => (
    <div>
      <PageHeader title="Retention policies" description="How long each data domain is retained before automatic deletion."
        actions={<Button size="sm">Edit policies</Button>} />
      <div className="p-6">
        <Card className="p-0">
          <Table>
            <TableHeader><TableRow><TableHead>Data domain</TableHead><TableHead>Retention</TableHead><TableHead>Encryption</TableHead><TableHead></TableHead></TableRow></TableHeader>
            <TableBody>
              {retentionPolicies.map(p => (
                <TableRow key={p.domain}>
                  <TableCell className="font-medium">{p.domain}</TableCell>
                  <TableCell>{p.days >= 365 ? `${Math.round(p.days/365)} year${p.days>=730?"s":""}` : `${p.days} days`}</TableCell>
                  <TableCell><Badge variant="outline" className="bg-success/10 text-success border-success/30 text-[10px]"><Lock className="mr-1 h-3 w-3"/>AES-256</Badge></TableCell>
                  <TableCell className="text-right"><Button variant="ghost" size="sm">Edit</Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  ),
});
