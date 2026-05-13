import { Badge } from "@/components/ui/badge";
import type { Severity } from "@/mock/phase2";

const map: Record<Severity, string> = {
  info: "bg-muted text-muted-foreground border-transparent",
  low: "bg-secondary text-secondary-foreground border-transparent",
  medium: "bg-warning/15 text-warning border-warning/30",
  high: "bg-destructive/10 text-destructive border-destructive/30",
  critical: "bg-destructive text-destructive-foreground border-transparent",
};

export function SeverityBadge({ severity }: { severity: Severity }) {
  return (
    <Badge variant="outline" className={`capitalize text-[10px] font-medium ${map[severity]}`}>
      {severity}
    </Badge>
  );
}

export function StatusDot({ status }: { status: "online" | "offline" | "needs_update" | "uninstalled" | string }) {
  const color = status === "online" ? "bg-success"
    : status === "needs_update" ? "bg-warning"
    : status === "offline" ? "bg-muted-foreground"
    : "bg-destructive";
  return <span className={`inline-block h-2 w-2 rounded-full ${color}`} />;
}
