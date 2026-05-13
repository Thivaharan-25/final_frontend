import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/StatCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserAvatar } from "@/components/onevo/Avatar";
import { approvals as seed, employees } from "@/mock/data";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Check, X, ClipboardList, Receipt, Key, Laptop } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/inbox")({
  head: () => ({ meta: [{ title: "Approval inbox — ONEVO" }] }),
  component: InboxPage,
});

const kindIcon = { Leave: ClipboardList, Expense: Receipt, Access: Key, Equipment: Laptop } as const;

function InboxPage() {
  const [items, setItems] = useState(seed);
  const decide = (id: string, ok: boolean) => {
    setItems(items.map(a => a.id === id ? { ...a, status: ok ? "Approved" : "Rejected" } : a));
    toast.success(ok ? "Approved" : "Rejected");
  };

  const filt = (status: string) => items.filter(a => a.status === status);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title="Approval inbox" description="One place for leave, expense, access and equipment requests."/>

      <Tabs defaultValue="Pending">
        <TabsList>
          <TabsTrigger value="Pending">Pending ({filt("Pending").length})</TabsTrigger>
          <TabsTrigger value="Approved">Approved ({filt("Approved").length})</TabsTrigger>
          <TabsTrigger value="Rejected">Rejected ({filt("Rejected").length})</TabsTrigger>
        </TabsList>

        {(["Pending","Approved","Rejected"] as const).map(s => (
          <TabsContent key={s} value={s} className="space-y-3">
            {filt(s).length === 0 && (
              <Card className="p-10 text-center text-muted-foreground">All clear.</Card>
            )}
            {filt(s).map(a => {
              const emp = employees.find(e=>e.id===a.requesterId);
              const Icon = (kindIcon as any)[a.kind] ?? ClipboardList;
              return (
                <Card key={a.id} className="p-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-start gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary"><Icon className="h-5 w-5"/></div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{a.title}</span>
                          <Badge variant="outline" className="text-[10px]">{a.kind}</Badge>
                          {a.amount && <Badge className="bg-primary/15 text-primary border-0">{a.amount}</Badge>}
                        </div>
                        <div className="mt-0.5 text-xs text-muted-foreground">{a.detail} • Submitted {a.at}</div>
                        <div className="mt-2 flex items-center gap-2 text-sm">
                          {emp && <><UserAvatar name={emp.name} color={emp.avatarColor} size={22}/><span className="text-muted-foreground">{emp.name} • {emp.department}</span></>}
                        </div>
                      </div>
                    </div>
                    {a.status === "Pending" ? (
                      <div className="flex gap-2">
                        <Button variant="outline" className="gap-1.5" onClick={()=>decide(a.id, false)}><X className="h-4 w-4 text-destructive"/>Reject</Button>
                        <Button className="gap-1.5" onClick={()=>decide(a.id, true)}><Check className="h-4 w-4"/>Approve</Button>
                      </div>
                    ) : (
                      <Badge className={a.status === "Approved" ? "bg-success/15 text-success border-0" : "bg-destructive/15 text-destructive border-0"}>{a.status}</Badge>
                    )}
                  </div>
                </Card>
              );
            })}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
