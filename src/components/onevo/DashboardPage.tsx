import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { PageHeader, StatCard } from "@/components/onevo/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useSession } from "@/lib/session";
import {
  Users, CalendarDays, ClipboardList, Briefcase, TrendingUp, Activity,
  Sparkles, ArrowRight, Building2, Receipt, Plug, ShieldCheck, Cpu, Server, Wifi,
  CreditCard, HardDrive, FileText,
} from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis, Cell, PieChart, Pie, Legend,
} from "recharts";
import {
  employees, headcountTrend, attendanceWeek, productivityWeek,
  departmentsList, leaveRequests, tasks, approvals,
} from "@/mock/data";
import { UserAvatar } from "@/components/onevo/Avatar";
import { AgentOffline, IntegrationFailed, AITokensReached, StorageReached } from "@/components/onevo/States";

const colors = ["#00B78E","#00A3E0","#F5A623","#7C3AED","#EC4899"];

function useGreeting(name: string) {
  // SSR-safe: stable initial, then upgrade after mount.
  const [g, setG] = useState(`Welcome, ${name}`);
  useEffect(() => {
    const h = new Date().getHours();
    const part = h < 12 ? "morning" : h < 18 ? "afternoon" : "evening";
    setG(`Good ${part}, ${name}`);
  }, [name]);
  return g;
}

export function DashboardPage() {
  const { role, user } = useSession();
  const greeting = useGreeting(user.name.split(" ")[0]);

  if (role === "employee") return <EmployeeDashboard greeting={greeting} />;
  if (role === "manager") return <ManagerDashboard greeting={greeting} />;
  if (role === "it_admin") return <ITDashboard greeting={greeting} />;
  if (role === "tenant_owner") return <OwnerDashboard greeting={greeting} />;
  if (role === "finance_admin") return <FinanceDashboard greeting={greeting} />;
  if (role === "platform_admin") return <PlatformAdminDashboard greeting={greeting} />;
  return <HrDashboard greeting={greeting} />;
}

