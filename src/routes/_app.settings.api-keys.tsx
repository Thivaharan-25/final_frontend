import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { apiKeys } from "@/mock/phase2";
import { Plus, Copy, Trash2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/settings/api-keys")({
  component: () => (
    <div>
      <PageHeader title="API keys" description="Programmatic access to the ONEVO API. Treat keys like passwords."
        actions={<Button size="sm" onClick={()=>toast.success("Key created — copy now, you won't see it again")}><Plus className="mr-1.5 h-3.5 w-3.5"/>Create key</Button>} />
      <div className="p-6">
        <Card className="p-0">
          <Table>
            <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Key prefix</TableHead><TableHead>Scopes</TableHead><TableHead>Created</TableHead><TableHead>Last used</TableHead><TableHead></TableHead></TableRow></TableHeader>
            <TableBody>
              {apiKeys.map(k => (
                <TableRow key={k.id}>
                  <TableCell className="font-medium">{k.name}</TableCell>
                  <TableCell className="font-mono text-xs">{k.id}_••••</TableCell>
                  <TableCell><div className="flex flex-wrap gap-1">{k.scopes.map(s=><Badge key={s} variant="outline" className="text-[10px] font-mono">{s}</Badge>)}</div></TableCell>
                  <TableCell className="text-xs">{k.created}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{formatDistanceToNow(new Date(k.lastUsed),{addSuffix:true})}</TableCell>
                  <TableCell className="text-right space-x-1">
                    <Button size="icon" variant="ghost" onClick={()=>toast.success("Key copied")}><Copy className="h-3.5 w-3.5"/></Button>
                    <Button size="icon" variant="ghost" className="text-destructive"><Trash2 className="h-3.5 w-3.5"/></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  ),
});
