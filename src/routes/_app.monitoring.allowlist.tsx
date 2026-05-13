import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { appAllowlist } from "@/mock/phase2";
import { Plus, Search } from "lucide-react";

const actionColor: Record<string, string> = {
  allow: "bg-success/10 text-success border-success/30",
  block: "bg-destructive/10 text-destructive border-destructive/30",
  warn: "bg-warning/10 text-warning border-warning/30",
};

export const Route = createFileRoute("/_app/monitoring/allowlist")({
  component: () => (
    <div>
      <PageHeader title="App allowlist" description="Categorize apps as productive, distracting or blocked. Affects scoring and policy enforcement."
        actions={<Button size="sm"><Plus className="mr-1.5 h-3.5 w-3.5"/>Add app</Button>} />
      <div className="space-y-4 p-6">
        <Card className="p-0">
          <div className="border-b p-3">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Search apps…" className="pl-9 h-9" />
            </div>
          </div>
          <Table>
            <TableHeader>
              <TableRow><TableHead>Application</TableHead><TableHead>Category</TableHead><TableHead>Action</TableHead><TableHead></TableHead></TableRow>
            </TableHeader>
            <TableBody>
              {appAllowlist.map(a => (
                <TableRow key={a.app}>
                  <TableCell className="font-medium">{a.app}</TableCell>
                  <TableCell><Badge variant="outline" className="text-[10px] capitalize">{a.category}</Badge></TableCell>
                  <TableCell><Badge variant="outline" className={`text-[10px] uppercase ${actionColor[a.action]}`}>{a.action}</Badge></TableCell>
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
