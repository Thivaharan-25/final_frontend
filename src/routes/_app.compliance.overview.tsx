import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { StatCard } from "@/components/onevo/StatCard";
import { ShieldCheck, FileSearch, Scale, FileText, Activity, AlertTriangle } from "lucide-react";
import { auditLogs, legalHolds, gdprRequests } from "@/mock/phase2";

export const Route = createFileRoute("/_app/compliance/overview")({
  component: () => (
    <div>
      <PageHeader title="Compliance overview" description="GDPR, SOC 2, ISO 27001 posture for Acme Corp."
        actions={<><Badge variant="outline" className="bg-muted text-muted-foreground">Compliance module · Locked</Badge><Button size="sm">Upgrade</Button></>} />
      <div className="space-y-5 p-6">
        <Card className="border-warning/40 bg-warning/5 p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-warning mt-0.5" />
          <div className="flex-1">
            <div className="text-sm font-medium">Compliance is locked on the Growth plan</div>
            <div className="text-xs text-muted-foreground">You're seeing a preview. Upgrade to Scale for full audit, retention, GDPR and legal hold workflows.</div>
          </div>
          <Button size="sm">View plans</Button>
        </Card>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="Audit events (30d)" value={auditLogs.length*40} icon={Activity} />
          <StatCard label="Open GDPR requests" value={gdprRequests.filter(g=>g.status!=="completed").length} icon={FileText} accent="warning" />
          <StatCard label="Active legal holds" value={legalHolds.filter(l=>l.status==="active").length} icon={Scale} />
          <StatCard label="Compliance score" value="94" hint="of 100" icon={ShieldCheck} accent="success" />
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {[
            { icon: ShieldCheck, title: "GDPR", body: "Data subject rights, lawful basis, consent ledger.", status: "Compliant" },
            { icon: ShieldCheck, title: "SOC 2 Type II", body: "Annual audit completed Q1 2026.", status: "Compliant" },
            { icon: ShieldCheck, title: "ISO 27001", body: "Certified · renewal due Aug 2026.", status: "Compliant" },
          ].map(c=>(
            <Card key={c.title} className="p-4">
              <div className="flex items-center justify-between"><div className="grid h-9 w-9 place-items-center rounded-md bg-success/10 text-success"><c.icon className="h-4 w-4"/></div><Badge variant="outline" className="bg-success/10 text-success border-success/30 text-[10px]">{c.status}</Badge></div>
              <div className="mt-3 text-sm font-medium">{c.title}</div>
              <div className="mt-1 text-xs text-muted-foreground">{c.body}</div>
            </Card>
          ))}
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <Link to="/compliance/audit"><Card className="p-4 hover:border-primary cursor-pointer"><FileSearch className="h-5 w-5 text-primary"/><div className="mt-2 text-sm font-medium">Audit log</div><div className="text-xs text-muted-foreground">All privileged actions, immutable.</div></Card></Link>
          <Link to="/compliance/retention"><Card className="p-4 hover:border-primary cursor-pointer"><FileText className="h-5 w-5 text-primary"/><div className="mt-2 text-sm font-medium">Retention</div><div className="text-xs text-muted-foreground">Per-domain retention policies.</div></Card></Link>
          <Link to="/compliance/legal-hold"><Card className="p-4 hover:border-primary cursor-pointer"><Scale className="h-5 w-5 text-primary"/><div className="mt-2 text-sm font-medium">Legal hold</div><div className="text-xs text-muted-foreground">Preserve data for litigation.</div></Card></Link>
        </div>
      </div>
    </div>
  ),
});
