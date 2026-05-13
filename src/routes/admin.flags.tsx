import { createFileRoute } from "@tanstack/react-router";
import { Flag } from "lucide-react";
import { AdminCard, AdminPageHeader, AdminStatusBadge } from "@/components/onevo/AdminPrimitives";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { featureFlags } from "@/mock/platform";

export const Route = createFileRoute("/admin/flags")({
  component: () => (
    <div className="space-y-5 p-6">
      <AdminPageHeader
        title="Feature flags"
        description="Control rollout of new features across customer tenants."
      />
      <div className="grid gap-3 md:grid-cols-2">
        {featureFlags.map((f) => (
          <AdminCard key={f.key} className="space-y-2 p-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <Flag className="h-4 w-4 text-[#1E1E1E]" />
                <div className="text-sm font-semibold">{f.name}</div>
              </div>
              <AdminStatusBadge
                tone={f.rollout === "beta" ? "warning" : "neutral"}
                className="uppercase"
              >
                {f.rollout}
              </AdminStatusBadge>
            </div>
            <div className="text-xs text-muted-foreground">{f.description}</div>
            <div className="flex items-center justify-between pt-1">
              <div className="text-[11px] text-muted-foreground">Active in {f.tenants} tenants</div>
              <Select defaultValue={f.rollout}>
                <SelectTrigger className="h-8 w-32 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="off">Off</SelectItem>
                  <SelectItem value="internal">Internal</SelectItem>
                  <SelectItem value="beta">Beta</SelectItem>
                  <SelectItem value="ga">GA</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </AdminCard>
        ))}
      </div>
    </div>
  ),
});
