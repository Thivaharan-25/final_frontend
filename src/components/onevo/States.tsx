import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Inbox, Lock, ShieldAlert, AlertTriangle, Loader2, Sparkles, Wifi, HardDrive, Plug } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function EmptyState({
  icon: Icon = Inbox, title, description, action,
}: { icon?: LucideIcon; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="grid place-items-center rounded-xl border border-dashed bg-surface px-6 py-14 text-center">
      <div className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-muted">
        <Icon className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="text-sm font-semibold">{title}</div>
      {description && <p className="mt-1 max-w-sm text-xs text-muted-foreground">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function LoadingSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 rounded-md border bg-surface p-3">
          <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-muted" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-1/3 animate-pulse rounded bg-muted" />
            <div className="h-2.5 w-2/3 animate-pulse rounded bg-muted/70" />
          </div>
          <div className="h-6 w-16 animate-pulse rounded bg-muted" />
        </div>
      ))}
    </div>
  );
}

export function LoadingChart() {
  return (
    <div className="flex h-[260px] flex-col justify-end gap-2 p-2">
      <div className="flex flex-1 items-end gap-2">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex-1 animate-pulse rounded-t bg-muted" style={{ height: `${30 + (i*7)%65}%` }} />
        ))}
      </div>
    </div>
  );
}

export function LockedModule({
  module, description, requiredPlan = "Business",
}: { module: string; description?: string; requiredPlan?: string }) {
  return (
    <Card className="overflow-hidden">
      <div className="relative grid place-items-center bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 px-6 py-16 text-center">
        <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-primary/10">
          <Lock className="h-6 w-6 text-primary" />
        </div>
        <div className="text-base font-semibold">{module} is locked on your current plan</div>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          {description ?? `Upgrade to the ${requiredPlan} plan to unlock this module for your tenant.`}
        </p>
        <div className="mt-5 flex gap-2">
          <Button className="gap-1.5"><Sparkles className="h-4 w-4" /> Upgrade plan</Button>
          <Button variant="outline">Contact sales</Button>
        </div>
        <div className="mt-6 text-[11px] uppercase tracking-wider text-muted-foreground">
          Required plan · {requiredPlan}
        </div>
      </div>
    </Card>
  );
}

export function PermissionDenied({
  requiredRole, requiredModule, dashboardHref, dashboardLabel = "Back to my dashboard",
}: { requiredRole?: string; requiredModule?: string; dashboardHref?: string; dashboardLabel?: string }) {
  return (
    <div className="grid place-items-center px-6 py-20 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-destructive/10">
        <ShieldAlert className="h-6 w-6 text-destructive" />
      </div>
      <div className="text-base font-semibold">You don't have access to this page</div>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">
        Your current role doesn't include permissions to view this content.
        {requiredRole && ` This page requires the ${requiredRole} role.`}
        {requiredModule && ` Required module: ${requiredModule}.`}
      </p>
      <div className="mt-5 flex gap-2">
        {dashboardHref ? (
          <Link to={dashboardHref as any}><Button>{dashboardLabel}</Button></Link>
        ) : (
          <Button variant="ghost">{dashboardLabel}</Button>
        )}
        <Button variant="outline">Request access</Button>
      </div>
    </div>
  );
}

export function TenantSuspended() {
  return (
    <div className="m-6 rounded-xl border border-destructive/30 bg-destructive/5 p-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="mt-0.5 h-5 w-5 text-destructive" />
        <div>
          <div className="text-sm font-semibold text-destructive">Tenant suspended</div>
          <p className="mt-1 text-xs text-muted-foreground">Acme Corp's subscription is past due. Read-only access until billing is resolved.</p>
          <Button size="sm" className="mt-3 h-8" variant="outline">Resolve billing</Button>
        </div>
      </div>
    </div>
  );
}

export function AITokensReached() {
  return (
    <div className="rounded-lg border border-warning/40 bg-warning/5 p-4">
      <div className="flex items-start gap-3">
        <Sparkles className="mt-0.5 h-5 w-5 text-warning" />
        <div className="flex-1">
          <div className="text-sm font-semibold">AI token limit reached</div>
          <p className="mt-0.5 text-xs text-muted-foreground">Your tenant used 100% of this month's AI tokens. Resets on the 1st.</p>
        </div>
        <Button size="sm" className="h-8">Buy add-on</Button>
      </div>
    </div>
  );
}

export function StorageReached() {
  return (
    <div className="rounded-lg border border-warning/40 bg-warning/5 p-4">
      <div className="flex items-start gap-3">
        <HardDrive className="mt-0.5 h-5 w-5 text-warning" />
        <div className="flex-1">
          <div className="text-sm font-semibold">Storage 95% full</div>
          <p className="mt-0.5 text-xs text-muted-foreground">95.2 GB of 100 GB used. New uploads will fail soon.</p>
        </div>
        <Button size="sm" variant="outline" className="h-8">Manage storage</Button>
      </div>
    </div>
  );
}

export function IntegrationFailed({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3">
      <Plug className="h-4 w-4 text-destructive" />
      <div className="flex-1">
        <div className="text-sm font-medium">{name} sync failed</div>
        <div className="text-[11px] text-muted-foreground">Last error: 401 Unauthorized · 12 minutes ago</div>
      </div>
      <Button size="sm" variant="outline" className="h-7 text-xs">Reconnect</Button>
    </div>
  );
}

export function AgentOffline({ count = 4 }: { count?: number }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-warning/30 bg-warning/5 p-3">
      <Wifi className="h-4 w-4 text-warning" />
      <div className="flex-1">
        <div className="text-sm font-medium">{count} monitoring agents offline</div>
        <div className="text-[11px] text-muted-foreground">No heartbeat in &gt; 30 minutes — devices may be powered off</div>
      </div>
      <Button size="sm" variant="outline" className="h-7 text-xs">View devices</Button>
    </div>
  );
}

export function InlineLoader({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
      <Loader2 className="h-3.5 w-3.5 animate-spin" />{label}
    </div>
  );
}
