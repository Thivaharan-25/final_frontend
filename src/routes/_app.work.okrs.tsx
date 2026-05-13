import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/onevo/StatCard";
import { Target, TrendingUp, ChevronDown, Plus } from "lucide-react";

export const Route = createFileRoute("/_app/work/okrs")({ component: OKRsPage });

interface KR { name: string; progress: number; current: string; target: string; status: "On track" | "At risk" | "Off track" | "Done"; }
interface OKR { id: string; objective: string; owner: string; quarter: string; krs: KR[]; children?: OKR[]; }

const tree: OKR[] = [
  {
    id: "O-1",
    objective: "Become the default work platform for mid-market HR teams",
    owner: "Carlos Garcia (CEO)",
    quarter: "Q2 2026",
    krs: [
      { name: "Reach $4M ARR", progress: 72, current: "$2.9M", target: "$4M", status: "On track" },
      { name: "120 net new tenants", progress: 58, current: "70", target: "120", status: "At risk" },
      { name: "Logo NRR ≥ 115%", progress: 90, current: "112%", target: "115%", status: "On track" },
    ],
    children: [
      {
        id: "O-1-1",
        objective: "Engineering — ship Mobile + Monitoring GA",
        owner: "Olivia Smith (Eng)",
        quarter: "Q2 2026",
        krs: [
          { name: "Mobile app GA released", progress: 80, current: "RC2", target: "GA", status: "On track" },
          { name: "Monitoring agent crash-free ≥ 99.5%", progress: 95, current: "99.4%", target: "99.5%", status: "On track" },
          { name: "P0 bugs in last sprint = 0", progress: 100, current: "0", target: "0", status: "Done" },
        ],
      },
      {
        id: "O-1-2",
        objective: "Sales — fill mid-market pipeline",
        owner: "Sara Lopez (Sales)",
        quarter: "Q2 2026",
        krs: [
          { name: "$8M qualified pipeline", progress: 45, current: "$3.6M", target: "$8M", status: "Off track" },
          { name: "30 enterprise demos / month", progress: 67, current: "20", target: "30", status: "At risk" },
        ],
      },
    ],
  },
  {
    id: "O-2",
    objective: "Make ONEVO the most trusted monitoring platform",
    owner: "Hiro Tanaka (IT)",
    quarter: "Q2 2026",
    krs: [
      { name: "Pass SOC 2 Type II audit", progress: 60, current: "Phase 2/4", target: "Issued", status: "On track" },
      { name: "Privacy center adoption ≥ 80%", progress: 72, current: "72%", target: "80%", status: "On track" },
    ],
  },
];

const statusColor = {
  "On track": "bg-primary/15 text-primary",
  "At risk": "bg-warning/15 text-warning",
  "Off track": "bg-destructive/15 text-destructive",
  "Done": "bg-secondary/15 text-secondary",
};

function OKRCard({ okr, depth = 0 }: { okr: OKR; depth?: number }) {
  const avg = Math.round(okr.krs.reduce((s, k) => s + k.progress, 0) / okr.krs.length);
  return (
    <div style={{ marginLeft: depth * 24 }}>
      <Card className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              <div className="text-sm font-semibold">{okr.objective}</div>
            </div>
            <div className="mt-1 text-xs text-muted-foreground">{okr.owner} · {okr.quarter}</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-semibold">{avg}%</div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Progress</div>
          </div>
        </div>
        <Progress value={avg} className="mt-2 h-1.5" />
        <div className="mt-3 space-y-2">
          {okr.krs.map(kr => (
            <div key={kr.name} className="rounded-md border bg-surface p-2.5">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">{kr.name}</span>
                <Badge className={`${statusColor[kr.status]} border-0 text-[10px]`}>{kr.status}</Badge>
              </div>
              <div className="mt-1.5 flex items-center gap-3">
                <Progress value={kr.progress} className="h-1.5 flex-1" />
                <span className="text-xs font-medium tabular-nums">{kr.current} / {kr.target}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
      {okr.children && (
        <div className="mt-3 space-y-3 border-l-2 border-dashed border-muted pl-4">
          <div className="ml-2 flex items-center gap-1 text-[11px] text-muted-foreground"><ChevronDown className="h-3 w-3" /> Aligned objectives</div>
          {okr.children.map(c => <OKRCard key={c.id} okr={c} depth={0} />)}
        </div>
      )}
    </div>
  );
}

function OKRsPage() {
  return (
    <div>
      <PageHeader title="OKRs" description="Objectives and key results aligned across the organization." actions={<Button size="sm" className="gap-1.5"><Plus className="h-4 w-4" /> New objective</Button>} />
      <div className="space-y-5 p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="Active objectives" value={6} icon={Target} delta="Q2 2026" deltaType="neutral" />
          <StatCard label="Key results" value={14} icon={TrendingUp} delta="9 on track" deltaType="up" />
          <StatCard label="At risk" value={3} icon={Target} delta="needs attention" deltaType="down" />
          <StatCard label="Org alignment" value="78%" icon={TrendingUp} delta="↑ 12 pts" deltaType="up" />
        </div>
        <div className="space-y-5">
          {tree.map(o => <OKRCard key={o.id} okr={o} />)}
        </div>
      </div>
    </div>
  );
}
