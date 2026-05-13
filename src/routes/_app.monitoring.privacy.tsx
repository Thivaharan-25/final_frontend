import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { ShieldCheck, Eye, Pause, Camera, Globe, Clock, FileText, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

const principles = [
  { icon: Eye, title: "Transparent monitoring", body: "Every employee can see exactly what's tracked on their device, in real time." },
  { icon: Pause, title: "Pause anytime", body: "Employees can pause monitoring during private breaks. Pauses are logged but not detailed." },
  { icon: Camera, title: "Blurred screenshots", body: "Screenshots — when enabled — are blurred and stored encrypted at rest." },
  { icon: Globe, title: "URL hashing", body: "URLs beyond domain are stored as one-way hashes by default." },
  { icon: Clock, title: "Work-hours only", body: "Tracking pauses automatically outside the configured work window." },
  { icon: Lock, title: "Encrypted storage", body: "All monitoring data is encrypted with per-tenant keys (AES-256)." },
];

export const Route = createFileRoute("/_app/monitoring/privacy")({
  component: () => (
    <div>
      <PageHeader title="Privacy center" description="ONEVO Monitoring is built privacy-first. Review and control what's collected for every employee."
        actions={<><Button variant="outline" size="sm"><FileText className="mr-1.5 h-3.5 w-3.5"/>Privacy notice (PDF)</Button><Button size="sm">Edit policy</Button></>} />
      <div className="space-y-5 p-6">
        <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 p-6 border-primary/20">
          <div className="flex items-start gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground"><ShieldCheck className="h-6 w-6" /></div>
            <div className="flex-1">
              <div className="text-lg font-semibold">Your monitoring is GDPR-aligned</div>
              <p className="mt-1 max-w-2xl text-sm text-muted-foreground">All collection requires opt-in by employee, has a defined retention period, and can be exported or deleted on request. Your DPO has signed off on the current configuration.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge variant="outline" className="bg-surface">GDPR · EU</Badge>
                <Badge variant="outline" className="bg-surface">SOC 2 Type II</Badge>
                <Badge variant="outline" className="bg-surface">ISO 27001</Badge>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {principles.map(p => (
            <Card key={p.title} className="p-4">
              <div className="grid h-9 w-9 place-items-center rounded-md bg-primary/10 text-primary"><p.icon className="h-4 w-4" /></div>
              <div className="mt-3 text-sm font-medium">{p.title}</div>
              <div className="mt-1 text-xs text-muted-foreground">{p.body}</div>
            </Card>
          ))}
        </div>

        <Card className="p-0">
          <div className="border-b p-4 text-sm font-medium">Employee-facing controls</div>
          <div className="divide-y">
            {[
              ["Allow employees to view all data collected about them", true],
              ["Allow employees to pause monitoring during work hours", true],
              ["Show a system tray indicator while tracking is active", true],
              ["Allow employees to download a personal monitoring export", true],
              ["Notify employees of policy changes (in-app + email)", true],
            ].map(([label, val]) => (
              <div key={label as string} className="flex items-center justify-between p-4">
                <div className="text-sm">{label}</div>
                <Switch defaultChecked={val as boolean} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  ),
});
