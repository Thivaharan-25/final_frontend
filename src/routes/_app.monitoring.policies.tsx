import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/onevo/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { monitoringPolicy } from "@/mock/phase2";
import { Save, History } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/_app/monitoring/policies")({
  component: () => (
    <div>
      <PageHeader title="Monitoring policy" description="Tenant-wide defaults. Per-employee overrides apply on top of these settings."
        actions={<><Button variant="outline" size="sm"><History className="mr-1.5 h-3.5 w-3.5"/>Version history</Button><Button size="sm" onClick={()=>toast.success("Policy saved")}><Save className="mr-1.5 h-3.5 w-3.5"/>Save</Button></>} />
      <div className="grid gap-4 p-6 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2 space-y-6">
          <div>
            <Label className="text-sm font-medium">Tracking mode</Label>
            <p className="text-xs text-muted-foreground">Choose how aggressive the default monitoring should be.</p>
            <RadioGroup defaultValue={monitoringPolicy.trackingMode} className="mt-3 grid grid-cols-3 gap-2">
              {["minimal","balanced","strict"].map(m => (
                <div key={m} className="rounded-md border p-3 has-[input:checked]:border-primary has-[input:checked]:bg-primary/5">
                  <RadioGroupItem value={m} id={m} className="mb-2" />
                  <Label htmlFor={m} className="text-sm font-medium capitalize">{m}</Label>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    {m==="minimal" && "Login + agent health only"}
                    {m==="balanced" && "Apps, URLs, idle (recommended)"}
                    {m==="strict" && "Apps, URLs, screenshots, idle"}
                  </p>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div>
            <Label className="text-sm font-medium">Work hours</Label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              <div><Label className="text-xs text-muted-foreground">Start</Label><Input type="time" defaultValue={monitoringPolicy.workHours.start} /></div>
              <div><Label className="text-xs text-muted-foreground">End</Label><Input type="time" defaultValue={monitoringPolicy.workHours.end} /></div>
              <div><Label className="text-xs text-muted-foreground">Timezone</Label><Input defaultValue={monitoringPolicy.workHours.timezone} /></div>
            </div>
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-medium">What to capture</Label>
            {[
              ["App usage", monitoringPolicy.capture.appUsage],
              ["URL tracking (domains only)", monitoringPolicy.capture.urlTracking],
              ["Idle detection", monitoringPolicy.capture.idleDetection],
              ["Periodic screenshots (blurred)", monitoringPolicy.capture.screenshots],
              ["Keystroke counts (no content)", monitoringPolicy.capture.keystrokes],
              ["Webcam snapshots", monitoringPolicy.capture.webcam],
            ].map(([label, val]) => (
              <div key={label as string} className="flex items-center justify-between">
                <div className="text-sm">{label}</div>
                <Switch defaultChecked={val as boolean} />
              </div>
            ))}
          </div>

          <div>
            <Label className="text-sm font-medium">Screenshot interval — every {monitoringPolicy.capture.screenshotInterval} minutes</Label>
            <Slider defaultValue={[monitoringPolicy.capture.screenshotInterval]} min={5} max={60} step={5} className="mt-3" />
          </div>

          <div>
            <Label className="text-sm font-medium">Data retention — {monitoringPolicy.retentionDays} days</Label>
            <Slider defaultValue={[monitoringPolicy.retentionDays]} min={7} max={365} step={1} className="mt-3" />
          </div>
        </Card>

        <Card className="p-5 space-y-4">
          <div>
            <Label className="text-sm font-medium">Privacy guarantees</Label>
            <p className="text-xs text-muted-foreground">Cannot be disabled — built into the platform.</p>
          </div>
          {[
            ["Pause outside work hours", monitoringPolicy.privacy.pauseOutsideWorkHours],
            ["Blur all screenshots", monitoringPolicy.privacy.blurScreenshots],
            ["Skip incognito browsing", monitoringPolicy.privacy.incognitoMode],
            ["Employees can pause", monitoringPolicy.privacy.employeeCanPause],
            ["Employees can view their data", monitoringPolicy.privacy.employeeViewableData],
          ].map(([label, val]) => (
            <div key={label as string} className="flex items-center justify-between rounded-md border p-3">
              <div className="text-xs">{label}</div>
              <Badge className="bg-success/10 text-success border-success/30" variant="outline">{val ? "On" : "Off"}</Badge>
            </div>
          ))}
        </Card>
      </div>
    </div>
  ),
});
