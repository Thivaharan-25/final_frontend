import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { legalHolds } from "@/mock/phase2";
import { Scale, Plus } from "lucide-react";

export const Route = createFileRoute("/_app/compliance/legal-hold")({
  component: () => (
    <div>
      <PageHeader title="Legal hold" description="Preserve data for ongoing litigation or investigation."
        actions={<Button size="sm"><Plus className="mr-1.5 h-3.5 w-3.5"/>Create hold</Button>} />
      <div className="grid gap-3 p-6 md:grid-cols-2">
        {legalHolds.map(h => (
          <Card key={h.id} className="p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3"><div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary"><Scale className="h-4 w-4"/></div>
                <div><div className="text-sm font-medium">{h.subject}</div><div className="text-xs text-muted-foreground">{h.id} · created {h.at} by {h.createdBy}</div></div>
              </div>
              <Badge variant="outline" className={h.status==="active"?"bg-warning/10 text-warning border-warning/30 text-[10px]":"text-[10px]"}>{h.status}</Badge>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded bg-muted/40 p-2"><div className="text-muted-foreground">Custodians</div><div className="font-medium">{h.custodians}</div></div>
              <div className="rounded bg-muted/40 p-2"><div className="text-muted-foreground">Scope</div><div className="font-medium">{h.scope}</div></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  ),
});
