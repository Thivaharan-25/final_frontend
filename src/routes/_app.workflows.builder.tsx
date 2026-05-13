import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { resolverLabels } from "@/mock/phase2";
import type { ResolverType } from "@/mock/phase2";
import { Plus, Trash2, ArrowDown, Save, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface Step { id: string; title: string; resolver: ResolverType; sla: number; }

export const Route = createFileRoute("/_app/workflows/builder")({
  component: () => {
    const [steps, setSteps] = useState<Step[]>([
      { id: "s1", title: "Reporting manager approval", resolver: "reporting_manager", sla: 24 },
      { id: "s2", title: "Department head approval", resolver: "department_head", sla: 24 },
      { id: "s3", title: "HR final review", resolver: "permission_holder", sla: 12 },
    ]);
    return (
      <div>
        <PageHeader title="Workflow builder" description="Design multi-step approval flows with resolvers, SLAs and escalation rules."
          actions={<><Link to="/workflows"><Button variant="outline" size="sm">Cancel</Button></Link><Button size="sm" onClick={()=>toast.success("Workflow saved as draft")}><Save className="mr-1.5 h-3.5 w-3.5"/>Save draft</Button></>} />
        <div className="grid gap-4 p-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-4">
            <Card className="p-5">
              <div className="grid gap-3 md:grid-cols-2">
                <div><Label className="text-xs">Workflow name</Label><Input defaultValue="Leave Approval" /></div>
                <div><Label className="text-xs">Trigger</Label>
                  <Select defaultValue="leave"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                    <SelectItem value="leave">Leave request submitted</SelectItem>
                    <SelectItem value="expense">Expense submitted</SelectItem>
                    <SelectItem value="onboarding">Employee created</SelectItem>
                  </SelectContent></Select>
                </div>
              </div>
            </Card>

            <div className="space-y-2">
              {steps.map((s, i) => (
                <div key={s.id}>
                  <Card className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">{i+1}</div>
                      <div className="flex-1 grid gap-3 md:grid-cols-3">
                        <div className="md:col-span-3"><Label className="text-xs">Step name</Label><Input value={s.title} onChange={e=>setSteps(p=>p.map(x=>x.id===s.id?{...x,title:e.target.value}:x))} /></div>
                        <div><Label className="text-xs">Resolver</Label>
                          <Select value={s.resolver} onValueChange={v=>setSteps(p=>p.map(x=>x.id===s.id?{...x,resolver:v as ResolverType}:x))}>
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent>{Object.entries(resolverLabels).map(([k,v])=><SelectItem key={k} value={k}>{v}</SelectItem>)}</SelectContent>
                          </Select>
                        </div>
                        <div><Label className="text-xs">SLA (hours)</Label><Input type="number" value={s.sla} onChange={e=>setSteps(p=>p.map(x=>x.id===s.id?{...x,sla:Number(e.target.value)}:x))}/></div>
                        <div><Label className="text-xs">Escalation</Label>
                          <Select defaultValue="manager"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                            <SelectItem value="manager">Escalate to manager</SelectItem>
                            <SelectItem value="auto-approve">Auto-approve</SelectItem>
                            <SelectItem value="reject">Auto-reject</SelectItem>
                          </SelectContent></Select>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" onClick={()=>setSteps(p=>p.filter(x=>x.id!==s.id))}><Trash2 className="h-4 w-4 text-muted-foreground"/></Button>
                    </div>
                  </Card>
                  {i < steps.length-1 && <div className="flex justify-center py-1"><ArrowDown className="h-4 w-4 text-muted-foreground" /></div>}
                </div>
              ))}
              <Button variant="outline" className="w-full" onClick={()=>setSteps(p=>[...p,{id:`s${p.length+1}`,title:"New step",resolver:"reporting_manager",sla:24}])}>
                <Plus className="mr-1.5 h-4 w-4" />Add step
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <Card className="p-4">
              <div className="text-sm font-medium">Resolver types</div>
              <div className="mt-2 space-y-1.5 text-xs">
                {Object.entries(resolverLabels).map(([k,v])=>(<div key={k} className="flex items-center justify-between"><span>{v}</span><Badge variant="outline" className="text-[10px]">{k}</Badge></div>))}
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center gap-2 text-sm font-medium"><Clock className="h-4 w-4" />SLA & escalation</div>
              <p className="mt-1 text-xs text-muted-foreground">If a step is not resolved within its SLA, the configured escalation kicks in. SLAs respect work hours and holidays.</p>
            </Card>
          </div>
        </div>
      </div>
    );
  },
});
