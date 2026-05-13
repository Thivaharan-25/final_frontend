import { createFileRoute } from "@tanstack/react-router";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AdminCard,
  AdminPageHeader,
  AdminSecondaryButton,
  AdminStatusBadge,
} from "@/components/onevo/AdminPrimitives";
import { platformJobs } from "@/mock/platform";
import { RotateCw } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/jobs")({
  component: () => (
    <div className="p-6 space-y-5">
      <AdminPageHeader
        title="Platform jobs"
        description="Background jobs running across the ONEVO platform."
      />
      <AdminCard className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Job</TableHead>
              <TableHead>Schedule</TableHead>
              <TableHead>Last run</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Failed</TableHead>
              <TableHead className="w-24"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {platformJobs.map((j) => (
              <TableRow key={j.key}>
                <TableCell className="text-sm font-medium">{j.name}</TableCell>
                <TableCell className="text-xs">{j.schedule}</TableCell>
                <TableCell className="text-xs tabular-nums">
                  {new Date(j.lastRun).toLocaleString()}
                </TableCell>
                <TableCell>
                  <AdminStatusBadge
                    tone={
                      j.status === "failed"
                        ? "danger"
                        : j.status === "warning"
                          ? "warning"
                          : "neutral"
                    }
                  >
                    {j.status}
                  </AdminStatusBadge>
                </TableCell>
                <TableCell className="text-xs tabular-nums">{j.duration}</TableCell>
                <TableCell className="text-xs tabular-nums">{j.failedCount}</TableCell>
                <TableCell>
                  <AdminSecondaryButton
                    size="sm"
                    className="h-7 text-[11px]"
                    onClick={() => toast.info("Retry queued")}
                  >
                    <RotateCw className="mr-1 h-3 w-3" />
                    Retry
                  </AdminSecondaryButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </AdminCard>
    </div>
  ),
});
