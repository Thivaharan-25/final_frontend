import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { ArrowDown, ArrowUp } from "lucide-react";

export function StatCard({
  label, value, delta, deltaType, icon: Icon, hint, className, accent,
}: {
  label: string; value: string | number;
  delta?: string | number; deltaType?: "up" | "down" | "neutral";
  icon?: LucideIcon; hint?: string; className?: string;
  accent?: "primary" | "warning" | "destructive" | "success";
}) {
  let dt = deltaType;
  let dStr: string | undefined = typeof delta === "string" ? delta : undefined;
  if (typeof delta === "number") {
    dt = dt ?? (delta > 0 ? "up" : delta < 0 ? "down" : "neutral");
    dStr = `${delta > 0 ? "+" : ""}${delta}%`;
  }
  const accentClasses: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    warning: "bg-warning/15 text-warning",
    destructive: "bg-destructive/10 text-destructive",
    success: "bg-success/10 text-success",
  };
  const aClass = accentClasses[accent ?? "primary"];
  return (
    <Card className={cn("border-border shadow-[var(--shadow-card)]", className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</div>
            <div className="mt-2 text-2xl font-semibold tabular-nums">{value}</div>
          </div>
          {Icon && (
            <div className={cn("grid h-9 w-9 place-items-center rounded-lg", aClass)}>
              <Icon className="h-4 w-4" />
            </div>
          )}
        </div>
        {(dStr || hint) && (
          <div className="mt-3 flex items-center gap-1.5 text-xs">
            {dStr && (
              <span className={cn(
                "inline-flex items-center gap-0.5 font-medium",
                dt === "up" && "text-success",
                dt === "down" && "text-destructive",
                dt === "neutral" && "text-muted-foreground",
              )}>
                {dt === "up" && <ArrowUp className="h-3 w-3" />}
                {dt === "down" && <ArrowDown className="h-3 w-3" />}
                {dStr}
              </span>
            )}
            {hint && <span className="text-muted-foreground">{hint}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function PageHeader({
  title, description, actions,
}: { title: string; description?: string; actions?: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}
