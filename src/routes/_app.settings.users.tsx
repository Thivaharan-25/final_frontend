import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { UserAvatar } from "@/components/onevo/Avatar";
import { StatCard } from "@/components/onevo/StatCard";
import { Users, UserPlus, Mail, ShieldCheck, Lock, Search, MoreHorizontal } from "lucide-react";

export const Route = createFileRoute("/_app/settings/users")({ component: UsersPage });

type Status = "Active" | "Invited" | "Inactive" | "Locked";

interface U { id: string; name: string; email: string; role: string; dept: string; status: Status; lastSeen: string; mfa: boolean; color: string; }

const users: U[] = [
  { id: "U-1", name: "Olivia Smith", email: "olivia@acme.com", role: "Manager", dept: "Engineering", status: "Active", lastSeen: "5 min ago", mfa: true, color: "#00B78E" },
  { id: "U-2", name: "Aisha Khan", email: "aisha@acme.com", role: "HR Admin", dept: "HR", status: "Active", lastSeen: "1 hour ago", mfa: true, color: "#7C3AED" },
  { id: "U-3", name: "Hiro Tanaka", email: "hiro@acme.com", role: "IT Admin", dept: "IT", status: "Active", lastSeen: "Just now", mfa: true, color: "#0EA5E9" },
  { id: "U-4", name: "Carlos Garcia", email: "carlos@acme.com", role: "Tenant Owner", dept: "Executive", status: "Active", lastSeen: "Yesterday", mfa: true, color: "#EC4899" },
  { id: "U-5", name: "Liam Johnson", email: "liam@acme.com", role: "Manager", dept: "Design", status: "Active", lastSeen: "2 hours ago", mfa: false, color: "#F5A623" },
  { id: "U-6", name: "Aarav Sharma", email: "aarav@acme.com", role: "Employee", dept: "Engineering", status: "Invited", lastSeen: "—", mfa: false, color: "#10B981" },
  { id: "U-7", name: "Yuki Saito", email: "yuki@acme.com", role: "Employee", dept: "Design", status: "Locked", lastSeen: "12 days ago", mfa: false, color: "#F97316" },
  { id: "U-8", name: "Tomas Berg", email: "tomas@acme.com", role: "Employee", dept: "Sales", status: "Inactive", lastSeen: "60+ days", mfa: false, color: "#6366F1" },
];

const statusColor: Record<Status, string> = {
  Active: "bg-primary/15 text-primary",
  Invited: "bg-secondary/15 text-secondary",
  Inactive: "bg-muted text-muted-foreground",
  Locked: "bg-destructive/15 text-destructive",
};

