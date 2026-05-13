import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/onevo/StatCard";
import { UserAvatar } from "@/components/onevo/Avatar";
import { Users, Calendar as CalendarIcon } from "lucide-react";

export const Route = createFileRoute("/_app/work/resources")({ component: ResourcesPage });

const team = [
  { name: "Wei Chen", color: "#0EA5E9", role: "DevOps", skills: ["Infra","K8s"], cap: 40, allocs: [40, 40, 38, 35] },
  { name: "Noah Kim", color: "#F5A623", role: "Data Scientist", skills: ["ML","Python"], cap: 40, allocs: [25, 30, 32, 28] },
  { name: "Aarav Sharma", color: "#00B78E", role: "Senior Eng", skills: ["iOS","Swift"], cap: 40, allocs: [38, 40, 40, 42] },
  { name: "Mei Lin", color: "#7C3AED", role: "Frontend", skills: ["React","TS"], cap: 40, allocs: [44, 40, 38, 35] },
  { name: "Sara Lopez", color: "#EC4899", role: "QA", skills: ["Cypress","Mobile"], cap: 40, allocs: [20, 22, 30, 36] },
  { name: "Liam Johnson", color: "#F97316", role: "Designer", skills: ["Figma"], cap: 40, allocs: [32, 35, 38, 40] },
];

const weeks = ["May 12", "May 19", "May 26", "Jun 02"];

const availability = [
  { date: "Wed May 14", who: "Wei Chen", reason: "Public holiday (IN)" },
  { date: "Thu May 15", who: "Sara Lopez", reason: "PTO" },
  { date: "Fri May 16", who: "Mei Lin", reason: "WFH" },
];

function heat(load: number, cap: number) {
  const ratio = load / cap;
  if (ratio > 1.05) return "bg-destructive/70";
  if (ratio > 0.9) return "bg-warning/70";
  if (ratio > 0.6) return "bg-primary/60";
  return "bg-primary/20";
}

function ResourcesPage() {
  return (
    <div>
      <PageHeader title="Resource planning" description="Team capacity, allocations, and upcoming availability." />
      <div className="space-y-5 p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="Team size" value={team.length} icon={Users} delta="6 in plan" deltaType="neutral" />
          <StatCard label="Avg utilization" value={`${Math.round(team.reduce((s, t) => s + t.allocs.reduce((a, b) => a + b, 0) / 4, 0) / team.length / 40 * 100)}%`} icon={Users} delta="target 80%" deltaType="up" />
          <StatCard label="Overallocated" value={team.filter(t => t.allocs.some(a => a > t.cap)).length} icon={Users} delta="needs reshuffle" deltaType="down" accent="destructive" />
          <StatCard label="Out next 4 weeks" value={availability.length} icon={CalendarIcon} delta="1 holiday, 1 PTO" deltaType="neutral" />
        </div>

        <Card className="overflow-hidden">
          <div className="border-b bg-surface px-4 py-3 text-sm font-semibold">Capacity heatmap (hours / week)</div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-surface text-xs">
                <tr><th className="px-3 py-2 text-left">Member</th>{weeks.map(w => <th key={w} className="px-3 py-2 text-center font-medium text-muted-foreground">{w}</th>)}<th className="px-3 py-2 text-center">Capacity</th></tr>
              </thead>
              <tbody>
                {team.map(t => (
                  <tr key={t.name} className="border-t">
                    <td className="px-3 py-2"><div className="flex items-center gap-2"><UserAvatar name={t.name} color={t.color} size={28} /><div><div className="font-medium">{t.name}</div><div className="text-[11px] text-muted-foreground">{t.role}</div></div></div></td>
                    {t.allocs.map((h, i) => (
                      <td key={i} className="px-2 py-2 text-center">
                        <div className={`mx-auto grid h-9 w-16 place-items-center rounded text-xs font-medium text-foreground/90 ${heat(h, t.cap)}`}>{h}h</div>
                      </td>
                    ))}
                    <td className="px-3 py-2 text-center text-xs text-muted-foreground">{t.cap}h</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-3 border-t bg-surface px-4 py-2 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded bg-primary/20" /> Light</span>
            <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded bg-primary/60" /> Healthy</span>
            <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded bg-warning/70" /> Near cap</span>
            <span className="inline-flex items-center gap-1"><span className="h-3 w-3 rounded bg-destructive/70" /> Over</span>
          </div>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-4">
            <div className="mb-3 text-sm font-semibold">Team availability</div>
            <div className="space-y-2">
              {availability.map(a => (
                <div key={a.date+a.who} className="flex items-center justify-between rounded-md border bg-surface p-2.5">
                  <div><div className="text-sm font-medium">{a.who}</div><div className="text-xs text-muted-foreground">{a.date}</div></div>
                  <Badge variant="outline" className="text-[10px]">{a.reason}</Badge>
                </div>
              ))}
            </div>
            <Button size="sm" variant="outline" className="mt-3 w-full">Open team calendar</Button>
          </Card>
          <Card className="p-4">
            <div className="mb-3 text-sm font-semibold">Skills available</div>
            <div className="flex flex-wrap gap-2">
              {Array.from(new Set(team.flatMap(t => t.skills))).map(s => (
                <Badge key={s} variant="outline">{s}</Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
