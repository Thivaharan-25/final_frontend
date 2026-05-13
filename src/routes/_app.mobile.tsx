import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import {
  Home, ClipboardList, MessageSquare, Bell, Inbox, Clock, CheckCircle2,
  Calendar, Briefcase, ChevronRight, MapPin, LogIn, Coffee,
} from "lucide-react";
import { currentUser, leaveRequests, notifications, tasks, channels, approvals } from "@/mock/data";
import { UserAvatar } from "@/components/onevo/Avatar";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { toast } from "sonner";

const tabs = [
  { id: "home", icon: Home, label: "Home" },
  { id: "tasks", icon: ClipboardList, label: "Tasks" },
  { id: "chat", icon: MessageSquare, label: "Chat" },
  { id: "inbox", icon: Inbox, label: "Inbox" },
  { id: "alerts", icon: Bell, label: "Alerts" },
];

export const Route = createFileRoute("/_app/mobile")({
  component: () => {
    const [tab, setTab] = useState("home");
    const [clockedIn, setClockedIn] = useState(false);
    return (
      <div>
        <PageHeader title="Mobile preview" description="The ONEVO mobile companion app for employees on the go." />
        <div className="grid place-items-center bg-gradient-to-br from-muted via-background to-muted p-8 lg:p-12">
          <div className="relative w-[380px] rounded-[40px] bg-foreground p-3 shadow-2xl">
            <div className="relative h-[760px] overflow-hidden rounded-[32px] bg-background">
              <div className="absolute left-1/2 top-2 h-5 w-28 -translate-x-1/2 rounded-full bg-foreground" />
              <div className="flex justify-between px-6 pt-3 text-[11px] font-semibold tabular-nums">
                <span>9:42</span><span>● ●</span>
              </div>

              <div className="h-[660px] overflow-y-auto pb-4">
                {tab==="home" && <MobileHome clockedIn={clockedIn} setClockedIn={setClockedIn} />}
                {tab==="tasks" && <MobileTasks />}
                {tab==="chat" && <MobileChat />}
                {tab==="inbox" && <MobileInbox />}
                {tab==="alerts" && <MobileAlerts />}
              </div>

              <div className="absolute inset-x-0 bottom-0 grid grid-cols-5 border-t bg-surface/95 backdrop-blur">
                {tabs.map(t => {
                  const Icon = t.icon;
                  const active = tab===t.id;
                  return (
                    <button key={t.id} onClick={()=>setTab(t.id)} className={`flex flex-col items-center gap-0.5 py-2.5 text-[10px] ${active?"text-primary":"text-muted-foreground"}`}>
                      <Icon className="h-5 w-5" />{t.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  },
});

function MobileHome({ clockedIn, setClockedIn }: { clockedIn: boolean; setClockedIn: (v:boolean)=>void }) {
  return (
    <div className="space-y-3 px-4 pt-4">
      <div className="flex items-center gap-2">
        <UserAvatar name={currentUser.name} color={currentUser.avatarColor} size={36} />
        <div><div className="text-xs text-muted-foreground">Good morning</div><div className="text-sm font-semibold">{currentUser.name.split(" ")[0]} 👋</div></div>
      </div>

      <Card className={`p-4 ${clockedIn?"bg-success/10 border-success/40":"bg-gradient-to-br from-primary/15 to-secondary/15 border-primary/30"}`}>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-muted-foreground">{clockedIn?"Clocked in":"Ready to start?"}</div>
            <div className="text-2xl font-semibold tabular-nums">{clockedIn?"02:14:38":"--:--:--"}</div>
            <div className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground"><MapPin className="h-3 w-3"/>Bangalore office</div>
          </div>
          <Button size="lg" className={clockedIn?"bg-destructive hover:bg-destructive/90":""} onClick={()=>{setClockedIn(!clockedIn); toast.success(clockedIn?"Clocked out — have a good evening!":"Clocked in. Have a great day!");}}>
            {clockedIn?<><Coffee className="mr-1.5 h-4 w-4"/>Clock out</>:<><LogIn className="mr-1.5 h-4 w-4"/>Clock in</>}
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-2">
        <Card className="p-3 text-center"><Calendar className="mx-auto h-4 w-4 text-primary mb-1"/><div className="text-[10px] text-muted-foreground">Leave</div><div className="text-sm font-semibold">{currentUser.leaveBalance}d</div></Card>
        <Card className="p-3 text-center"><ClipboardList className="mx-auto h-4 w-4 text-primary mb-1"/><div className="text-[10px] text-muted-foreground">Open tasks</div><div className="text-sm font-semibold">7</div></Card>
        <Card className="p-3 text-center"><Briefcase className="mx-auto h-4 w-4 text-primary mb-1"/><div className="text-[10px] text-muted-foreground">Projects</div><div className="text-sm font-semibold">3</div></Card>
      </div>

      <Card className="p-4">
        <div className="text-xs font-semibold mb-2">Request leave</div>
        <Button size="sm" className="w-full" onClick={()=>toast.success("Leave drafted")}>Request time off</Button>
      </Card>

      <div className="text-xs font-semibold text-muted-foreground">Today</div>
      {leaveRequests.slice(0,2).map(l => (
        <Card key={l.id} className="p-3"><div className="flex items-center justify-between"><div><div className="text-xs font-medium">{l.type} leave</div><div className="text-[11px] text-muted-foreground">{l.from} → {l.to} · {l.days}d</div></div><Badge variant="outline" className="text-[10px]">{l.status}</Badge></div></Card>
      ))}
    </div>
  );
}

function MobileTasks() {
  return (
    <div className="space-y-2 px-4 pt-4">
      <div className="text-sm font-semibold">My tasks</div>
      {tasks.slice(0,8).map(t => (
        <Card key={t.id} className="p-3">
          <div className="flex items-start gap-2">
            <CheckCircle2 className={`mt-0.5 h-4 w-4 ${t.status==="Done"?"text-success":"text-muted-foreground"}`} />
            <div className="flex-1 min-w-0">
              <div className="text-xs font-medium truncate">{t.title}</div>
              <div className="mt-1 flex items-center gap-1 text-[10px] text-muted-foreground">
                <Clock className="h-2.5 w-2.5"/>{t.due}
                <Badge variant="outline" className="ml-1 text-[9px] py-0">{t.priority}</Badge>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}

function MobileChat() {
  return (
    <div className="px-4 pt-4">
      <div className="text-sm font-semibold mb-2">Messages</div>
      <div className="space-y-1">
        {channels.map(c => (
          <div key={c.id} className="flex items-center gap-2 rounded-lg p-2 hover:bg-muted/50">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 text-primary text-xs font-semibold">{c.kind==="channel"?"#":c.name.charAt(0)}</div>
            <div className="flex-1 min-w-0"><div className="text-xs font-medium truncate">{c.name}</div><div className="text-[10px] text-muted-foreground truncate">{c.lastMessage}</div></div>
            {c.unread>0 && <Badge className="bg-primary text-primary-foreground text-[10px] h-5">{c.unread}</Badge>}
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileInbox() {
  return (
    <div className="px-4 pt-4 space-y-2">
      <div className="text-sm font-semibold">Approvals</div>
      {approvals.filter(a=>a.status==="Pending").map(a => (
        <Card key={a.id} className="p-3">
          <div className="flex items-start justify-between"><div><div className="text-xs font-medium">{a.title}</div><div className="text-[11px] text-muted-foreground">{a.detail}{a.amount && ` · ${a.amount}`}</div></div><Badge variant="outline" className="text-[10px]">{a.kind}</Badge></div>
          <div className="mt-2 flex gap-2"><Button size="sm" variant="outline" className="flex-1 h-7 text-[11px]">Reject</Button><Button size="sm" className="flex-1 h-7 text-[11px]" onClick={()=>toast.success("Approved")}>Approve</Button></div>
        </Card>
      ))}
    </div>
  );
}

function MobileAlerts() {
  return (
    <div className="px-4 pt-4 space-y-2">
      <div className="text-sm font-semibold">Notifications</div>
      {notifications.map(n => (
        <Card key={n.id} className="p-3">
          <div className="flex items-start gap-2">
            {!n.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary"/>}
            <div className="flex-1"><div className="text-xs font-medium">{n.title}</div><div className="text-[11px] text-muted-foreground">{n.body}</div><div className="mt-1 text-[10px] text-muted-foreground">{format(new Date(n.at),"MMM d, HH:mm")}</div></div>
            <ChevronRight className="h-3.5 w-3.5 text-muted-foreground"/>
          </div>
        </Card>
      ))}
    </div>
  );
}
