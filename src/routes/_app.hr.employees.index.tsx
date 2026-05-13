import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageHeader } from "@/components/onevo/StatCard";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/onevo/Avatar";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Search, Download, Plus } from "lucide-react";
import { employees } from "@/mock/data";

export const Route = createFileRoute("/_app/hr/employees/")({
  head: () => ({ meta: [{ title: "Employees — ONEVO" }] }),
  component: EmployeesPage,
});

const departments = ["All", ...Array.from(new Set(employees.map(e => e.department)))];

function EmployeesPage() {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("All");
  const [status, setStatus] = useState("All");

  const filtered = useMemo(() => employees.filter(e => {
    const matchQ = !q || (e.name + e.title + e.email + e.id).toLowerCase().includes(q.toLowerCase());
    const matchDept = dept === "All" || e.department === dept;
    const matchStatus = status === "All" || e.status === status;
    return matchQ && matchDept && matchStatus;
  }), [q, dept, status]);

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title="Employees" description={`${filtered.length} of ${employees.length} people`}
        actions={<>
          <Button variant="outline" className="gap-1.5"><Download className="h-4 w-4" /> Export</Button>
          <Button className="gap-1.5"><Plus className="h-4 w-4" /> Add employee</Button>
        </>} />

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 border-b p-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name, title, email…" className="pl-9 h-9 bg-surface-alt border-transparent" />
          </div>
          <Select value={dept} onValueChange={setDept}>
            <SelectTrigger className="h-9 w-[180px]"><SelectValue placeholder="Department" /></SelectTrigger>
            <SelectContent>{departments.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
          </Select>
          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="h-9 w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              {["All","Active","On Leave","Probation","Inactive"].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="hidden md:block">
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 text-left">Employee</th>
                <th className="px-4 py-2.5 text-left">Department</th>
                <th className="px-4 py-2.5 text-left">Location</th>
                <th className="px-4 py-2.5 text-left">Type</th>
                <th className="px-4 py-2.5 text-left">Status</th>
                <th className="px-4 py-2.5 text-left">Joined</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(e => (
                <tr key={e.id} className="border-t hover:bg-muted/40">
                  <td className="px-4 py-3">
                    <Link to="/hr/employees/$id" params={{id:e.id}} className="flex items-center gap-3">
                      <UserAvatar name={e.name} color={e.avatarColor} size={34} />
                      <div className="min-w-0">
                        <div className="font-medium truncate">{e.name}</div>
                        <div className="text-xs text-muted-foreground truncate">{e.title} • {e.id}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-4 py-3">{e.department}</td>
                  <td className="px-4 py-3 text-muted-foreground">{e.location}</td>
                  <td className="px-4 py-3"><Badge variant="outline" className="text-[10px]">{e.employmentType}</Badge></td>
                  <td className="px-4 py-3">
                    <Badge className={
                      e.status === "Active" ? "bg-success/15 text-success border-0" :
                      e.status === "On Leave" ? "bg-warning/15 text-warning border-0" :
                      e.status === "Probation" ? "bg-secondary/40 text-foreground border-0" :
                      "bg-muted text-muted-foreground border-0"
                    }>{e.status}</Badge>
                  </td>
                  <td className="px-4 py-3 tabular-nums text-muted-foreground">{e.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ul className="divide-y md:hidden">
          {filtered.map(e => (
            <li key={e.id}>
              <Link to="/hr/employees/$id" params={{id:e.id}} className="flex items-center gap-3 p-3 hover:bg-muted/40">
                <UserAvatar name={e.name} color={e.avatarColor} size={40} />
                <div className="min-w-0 flex-1">
                  <div className="font-medium truncate">{e.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{e.title} • {e.department}</div>
                </div>
                <Badge variant="outline" className="text-[10px]">{e.status}</Badge>
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
