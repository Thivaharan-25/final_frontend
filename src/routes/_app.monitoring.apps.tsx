import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { appUsage } from "@/mock/phase2";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { ArrowDown, ArrowUp } from "lucide-react";

const catColor: Record<string, string> = {
  productive: "bg-primary/15 text-primary border-primary/30",
  neutral: "bg-secondary text-secondary-foreground border-transparent",
  distracting: "bg-warning/15 text-warning border-warning/30",
};

export const Route = createFileRoute("/_app/monitoring/apps")({
  component: () => (
    <div>
      <PageHeader title="App & website usage" description="Aggregate usage across all monitored employees in the last 7 days." />
      <div className="space-y-4 p-6">
        <Card className="p-4">
          <div className="mb-3 text-sm font-medium">Top 10 apps by total hours</div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={[...appUsage].sort((a,b)=>b.hours-a.hours).slice(0,10)}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="var(--color-muted-foreground)" angle={-20} textAnchor="end" height={70} />
              <YAxis tick={{ fontSize: 11 }} stroke="var(--color-muted-foreground)" />
              <Tooltip contentStyle={{ background: "var(--color-surface)", border: "1px solid var(--color-border)", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="hours" fill="var(--color-primary)" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-0">
          <div className="border-b px-4 py-3 text-sm font-medium">All applications</div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Application</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Active users</TableHead>
                <TableHead className="text-right">Total hours</TableHead>
                <TableHead className="text-right">Δ vs prev</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {appUsage.map(a => (
                <TableRow key={a.name}>
                  <TableCell className="font-medium">{a.name}</TableCell>
                  <TableCell><Badge variant="outline" className={`text-[10px] ${catColor[a.category]}`}>{a.category}</Badge></TableCell>
                  <TableCell className="text-right tabular-nums">{a.users}</TableCell>
                  <TableCell className="text-right tabular-nums">{a.hours}</TableCell>
                  <TableCell className={`text-right tabular-nums ${a.pctChange>0?"text-success":a.pctChange<0?"text-destructive":"text-muted-foreground"}`}>
                    <span className="inline-flex items-center gap-1">
                      {a.pctChange>0?<ArrowUp className="h-3 w-3"/>:a.pctChange<0?<ArrowDown className="h-3 w-3"/>:null}
                      {Math.abs(a.pctChange)}%
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>
    </div>
  ),
});
