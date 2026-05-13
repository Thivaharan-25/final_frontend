import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { workLocations } from "@/mock/phase2";
import { employees } from "@/mock/data";
import { UserAvatar } from "@/components/onevo/Avatar";
import { MapPin, Building2, Home, Car } from "lucide-react";

const modeIcon = { office: Building2, remote: Home, field: Car };
const modeBg = { office: "bg-primary/10 text-primary", remote: "bg-secondary text-secondary-foreground", field: "bg-warning/15 text-warning" };

const empMap = Object.fromEntries(employees.map(e => [e.id, e]));

export const Route = createFileRoute("/_app/monitoring/locations")({
  component: () => {
    const byCity: Record<string, typeof workLocations> = {};
    workLocations.forEach(l => { (byCity[l.location] = byCity[l.location] || []).push(l); });
    return (
      <div>
        <PageHeader title="Work locations" description="Where your team is working from today — opt-in location sharing." />
        <div className="space-y-4 p-6">
          <Card className="p-0 overflow-hidden">
            <div className="relative h-72 bg-gradient-to-br from-secondary/30 via-muted to-primary/10">
              <div className="absolute inset-0 grid place-items-center text-muted-foreground">
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 h-8 w-8" />
                  <div className="text-sm">Interactive world map (mock)</div>
                  <div className="text-xs">{workLocations.length} employees across {Object.keys(byCity).length} locations</div>
                </div>
              </div>
              {workLocations.slice(0,12).map((l, i) => (
                <div key={i} className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-4 ring-primary/30" style={{
                  left: `${((l.lng + 180) / 360) * 100}%`,
                  top: `${((90 - l.lat) / 180) * 100}%`,
                }} />
              ))}
            </div>
          </Card>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(byCity).map(([city, list]) => {
              const Icon = modeIcon[list[0].mode];
              return (
                <Card key={city} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-2">
                      <div className={`grid h-9 w-9 place-items-center rounded-md ${modeBg[list[0].mode]}`}><Icon className="h-4 w-4" /></div>
                      <div>
                        <div className="text-sm font-medium">{city}</div>
                        <div className="text-xs text-muted-foreground capitalize">{list[0].mode}</div>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[10px]">{list.length}</Badge>
                  </div>
                  <div className="mt-3 flex -space-x-2">
                    {list.slice(0,6).map(l => {
                      const e = empMap[l.employeeId];
                      return e ? <UserAvatar key={l.employeeId} name={e.name} color={e.avatarColor} size={24} className="ring-2 ring-surface" /> : null;
                    })}
                    {list.length > 6 && <div className="grid h-6 w-6 place-items-center rounded-full bg-muted text-[10px] font-medium ring-2 ring-surface">+{list.length-6}</div>}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    );
  },
});
