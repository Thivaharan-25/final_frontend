import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, StatCard } from "@/components/onevo/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, CalendarDays, TrendingUp, Briefcase } from "lucide-react";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer,
  Tooltip, XAxis, YAxis, Cell, PieChart, Pie, Legend,
} from "recharts";
import { departmentsList, employees, headcountTrend } from "@/mock/data";
import { UserAvatar } from "@/components/onevo/Avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/_app/hr/overview")({
  head: () => ({ meta: [{ title: "HR overview — ONEVO" }] }),
  component: HrOverview,
});

const colors = ["#00B78E","#00A3E0","#F5A623","#7C3AED","#EC4899","#10B981","#F97316","#6366F1","#14B8A6","#EF4444"];

function HrOverview() {
  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title="HR overview" description="Workforce composition, leave and hiring signals." actions={
        <Button>+ Add employee</Button>
      }/>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total employees" value={employees.length} icon={Users} delta="+3 QTD" deltaType="up" />
        <StatCard label="Open roles" value={6} icon={Briefcase} delta="3 in interview" deltaType="neutral" />
        <StatCard label="Leave today" value={4} icon={CalendarDays} hint="2 sick • 2 annual" />
        <StatCard label="Avg. tenure" value="3.2y" icon={TrendingUp} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Headcount over time</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={headcountTrend}>
                <defs>
                  <linearGradient id="hc2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00B78E" stopOpacity={0.5}/>
                    <stop offset="100%" stopColor="#00B78E" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3}/>
                <XAxis dataKey="month" tick={{fontSize:12}}/><YAxis tick={{fontSize:12}}/>
                <Tooltip />
                <Area type="monotone" dataKey="value" stroke="#00B78E" fill="url(#hc2)" strokeWidth={2}/>
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Department mix</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={departmentsList} dataKey="headcount" nameKey="name" innerRadius={55} outerRadius={95} paddingAngle={2}>
                  {departmentsList.map((_,i) => <Cell key={i} fill={colors[i]} />)}
                </Pie>
                <Legend wrapperStyle={{fontSize:11}} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Headcount by department</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentsList}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3}/>
                <XAxis dataKey="name" tick={{fontSize:11}} interval={0} angle={-25} textAnchor="end" height={70}/>
                <YAxis tick={{fontSize:12}}/>
                <Tooltip />
                <Bar dataKey="headcount" radius={[6,6,0,0]}>
                  {departmentsList.map((_,i) => <Cell key={i} fill={colors[i]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">New joiners</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {employees.slice(0,5).map(e => (
              <Link key={e.id} to="/hr/employees/$id" params={{id:e.id}} className="flex items-center gap-3 rounded-md p-2 hover:bg-muted/40">
                <UserAvatar name={e.name} color={e.avatarColor} />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium truncate">{e.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{e.title}</div>
                </div>
                <Badge variant="outline" className="text-[10px]">{e.department}</Badge>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
