import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "@/components/onevo/StatCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { calendarEvents } from "@/mock/data";

export const Route = createFileRoute("/_app/hr/calendar")({
  head: () => ({ meta: [{ title: "Calendar — ONEVO" }] }),
  component: CalendarPage,
});

const typeColor: Record<string,string> = {
  Holiday: "bg-destructive/15 text-destructive",
  Leave: "bg-warning/15 text-warning",
  Meeting: "bg-primary/15 text-primary",
  Birthday: "bg-secondary text-foreground",
};

function CalendarPage() {
  const [cur, setCur] = useState(new Date(2026, 4, 1)); // May 2026
  const year = cur.getFullYear(), month = cur.getMonth();
  const first = new Date(year, month, 1);
  const startDow = first.getDay();
  const daysInMonth = new Date(year, month+1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i=0;i<startDow;i++) cells.push(null);
  for (let d=1;d<=daysInMonth;d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  const monthName = first.toLocaleString("en-US",{month:"long",year:"numeric"});

  return (
    <div className="p-4 md:p-6 lg:p-8">
      <PageHeader title="Calendar" description="Holidays, leaves and team events."
        actions={<>
          <Button variant="outline" size="icon" onClick={()=>setCur(new Date(year,month-1,1))}><ChevronLeft className="h-4 w-4"/></Button>
          <div className="px-2 text-sm font-medium tabular-nums">{monthName}</div>
          <Button variant="outline" size="icon" onClick={()=>setCur(new Date(year,month+1,1))}><ChevronRight className="h-4 w-4"/></Button>
        </>}
      />
      <Card className="overflow-hidden">
        <div className="grid grid-cols-7 border-b bg-muted/40 text-center text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(d => <div key={d} className="p-2.5">{d}</div>)}
        </div>
        <div className="grid grid-cols-7">
          {cells.map((d,i) => {
            const date = d ? `${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}` : "";
            const events = calendarEvents.filter(e => e.date === date);
            return (
              <div key={i} className="min-h-[110px] border-b border-r p-2 last:border-r-0">
                {d && (
                  <>
                    <div className="mb-1 text-xs font-medium text-muted-foreground">{d}</div>
                    <div className="space-y-1">
                      {events.map(e => (
                        <div key={e.id} className={`truncate rounded px-1.5 py-0.5 text-[11px] font-medium ${typeColor[e.type]}`}>{e.title}</div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </Card>
      <div className="mt-4 flex flex-wrap gap-2">
        {Object.keys(typeColor).map(t => (
          <Badge key={t} className={`${typeColor[t]} border-0`}>{t}</Badge>
        ))}
      </div>
    </div>
  );
}
