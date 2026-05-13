import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/StatCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Plus, Check, X } from "lucide-react";
import { leaveRequests as seed, employees, currentUserId } from "@/mock/data";
import { toast } from "sonner";
import { UserAvatar } from "@/components/onevo/Avatar";

export const Route = createFileRoute("/_app/hr/leave")({
  head: () => ({ meta: [{ title: "Leave — ONEVO" }] }),
  component: LeavePage,
});

function LeavePage() {
  const [items, setItems] = useState(seed);
  const [open, setOpen] = useState(false);
  const [type, setType] = useState("Annual");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [reason, setReason] = useState("");

  const mine = items.filter(l => l.employeeId === currentUserId);
  const team = items.filter(l => l.employeeId !== currentUserId);

  const submitNew = () => {
    if (!from || !to) { toast.error("Pick dates"); return; }
    const days = Math.max(1, Math.round((+new Date(to) - +new Date(from)) / 86400000) + 1);
    setItems([{ id: `LV-${Date.now()}`, employeeId: currentUserId, type: type as any, from, to, days, reason, status: "Pending", submitted: new Date().toISOString().slice(0,10) }, ...items]);
    setOpen(false); setFrom(""); setTo(""); setReason("");
    toast.success("Leave request submitted");
  };

  const decide = (id: string, ok: boolean) => {
    setItems(items.map(l => l.id === id ? { ...l, status: ok ? "Approved" : "Rejected" } : l));
    toast.success(ok ? "Approved" : "Rejected");
  };

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title="Leave" description="Your requests and team approvals."
        actions={
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild><Button className="gap-1.5"><Plus className="h-4 w-4"/>Request leave</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Request leave</DialogTitle>
                <DialogDescription>Submit time off for approval.</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-2">
                <div className="grid gap-1.5">
                  <Label>Type</Label>
                  <Select value={type} onValueChange={setType}>
                    <SelectTrigger><SelectValue/></SelectTrigger>
                    <SelectContent>
                      {["Annual","Sick","Personal","Parental"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="grid gap-1.5"><Label>From</Label><Input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></div>
                  <div className="grid gap-1.5"><Label>To</Label><Input type="date" value={to} onChange={e=>setTo(e.target.value)}/></div>
                </div>
                <div className="grid gap-1.5"><Label>Reason</Label><Textarea value={reason} onChange={e=>setReason(e.target.value)} placeholder="Optional" rows={3}/></div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={()=>setOpen(false)}>Cancel</Button>
                <Button onClick={submitNew}>Submit</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <Tabs defaultValue="mine">
        <TabsList>
          <TabsTrigger value="mine">My requests ({mine.length})</TabsTrigger>
          <TabsTrigger value="team">Team approvals ({team.filter(l=>l.status==="Pending").length})</TabsTrigger>
        </TabsList>

        <TabsContent value="mine">
          <Card><LeaveTable rows={mine} showEmployee={false} /></Card>
        </TabsContent>

        <TabsContent value="team">
          <Card><LeaveTable rows={team} showEmployee onDecide={decide}/></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function LeaveTable({ rows, showEmployee, onDecide }: { rows: typeof seed; showEmployee: boolean; onDecide?: (id: string, ok: boolean) => void }) {
  return (
    <table className="w-full text-sm">
      <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
        <tr>
          {showEmployee && <th className="px-4 py-2.5 text-left">Employee</th>}
          <th className="px-4 py-2.5 text-left">Type</th>
          <th className="px-4 py-2.5 text-left">From</th>
          <th className="px-4 py-2.5 text-left">To</th>
          <th className="px-4 py-2.5 text-left">Days</th>
          <th className="px-4 py-2.5 text-left">Reason</th>
          <th className="px-4 py-2.5 text-left">Status</th>
          {onDecide && <th className="px-4 py-2.5 text-right">Action</th>}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 && <tr><td colSpan={8} className="p-8 text-center text-muted-foreground">Nothing here.</td></tr>}
        {rows.map(l => {
          const emp = employees.find(e => e.id === l.employeeId);
          return (
            <tr key={l.id} className="border-t">
              {showEmployee && (
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {emp && <UserAvatar name={emp.name} color={emp.avatarColor} size={28}/>}
                    <span className="font-medium">{emp?.name ?? l.employeeId}</span>
                  </div>
                </td>
              )}
              <td className="px-4 py-3">{l.type}</td>
              <td className="px-4 py-3 tabular-nums">{l.from}</td>
              <td className="px-4 py-3 tabular-nums">{l.to}</td>
              <td className="px-4 py-3 tabular-nums">{l.days}</td>
              <td className="px-4 py-3 text-muted-foreground max-w-[260px] truncate">{l.reason}</td>
              <td className="px-4 py-3"><Badge className={
                l.status === "Approved" ? "bg-success/15 text-success border-0" :
                l.status === "Rejected" ? "bg-destructive/15 text-destructive border-0" :
                "bg-warning/15 text-warning border-0"
              }>{l.status}</Badge></td>
              {onDecide && (
                <td className="px-4 py-3 text-right">
                  {l.status === "Pending" ? (
                    <div className="inline-flex gap-1">
                      <Button size="sm" variant="outline" className="h-7 gap-1" onClick={()=>onDecide(l.id, true)}><Check className="h-3 w-3"/>Approve</Button>
                      <Button size="sm" variant="ghost" className="h-7 gap-1 text-destructive" onClick={()=>onDecide(l.id, false)}><X className="h-3 w-3"/>Reject</Button>
                    </div>
                  ) : <span className="text-xs text-muted-foreground">Decided</span>}
                </td>
              )}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
