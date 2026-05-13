import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { subscription, moduleEntitlements } from "@/mock/phase2";
import { Check, Lock, Sparkles, Zap, HardDrive, Users, ArrowUpRight } from "lucide-react";
import { StatCard } from "@/components/onevo/StatCard";

const statusCfg = {
  enabled: { label: "Enabled", cls: "bg-success/10 text-success border-success/30", icon: Check },
  trial: { label: "Trial", cls: "bg-accent/15 text-accent-foreground border-accent/30", icon: Sparkles },
  locked: { label: "Locked", cls: "bg-muted text-muted-foreground border-border", icon: Lock },
  disabled: { label: "Disabled", cls: "bg-muted text-muted-foreground border-border", icon: Lock },
};

export const Route = createFileRoute("/_app/settings/subscription")({
  component: () => {
    const tokenPct = (subscription.aiTokens.used/subscription.aiTokens.total)*100;
    const storagePct = (subscription.storage.used/subscription.storage.total)*100;
    const seatPct = (subscription.seats.used/subscription.seats.total)*100;
    return (
      <div>
        <PageHeader title="Subscription & entitlements" description={`${subscription.plan} plan · renews ${subscription.renewsOn}`}
          actions={<><Button variant="outline" size="sm">Billing portal</Button><Button size="sm" className="bg-gradient-to-r from-primary to-secondary text-white">Upgrade plan</Button></>} />
        <div className="space-y-5 p-6">
          {tokenPct > 25 && (
            <Card className="border-warning/40 bg-warning/5 p-4 flex items-center gap-3">
              <Zap className="h-5 w-5 text-warning" />
              <div className="flex-1">
                <div className="text-sm font-medium">You've used 28% of your AI tokens this month</div>
                <div className="text-xs text-muted-foreground">Heavy AI use? Consider the Scale plan for 2M tokens / mo.</div>
              </div>
              <Button size="sm">View plans</Button>
            </Card>
          )}

          <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
            <StatCard label="Plan" value={subscription.plan} hint={subscription.mrr+" MRR"} icon={Sparkles} />
            <StatCard label="Seats" value={`${subscription.seats.used}/${subscription.seats.total}`} icon={Users} />
            <StatCard label="AI tokens" value={`${(subscription.aiTokens.used/1000).toFixed(0)}k`} hint={`of ${(subscription.aiTokens.total/1000).toFixed(0)}k`} icon={Zap} />
            <StatCard label="Storage" value={`${subscription.storage.used} GB`} hint={`of ${subscription.storage.total} GB`} icon={HardDrive} />
          </div>

          <Card className="p-5 space-y-4">
            <div className="text-sm font-medium">Usage this billing period</div>
            <div>
              <div className="flex justify-between text-xs"><span>Seats</span><span className="tabular-nums">{subscription.seats.used} / {subscription.seats.total}</span></div>
              <Progress value={seatPct} className="mt-1 h-2" />
            </div>
            <div>
              <div className="flex justify-between text-xs"><span>AI tokens</span><span className="tabular-nums">{subscription.aiTokens.used.toLocaleString()} / {subscription.aiTokens.total.toLocaleString()}</span></div>
              <Progress value={tokenPct} className="mt-1 h-2" />
            </div>
            <div>
              <div className="flex justify-between text-xs"><span>Work Management storage</span><span className="tabular-nums">{subscription.storage.used} / {subscription.storage.total} GB</span></div>
              <Progress value={storagePct} className="mt-1 h-2" />
            </div>
          </Card>

          <div>
            <div className="mb-3 text-sm font-medium">Modules</div>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
              {moduleEntitlements.map(m => {
                const cfg = statusCfg[m.status];
                const Icon = cfg.icon;
                return (
                  <Card key={m.key} className={`p-4 ${m.status==="locked"?"opacity-75":""}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-medium">{m.name}</div>
                        <div className="mt-0.5 text-xs text-muted-foreground">{m.description}</div>
                      </div>
                      <Badge variant="outline" className={`text-[10px] ${cfg.cls}`}><Icon className="mr-1 h-3 w-3" />{cfg.label}</Badge>
                    </div>
                    {m.status === "trial" && (
                      <div className="mt-3 rounded-md bg-accent/10 p-2 text-xs text-accent-foreground">{m.trialDaysLeft} days left in trial</div>
                    )}
                    {m.status === "locked" && (
                      <Button size="sm" variant="outline" className="mt-3 w-full">Upgrade to unlock <ArrowUpRight className="ml-1 h-3 w-3" /></Button>
                    )}
                    {m.status === "trial" && (
                      <Button size="sm" className="mt-3 w-full">Add to plan</Button>
                    )}
                  </Card>
                );
              })}
            </div>
          </div>

          <Card className="bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-base font-semibold">Ready for more?</div>
                <p className="mt-1 max-w-xl text-sm text-muted-foreground">Scale plan unlocks Compliance, Performance reviews, Billing & expenses, and 2M AI tokens / mo.</p>
              </div>
              <div className="flex gap-2"><Link to="/dashboard"><Button variant="outline">Compare plans</Button></Link><Button className="bg-gradient-to-r from-primary to-secondary text-white">Upgrade →</Button></div>
            </div>
          </Card>
        </div>
      </div>
    );
  },
});