function UsersPage() {
  const [selected, setSelected] = useState<U | null>(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [tab, setTab] = useState("all");
  const filtered = tab === "all" ? users : tab === "invited" ? users.filter(u => u.status === "Invited") : users.filter(u => u.status === tab);

  return (
    <div>
      <PageHeader
        title="Users"
        description="Manage workspace users, invitations, and access status."
        actions={
          <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
            <DialogTrigger asChild><Button size="sm" className="gap-1.5"><UserPlus className="h-4 w-4" /> Invite users</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Invite users</DialogTitle></DialogHeader>
              <div className="space-y-3 py-2">
                <div className="space-y-1.5"><Label>Email addresses</Label><Input placeholder="user1@acme.com, user2@acme.com" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5"><Label>Role</Label><Input defaultValue="Employee" /></div>
                  <div className="space-y-1.5"><Label>Department</Label><Input placeholder="Engineering" /></div>
                </div>
                <label className="flex items-center gap-2 text-xs"><input type="checkbox" defaultChecked /> Require MFA on first login</label>
                <label className="flex items-center gap-2 text-xs"><input type="checkbox" defaultChecked /> Trigger onboarding template</label>
              </div>
              <DialogFooter><Button variant="outline" onClick={() => setInviteOpen(false)}>Cancel</Button><Button onClick={() => setInviteOpen(false)}>Send invites</Button></DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />
      <div className="space-y-5 p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="Active users" value={users.filter(u => u.status === "Active").length} icon={Users} delta="142 / 150 seats" deltaType="neutral" />
          <StatCard label="Pending invites" value={users.filter(u => u.status === "Invited").length} icon={Mail} delta="2 expire soon" deltaType="neutral" />
          <StatCard label="MFA enabled" value={`${Math.round(users.filter(u => u.mfa).length / users.length * 100)}%`} icon={ShieldCheck} delta="target 95%" deltaType="up" />
          <StatCard label="Locked accounts" value={users.filter(u => u.status === "Locked").length} icon={Lock} delta="needs review" deltaType="down" accent="destructive" />
        </div>

        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b bg-surface px-4 py-3">
            <Tabs value={tab} onValueChange={setTab}><TabsList><TabsTrigger value="all">All</TabsTrigger><TabsTrigger value="Active">Active</TabsTrigger><TabsTrigger value="Invited">Invited</TabsTrigger><TabsTrigger value="Locked">Locked</TabsTrigger><TabsTrigger value="Inactive">Inactive</TabsTrigger></TabsList></Tabs>
            <div className="relative"><Search className="absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" /><Input className="h-8 w-56 pl-7 text-xs" placeholder="Search…" /></div>
          </div>
          <div className="divide-y">
            {filtered.map(u => (
              <Sheet key={u.id} onOpenChange={(o) => o && setSelected(u)}>
                <SheetTrigger asChild>
                  <button className="grid w-full grid-cols-[auto_2fr_1fr_1fr_1fr_auto_auto] items-center gap-4 px-4 py-3 text-left transition hover:bg-muted/30">
                    <UserAvatar name={u.name} color={u.color} size={36} />
                    <div><div className="text-sm font-medium">{u.name}</div><div className="text-xs text-muted-foreground">{u.email}</div></div>
                    <div className="text-xs"><div className="text-muted-foreground">Role</div><div>{u.role}</div></div>
                    <div className="text-xs"><div className="text-muted-foreground">Department</div><div>{u.dept}</div></div>
                    <div className="text-xs"><div className="text-muted-foreground">Last seen</div><div>{u.lastSeen}</div></div>
                    <Badge className={`${statusColor[u.status]} border-0 text-[10px]`}>{u.status}</Badge>
                    <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
                  </button>
                </SheetTrigger>
                {selected && (
                  <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
                    <SheetHeader><SheetTitle className="flex items-center gap-3"><UserAvatar name={selected.name} color={selected.color} size={40} /><div><div>{selected.name}</div><div className="text-xs font-normal text-muted-foreground">{selected.email}</div></div></SheetTitle></SheetHeader>
                    <div className="mt-4 space-y-4">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="rounded-md border bg-surface p-3"><div className="text-xs text-muted-foreground">Role</div><div className="font-medium">{selected.role}</div></div>
                        <div className="rounded-md border bg-surface p-3"><div className="text-xs text-muted-foreground">Department</div><div className="font-medium">{selected.dept}</div></div>
                        <div className="rounded-md border bg-surface p-3"><div className="text-xs text-muted-foreground">Status</div><Badge className={`${statusColor[selected.status]} mt-1 border-0 text-[10px]`}>{selected.status}</Badge></div>
                        <div className="rounded-md border bg-surface p-3"><div className="text-xs text-muted-foreground">MFA</div><div className="font-medium">{selected.mfa ? "Enabled" : "Not set"}</div></div>
                      </div>
                      <Card className="p-3">
                        <div className="mb-2 text-sm font-semibold">Effective permissions</div>
                        <div className="grid grid-cols-2 gap-1.5 text-xs">
                          {["HR · read","HR · write","Work · read","Work · write","Monitoring · read","Compliance · read","Settings · read","Billing · read"].map(p => (
                            <div key={p} className="rounded border bg-muted/30 px-2 py-1">{p}</div>
                          ))}
                        </div>
                      </Card>
                      <div className="flex gap-2"><Button size="sm" variant="outline">Reset password</Button><Button size="sm" variant="outline">Re-send invite</Button><Button size="sm" variant="destructive">Suspend</Button></div>
                    </div>
                  </SheetContent>
                )}
              </Sheet>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