function FinanceDashboard({ greeting }: { greeting: string }) {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title={greeting} description="Subscription, invoices, usage and entitlements for Acme Corp." actions={
        <Link to="/settings/billing"><Button className="gap-1.5"><CreditCard className="h-4 w-4" />Manage billing</Button></Link>
      } />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Current plan" value="Business" icon={Sparkles} hint="42 / 100 seats" />
        <StatCard label="Next invoice" value="$4,200" icon={Receipt} hint="Due Jun 1" />
        <StatCard label="AI tokens used" value="68%" icon={Sparkles} accent="warning" delta="+12pp WoW" deltaType="up" />
        <StatCard label="Storage used" value="76%" icon={HardDrive} accent="warning" hint="76 / 100 GB" />
      </div>
      <div className="mt-6 space-y-3">
        <AITokensReached />
        <StorageReached />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Recent invoices</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            {[
              { d: "Apr 2026", amt: "$4,200", st: "Paid" },
              { d: "Mar 2026", amt: "$4,200", st: "Paid" },
              { d: "Feb 2026", amt: "$3,900", st: "Paid" },
              { d: "Jan 2026", amt: "$3,900", st: "Paid" },
            ].map(i => (
              <div key={i.d} className="flex items-center justify-between rounded-md border p-2.5">
                <div><div className="font-medium">{i.d}</div><div className="text-xs text-muted-foreground">{i.amt}</div></div>
                <Badge variant="outline" className="bg-success/10 text-success border-success/30">{i.st}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Module entitlements</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            {[
              ["HR", "Included"], ["Work", "Included"], ["Chat", "Included"],
              ["AI assistant", "Add-on · 100k tokens"], ["Monitoring", "Trial · 14 days left"],
              ["Compliance", "Not enabled"],
            ].map(([k,v]) => <Row key={k} k={k} v={v} />)}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}


function ITDashboard({ greeting }: { greeting: string }) {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title={greeting} description="System health, devices, integrations and security signals." />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Agents online" value="38 / 42" icon={Cpu} delta="-4 since 9am" deltaType="down" />
        <StatCard label="Devices managed" value={47} icon={Server} hint="3 unmanaged" />
        <StatCard label="Active integrations" value="9 / 12" icon={Plug} delta="1 failing" deltaType="down" accent="warning" />
        <StatCard label="Open security alerts" value={7} icon={ShieldCheck} accent="warning" />
      </div>
      <div className="mt-6 space-y-3">
        <AgentOffline count={4} />
        <IntegrationFailed name="Slack" />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Device fleet</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <Row k="macOS" v="28 (60%)" />
            <Row k="Windows" v="14 (30%)" />
            <Row k="Linux" v="5 (10%)" />
            <Row k="Encrypted" v="46 / 47" />
            <Row k="Antivirus updated" v="44 / 47" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Recent admin actions</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            {[
              { who: "You", what: "Rotated Slack webhook", when: "12m ago" },
              { who: "Liam Smith", what: "Revoked API key oa_5f...", when: "1h ago" },
              { who: "System", what: "Auto-disabled 2 stale OAuth apps", when: "3h ago" },
              { who: "You", what: "Pushed new monitoring policy v3", when: "Yesterday" },
            ].map((r,i) => <Row key={i} k={r.who} v={`${r.what} · ${r.when}`} />)}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function OwnerDashboard({ greeting }: { greeting: string }) {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title={greeting} description="Tenant health, financials and module adoption for Acme Corp." actions={
        <Link to="/settings/subscription"><Button variant="outline" className="gap-1.5"><Receipt className="h-4 w-4" />Subscription</Button></Link>
      } />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Plan" value="Business" icon={Sparkles} hint="42 of 100 seats" />
        <StatCard label="MRR contribution" value="$4,200" icon={TrendingUp} delta="+8%" deltaType="up" />
        <StatCard label="Modules enabled" value="5 / 7" icon={Building2} hint="Monitoring on trial" />
        <StatCard label="AI tokens used" value="68%" icon={Sparkles} delta="+12pp WoW" deltaType="up" accent="warning" />
      </div>
      <div className="mt-6"><AITokensReached /></div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Module adoption</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={[
                { mod: "HR", adoption: 92 }, { mod: "Work", adoption: 84 }, { mod: "Chat", adoption: 78 },
                { mod: "AI", adoption: 64 }, { mod: "Monitoring", adoption: 38 }, { mod: "Compliance", adoption: 22 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3}/>
                <XAxis dataKey="mod" tick={{fontSize:12}}/><YAxis tick={{fontSize:12}}/>
                <Tooltip />
                <Bar dataKey="adoption" fill="#00B78E" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Recent invoices</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            {[
              { d: "Apr 2026", amt: "$4,200", st: "Paid" },
              { d: "Mar 2026", amt: "$4,200", st: "Paid" },
              { d: "Feb 2026", amt: "$3,900", st: "Paid" },
            ].map(i => (
              <div key={i.d} className="flex items-center justify-between rounded-md border p-2.5">
                <div><div className="font-medium">{i.d}</div><div className="text-xs text-muted-foreground">{i.amt}</div></div>
                <Badge variant="outline" className="bg-success/10 text-success border-success/30">{i.st}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function PlatformAdminDashboard({ greeting }: { greeting: string }) {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title={greeting} description="You're viewing the tenant app as a platform admin." actions={
        <Link to="/admin/dashboard"><Button className="gap-1.5"><Wifi className="h-4 w-4" />Open Developer Console</Button></Link>
      } />
      <Card>
        <CardContent className="grid place-items-center gap-3 p-12 text-center">
          <Sparkles className="h-8 w-8 text-primary" />
          <div className="text-sm font-semibold">Platform admin tools live in the Developer Console</div>
          <p className="max-w-md text-xs text-muted-foreground">
            Tenants, provisioning, system health, billing reconciliation and platform-wide audit logs are all separated from tenant content.
          </p>
          <Link to="/admin/dashboard"><Button className="mt-2">Open Developer Console</Button></Link>
        </CardContent>
      </Card>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between rounded-md border bg-surface px-3 py-2 text-xs">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-medium tabular-nums">{v}</span>
    </div>
  );
}

function EmployeeDashboard({ greeting }: { greeting: string }) {
  const myTasks = tasks.slice(0, 5);
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title={greeting} description="Here's your day at a glance." actions={
        <Button className="gap-1.5"><Activity className="h-4 w-4" /> Clock in</Button>
      }/>
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Hours today" value="0h 00m" icon={Activity} hint="Clock in to start" />
        <StatCard label="Open tasks" value={12} icon={ClipboardList} delta="3 due this week" deltaType="neutral" />
        <StatCard label="Leave balance" value="14 days" icon={CalendarDays} hint="Resets Dec 31" />
        <StatCard label="Unread messages" value={6} icon={Users} hint="3 mentions" />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between"><CardTitle className="text-base">My tasks</CardTitle>
            <Link to="/work/overview"><Button variant="ghost" size="sm" className="gap-1">View all <ArrowRight className="h-3 w-3" /></Button></Link>
          </CardHeader>
          <CardContent className="px-2">
            <ul className="divide-y">
              {myTasks.map(t => (
                <li key={t.id} className="flex items-center justify-between px-3 py-2.5 hover:bg-muted/40">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{t.title}</div>
                    <div className="text-xs text-muted-foreground">{t.id} • Due {t.due}</div>
                  </div>
                  <Badge variant="outline" className="text-xs">{t.status}</Badge>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary"/> AI suggestions</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <div className="rounded-lg border bg-muted/40 p-3">"Summarize my open tasks and prioritize for today."</div>
            <div className="rounded-lg border bg-muted/40 p-3">"Draft a status update for my team."</div>
            <div className="rounded-lg border bg-muted/40 p-3">"Block focus time for project work."</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ManagerDashboard({ greeting }: { greeting: string }) {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title={greeting} description="Team performance, approvals and signals." />
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Direct reports" value={8} icon={Users} />
        <StatCard label="Pending approvals" value={5} icon={ClipboardList} delta="2 leave • 3 expense" deltaType="neutral" />
        <StatCard label="Team attendance" value="94%" icon={Activity} delta="+1.1pp" deltaType="up" />
        <StatCard label="Avg. focus / day" value="6.2h" icon={TrendingUp} delta="+0.4h" deltaType="up" />
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Team productivity (this week)</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={productivityWeek}>
                <defs>
                  <linearGradient id="focus" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00B78E" stopOpacity={0.4}/>
                    <stop offset="100%" stopColor="#00B78E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                <XAxis dataKey="day" tick={{fontSize:12}} /><YAxis tick={{fontSize:12}}/>
                <Tooltip />
                <Area type="monotone" dataKey="focus" stroke="#00B78E" fill="url(#focus)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Approvals queue</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {approvals.filter(a => a.status === "Pending").slice(0,4).map(a => (
              <Link key={a.id} to="/inbox" className="flex items-center justify-between rounded-md border p-2.5 hover:bg-muted/40">
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate">{a.title}</div>
                  <div className="text-xs text-muted-foreground">{a.kind} • {a.detail}</div>
                </div>
                <Badge>{a.amount ?? "Review"}</Badge>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function HrDashboard({ greeting }: { greeting: string }) {
  const recentJoiners = [...employees].sort((a,b) => b.joined.localeCompare(a.joined)).slice(0,5);
  const onLeave = leaveRequests.filter(l => l.status === "Approved");
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title={greeting} description="Workforce overview for Acme Corp." actions={
        <>
          <Link to="/hr/employees"><Button variant="outline">Employees</Button></Link>
          <Button>+ Add employee</Button>
        </>
      }/>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Headcount" value={employees.length} icon={Users} delta="+1 this month" deltaType="up" />
        <StatCard label="On leave today" value={onLeave.length} icon={CalendarDays} hint="2 returning Mon" />
        <StatCard label="Open requisitions" value={6} icon={Briefcase} delta="3 in interview" deltaType="neutral" />
        <StatCard label="Attrition (TTM)" value="4.8%" icon={TrendingUp} delta="-0.6pp" deltaType="up" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Headcount trend</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={headcountTrend}>
                <defs>
                  <linearGradient id="hc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00B78E" stopOpacity={0.5}/>
                    <stop offset="100%" stopColor="#00B78E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3}/>
                <XAxis dataKey="month" tick={{fontSize:12}}/><YAxis tick={{fontSize:12}}/>
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#00B78E" fill="url(#hc)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Department mix</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={departmentsList} dataKey="headcount" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={85} paddingAngle={2}>
                  {departmentsList.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} />)}
                </Pie>
                <Legend wrapperStyle={{fontSize:11}}/>
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Headcount by department</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={departmentsList}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3}/>
                <XAxis dataKey="name" tick={{fontSize:11}} interval={0} angle={-25} textAnchor="end" height={70}/>
                <YAxis tick={{fontSize:12}}/>
                <Tooltip />
                <Bar dataKey="headcount" fill="#00B78E" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between"><CardTitle className="text-base">Recent joiners</CardTitle>
            <Link to="/hr/employees"><Button size="sm" variant="ghost" className="gap-1">All <ArrowRight className="h-3 w-3"/></Button></Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentJoiners.map(e => (
              <Link key={e.id} to="/hr/employees/$id" params={{ id: e.id }} className="flex items-center gap-3 rounded-md p-2 hover:bg-muted/40">
                <UserAvatar name={e.name} color={e.avatarColor} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{e.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{e.title} • {e.department}</div>
                </div>
                <span className="text-xs text-muted-foreground tabular-nums">{e.joined}</span>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
