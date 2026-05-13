import type { ReactNode } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function AdminPageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-[#111111]">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function AdminCard({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <Card className={cn("rounded-lg border-[#DDE1E7] bg-white shadow-none", className)}>
      {children}
    </Card>
  );
}

export function AdminPrimaryButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      className={cn("border-[#1E1E1E] bg-[#1E1E1E] text-white hover:bg-[#111]", className)}
      {...props}
    />
  );
}

export function AdminSecondaryButton({ className, variant = "outline", ...props }: ButtonProps) {
  return (
    <Button
      variant={variant}
      className={cn("admin-chrome-neutral border-[#D7D9DE] bg-white text-[#1E1E1E]", className)}
      {...props}
    />
  );
}

export function AdminChromeIconButton({ className, variant = "ghost", ...props }: ButtonProps) {
  return (
    <Button
      variant={variant}
      size="icon"
      className={cn("admin-chrome-neutral border-[#D7D9DE] bg-white text-[#1E1E1E]", className)}
      {...props}
    />
  );
}

export function AdminStatusBadge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "warning" | "danger";
  className?: string;
}) {
  const tones = {
    neutral: "border-[#D7D9DE] bg-white text-[#1E1E1E]",
    warning: "border-warning/30 bg-warning/10 text-warning",
    danger: "border-destructive/30 bg-destructive/10 text-destructive",
  };
  return (
    <Badge variant="outline" className={cn("text-[10px]", tones[tone], className)}>
      {children}
    </Badge>
  );
}
