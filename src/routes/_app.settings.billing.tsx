import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { StatCard } from "@/components/onevo/StatCard";
import { CreditCard, Receipt, Users, Sparkles, HardDrive, Download } from "lucide-react";

export const Route = createFileRoute("/_app/settings/billing")({ component: BillingPage });

const invoices = [
  { id: "INV-2026-0042", date: "May 01, 2026", amount: "$2,940.00", status: "Paid" },
  { id: "INV-2026-0031", date: "Apr 01, 2026", amount: "$2,940.00", status: "Paid" },
  { id: "INV-2026-0019", date: "Mar 01, 2026", amount: "$2,710.00", status: "Paid" },
  { id: "INV-2026-0008", date: "Feb 01, 2026", amount: "$2,710.00", status: "Paid" },
];

function BillingPage() {
  return (
    <div>
      <PageHeader title="Billing" description="Plan, invoices, payment method, and usage." actions={<Button size="sm" variant="outline" className="gap-1.5"><Download className="h-4 w-4" /> Export invoices</Button>} />
      <div className="space-y-5 p-6">
        <div className="grid gap-4 md:grid-cols-4">
          <StatCard label="Plan" value="Business" icon={Receipt} delta="$2,940 / mo" deltaType="neutral" />
          <StatCard label="Seats" value="142 / 150" icon={Users} delta="95% used" deltaType="up" />
          <StatCard label="AI tokens" value="1.8M / 2M" icon={Sparkles} delta="resets 1st" deltaType="neutral" />
          <StatCard label="Storage" value="74 / 100 GB" icon={HardDrive} delta="74% used" deltaType="up" />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2 p-4">
            <div className="mb-3 flex items-center justify-between"><div className="text-sm font-semibold">Usage this period</div><Badge variant="outline" className="text-[10px]">May 01 – May 31</Badge></div>
            <div className="space-y-4">
              {[
                { name: "Seats", used: 142, cap: 150, label: "users active" },
                { name: "AI tokens", used: 1.8, cap: 2.0, label: "M tokens" },
                { name: "Storage", used: 74, cap: 100, label: "GB" },
                { name: "Workflow runs", used: 4200, cap: 10000, label: "runs" },
              ].map(u => (
                <div key={u.name}>
                  <div className="mb-1 flex items-center justify-between text-xs"><span className="font-medium">{u.name}</span><span className="text-muted-foreground tabular-nums">{u.used} / {u.cap} {u.label}</span></div>
                  <Progress value={(u.used / u.cap) * 100} className="h-1.5" />
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-4">
            <div className="mb-3 text-sm font-semibold">Payment method</div>
            <div className="rounded-lg border bg-gradient-to-br from-primary/10 to-secondary/10 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold"><CreditCard className="h-4 w-4 text-primary" /> Visa •••• 4242</div>
              <div className="mt-2 text-xs text-muted-foreground">Expires 09/28 · Carlos Garcia</div>
            </div>
            <Button size="sm" variant="outline" className="mt-3 w-full">Update payment method</Button>
            <div className="mt-4 text-xs text-muted-foreground">Next charge: <b className="text-foreground">June 1 · $2,940.00</b></div>
          </Card>
        </div>

        <Card className="overflow-hidden">
          <div className="border-b bg-surface px-4 py-3 text-sm font-semibold">Invoice history</div>
          <div className="divide-y">
            {invoices.map(i => (
              <div key={i.id} className="grid grid-cols-[1.5fr_1fr_1fr_auto_auto] items-center gap-3 px-4 py-3 text-sm">
                <div className="font-medium">{i.id}</div>
                <div className="text-muted-foreground">{i.date}</div>
                <div className="tabular-nums">{i.amount}</div>
                <Badge className="border-0 bg-primary/15 text-primary text-[10px]">{i.status}</Badge>
                <Button size="sm" variant="ghost" className="h-7 w-7 p-0"><Download className="h-4 w-4" /></Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
