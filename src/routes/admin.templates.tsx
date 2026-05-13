import { createFileRoute } from "@tanstack/react-router";
import {
  AdminCard,
  AdminPageHeader,
  AdminPrimaryButton,
  AdminSecondaryButton,
  AdminStatusBadge,
} from "@/components/onevo/AdminPrimitives";
import { setupTemplates } from "@/mock/platform";
import { FileStack, Plus } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/templates")({
  component: () => {
    const cats = Array.from(new Set(setupTemplates.map((t) => t.category)));
    return (
      <div className="p-6 space-y-5">
        <AdminPageHeader
          title="Setup templates"
          description="Pre-built configurations the implementation team can apply to new customers."
          actions={
            <AdminPrimaryButton size="sm">
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              New template
            </AdminPrimaryButton>
          }
        />
        <div className="space-y-5">
          {cats.map((cat) => (
            <div key={cat}>
              <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                {cat}
              </div>
              <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                {setupTemplates
                  .filter((t) => t.category === cat)
                  .map((t) => (
                    <AdminCard key={t.key} className="p-4 space-y-2">
                      <div className="flex items-center gap-2">
                        <FileStack className="h-4 w-4 text-[#1E1E1E]" />
                        <div className="text-sm font-semibold">{t.name}</div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <AdminStatusBadge>{t.items} items</AdminStatusBadge>
                        <AdminStatusBadge>Available</AdminStatusBadge>
                      </div>
                      <div className="flex gap-2 pt-1">
                        <AdminSecondaryButton
                          size="sm"
                          className="h-7 text-[11px]"
                          onClick={() => toast.info("Preview template")}
                        >
                          Preview
                        </AdminSecondaryButton>
                        <AdminPrimaryButton
                          size="sm"
                          className="h-7 text-[11px]"
                          onClick={() => toast.success("Applied to customer")}
                        >
                          Apply to customer
                        </AdminPrimaryButton>
                      </div>
                    </AdminCard>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  },
});
