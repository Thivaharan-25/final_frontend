import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { AdminCard, AdminPageHeader, AdminStatusBadge } from "@/components/onevo/AdminPrimitives";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { platformActivity } from "@/mock/platform";

export const Route = createFileRoute("/admin/activity")({
  component: ActivityPage,
});

function ActivityPage() {
  const [q, setQ] = useState("");
  const filtered = platformActivity.filter(
    (a) =>
      !q ||
      a.event.toLowerCase().includes(q.toLowerCase()) ||
      a.tenant.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="space-y-5 p-6">
      <AdminPageHeader
        title="Activity log"
        description="Implementation actions, customer changes and platform events."
      />
      <AdminCard className="p-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(event) => setQ(event.target.value)}
            placeholder="Search by event or customer..."
            className="h-9 pl-9"
          />
        </div>
      </AdminCard>
      <AdminCard className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Time</TableHead>
              <TableHead>Actor</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Event</TableHead>
              <TableHead>Severity</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((a) => (
              <TableRow key={a.id}>
                <TableCell className="whitespace-nowrap text-xs tabular-nums">
                  {new Date(a.at).toLocaleString()}
                </TableCell>
                <TableCell className="text-xs">{a.actor}</TableCell>
                <TableCell className="text-xs font-medium">{a.tenant}</TableCell>
                <TableCell className="text-sm">{a.event}</TableCell>
                <TableCell>
                  <AdminStatusBadge
                    tone={
                      a.severity === "critical"
                        ? "danger"
                        : a.severity === "warning"
                          ? "warning"
                          : "neutral"
                    }
                    className="uppercase"
                  >
                    {a.severity}
                  </AdminStatusBadge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </AdminCard>
    </div>
  );
}
