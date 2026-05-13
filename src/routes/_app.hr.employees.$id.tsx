import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserAvatar } from "@/components/onevo/Avatar";
import { ArrowLeft, Mail, Phone, MapPin, Calendar, Building2, Edit3 } from "lucide-react";
import { employees, leaveRequests } from "@/mock/data";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/hr/employees/$id")({
  head: () => ({ meta: [{ title: "Employee — ONEVO" }] }),
  loader: ({ params }) => {
    const e = employees.find(x => x.id === params.id);
    if (!e) throw notFound();
    return { employee: e };
  },
  component: EmployeeProfile,
});

function EmployeeProfile() {
  const { employee: e } = Route.useLoaderData();
  const myLeaves = leaveRequests.filter(l => l.employeeId === e.id);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <Link to="/hr/employees" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4"/> Back to employees
      </Link>

      <Card className="mb-6 overflow-hidden">
        <div className="h-24 bg-[var(--gradient-primary)]" />
        <CardContent className="-mt-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex items-end gap-4">
            <div className="rounded-full ring-4 ring-surface">
              <UserAvatar name={e.name} color={e.avatarColor} size={88} />
            </div>
            <div className="pb-2">
              <h1 className="text-2xl font-semibold tracking-tight">{e.name}</h1>
              <p className="text-sm text-muted-foreground">{e.title} • {e.department}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="outline">{e.id}</Badge>
                <Badge className={e.status === "Active" ? "bg-success/15 text-success border-0" : "bg-warning/15 text-warning border-0"}>{e.status}</Badge>
                <Badge variant="outline">{e.employmentType}</Badge>
              </div>
            </div>
          </div>
          <div className="flex gap-2 pb-2">
            <Button variant="outline" onClick={() => toast.success("Message sent")}><Mail className="mr-1.5 h-4 w-4"/>Message</Button>
            <Button onClick={() => toast.success("Edit drawer would open here")}><Edit3 className="mr-1.5 h-4 w-4"/>Edit</Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="job">Job & comp</TabsTrigger>
          <TabsTrigger value="leave">Leave</TabsTrigger>
          <TabsTrigger value="docs">Documents</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader><CardTitle className="text-base">Contact</CardTitle></CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <Field icon={Mail} label="Email" value={e.email}/>
              <Field icon={Phone} label="Phone" value={e.phone}/>
              <Field icon={MapPin} label="Location" value={e.location}/>
              <Field icon={Calendar} label="Joined" value={e.joined}/>
              <Field icon={Building2} label="Department" value={e.department}/>
              <Field icon={Building2} label="Manager" value={e.manager ?? "—"}/>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-base">Leave balance</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              <Bar label="Annual" used={20 - e.leaveBalance} total={20}/>
              <Bar label="Sick" used={3} total={10}/>
              <Bar label="Personal" used={1} total={5}/>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="job">
          <Card>
            <CardHeader><CardTitle className="text-base">Job & compensation</CardTitle></CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <Field icon={Building2} label="Title" value={e.title}/>
              <Field icon={Building2} label="Department" value={e.department}/>
              <Field icon={Calendar} label="Employment type" value={e.employmentType}/>
              <Field icon={MapPin} label="Work location" value={e.location}/>
              <Field icon={Calendar} label="Start date" value={e.joined}/>
              <Field icon={Building2} label="Cost center" value="CC-220 Engineering"/>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="leave">
          <Card><CardContent className="p-0">
            <table className="w-full text-sm">
              <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
                <tr><th className="px-4 py-2.5 text-left">Type</th><th className="px-4 py-2.5 text-left">From</th><th className="px-4 py-2.5 text-left">To</th><th className="px-4 py-2.5 text-left">Days</th><th className="px-4 py-2.5 text-left">Status</th></tr>
              </thead>
              <tbody>
                {myLeaves.length === 0 && <tr><td colSpan={5} className="p-8 text-center text-muted-foreground">No leave records.</td></tr>}
                {myLeaves.map(l => (
                  <tr key={l.id} className="border-t">
                    <td className="px-4 py-3">{l.type}</td>
                    <td className="px-4 py-3 tabular-nums">{l.from}</td>
                    <td className="px-4 py-3 tabular-nums">{l.to}</td>
                    <td className="px-4 py-3 tabular-nums">{l.days}</td>
                    <td className="px-4 py-3"><Badge className={
                      l.status === "Approved" ? "bg-success/15 text-success border-0" :
                      l.status === "Rejected" ? "bg-destructive/15 text-destructive border-0" :
                      "bg-warning/15 text-warning border-0"
                    }>{l.status}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent></Card>
        </TabsContent>

        <TabsContent value="docs">
          <Card><CardContent className="p-6 text-sm text-muted-foreground">Document vault coming soon.</CardContent></Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function Field({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid h-9 w-9 place-items-center rounded-lg bg-muted text-muted-foreground"><Icon className="h-4 w-4" /></div>
      <div className="min-w-0">
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-medium truncate">{value}</div>
      </div>
    </div>
  );
}

function Bar({ label, used, total }: { label: string; used: number; total: number }) {
  const pct = (used/total) * 100;
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span className="font-medium tabular-nums">{used}/{total} days</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted">
        <div className="h-full bg-primary" style={{ width: `${pct}%` }}/>
      </div>
    </div>
  );
}
