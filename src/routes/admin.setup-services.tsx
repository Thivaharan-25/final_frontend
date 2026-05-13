import { createFileRoute } from "@tanstack/react-router";
import { AdminCard, AdminPageHeader, AdminStatusBadge } from "@/components/onevo/AdminPrimitives";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { setupServices } from "@/mock/platform";

export const Route = createFileRoute("/admin/setup-services")({
  component: () => (
    <div className="space-y-5 p-6">
      <AdminPageHeader
        title="Setup services"
        description="Implementation services delivered by the ONEVO team during customer onboarding."
      />
      <AdminCard className="p-0">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Service</TableHead>
              <TableHead>Related module</TableHead>
              <TableHead>Pricing</TableHead>
              <TableHead>Checklist</TableHead>
              <TableHead>Default status</TableHead>
              <TableHead>Owner</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {setupServices.map((s) => (
              <TableRow key={s.key}>
                <TableCell className="text-sm font-medium">{s.name}</TableCell>
                <TableCell>
                  <AdminStatusBadge>{s.relatedModule}</AdminStatusBadge>
                </TableCell>
                <TableCell>
                  <AdminStatusBadge>{s.included ? "Included" : "Paid add-on"}</AdminStatusBadge>
                </TableCell>
                <TableCell className="text-xs tabular-nums">{s.checklistItems} items</TableCell>
                <TableCell>
                  <AdminStatusBadge
                    tone={s.status === "in_progress" ? "warning" : "neutral"}
                    className="capitalize"
                  >
                    {s.status.replace(/_/g, " ")}
                  </AdminStatusBadge>
                </TableCell>
                <TableCell className="text-xs">{s.owner}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </AdminCard>
    </div>
  ),
});
