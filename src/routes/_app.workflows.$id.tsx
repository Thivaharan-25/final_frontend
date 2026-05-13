import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { workflowInstance, resolverLabels } from "@/mock/phase2";
import { employees } from "@/mock/data";
import { UserAvatar } from "@/components/onevo/Avatar";
import { Check, Clock, ArrowRight, MessageSquare } from "lucide-react";
import { format } from "date-fns";

const empMap = Object.fromEntries(employees.map(e => [e.id, e]));

export const Route = createFileRoute("/_app/workflows/$id")({
  component: () => {
    const w = workflowInstance;
    const requester = empMap[w.requesterId];
    return (
      <div>
        <PageHeader title={`${w.workflowName} · ${w.id}`} description={w.subject}
          actions={<><Link to="/workflows"><Button variant="outline" size="sm">Back</Button></Link><Button size="sm">Approve next step</Button></>} />
        <div className="grid gap-4 p-6 lg:grid-cols-[1fr_320px]">
          <Card className="p-5">
            <div className="mb-4 flex items-center gap-3">
              <UserAvatar name={requester.name} color={requester.avatarColor} size={36} />
              <div><div className="text-sm font-medium">{requester.name}</div><div className="text-xs text-muted-foreground">Requested {format(new Date(w.startedAt),"MMM d, yyyy 'at' HH:mm")}</div></div>
              <Badge className="ml-auto bg-warning/10 text-warning border-warning/30" variant="outline">In progress</Badge>
            </div>

            <div className="text-sm font-medium mb-3">Approval timeline</div>
            <div className="space-y-0">
              {w.steps.map((s, i) => {
                const approver = s.approverId ? empMap[s.approverId] : null;
                const stateCfg = s.status==="completed" ? { color:"bg-success text-success-foreground", icon:Check, label:"Approved" }
                  : s.status==="active" ? { color:"bg-primary text-primary-foreground animate-pulse", icon:Clock, label:"Awaiting approval" }
                  : { color:"bg-muted text-muted-foreground", icon:Clock, label:"Pending" };
                const Icon = stateCfg.icon;
                return (
                  <div key={s.order} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${stateCfg.color}`}><Icon className="h-4 w-4" /></div>
                      {i < w.steps.length-1 && <div className="my-1 w-0.5 flex-1 bg-border" />}
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center gap-2"><div className="text-sm font-medium">Step {s.order}: {s.title}</div><Badge variant="outline" className="text-[10px]">{stateCfg.label}</Badge></div>
                      <div className="mt-1 text-xs text-muted-foreground">Resolver: <span className="font-medium">{resolverLabels[s.resolver]}</span> {s.resolverDetail && `· ${s.resolverDetail}`} · SLA {s.slaHours}h</div>
                      {approver && (
                        <div className="mt-2 flex items-center gap-2 text-xs">
                          <UserAvatar name={approver.name} color={approver.avatarColor} size={20} />
                          <span className="font-medium">{approver.name}</span>
                          {s.at && <span className="text-muted-foreground">· {format(new Date(s.at),"MMM d HH:mm")}</span>}
                        </div>
                      )}
                      {s.comment && (
                        <div className="mt-2 flex gap-2 rounded-md border bg-muted/30 p-2 text-xs"><MessageSquare className="mt-0.5 h-3.5 w-3.5 text-muted-foreground"/>{s.comment}</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <div className="space-y-4">
            <Card className="p-4">
              <div className="text-sm font-medium">Escalation</div>
              <div className="mt-2 text-xs text-muted-foreground">If step 2 is not resolved within 24h, will escalate to <span className="font-medium text-foreground">Department head</span>.</div>
              <div className="mt-3 text-xs">SLA remaining: <span className="font-medium text-warning">19h 42m</span></div>
            </Card>
            <Card className="p-4">
              <div className="text-sm font-medium">Audit trail</div>
              <div className="mt-2 space-y-2 text-xs text-muted-foreground">
                <div className="flex gap-2"><ArrowRight className="h-3 w-3 mt-0.5"/>Submitted by {requester.name}</div>
                <div className="flex gap-2"><Check className="h-3 w-3 mt-0.5 text-success"/>Manager approved</div>
                <div className="flex gap-2"><Clock className="h-3 w-3 mt-0.5"/>Awaiting Dept Head</div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  },
});
