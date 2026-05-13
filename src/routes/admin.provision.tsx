import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { PageHeader } from "@/components/onevo/StatCard";
import { Check, ArrowRight, ArrowLeft, PlayCircle, Package } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { moduleCatalog, setupTemplates, setupServices } from "@/mock/platform";

const steps = [
  "Customer profile",
  "Core package & commercial",
  "Add-on modules",
  "Usage limits",
  "Apply templates",
  "Setup services",
  "Owner invitation",
  "Activation checklist",
];

export const Route = createFileRoute("/admin/provision")({
  component: ProvisionWizard,
});

function ProvisionWizard() {
  const [step, setStep] = useState(0);
  const [modules, setModules] = useState<Record<string, boolean>>({ hr_core: true, work: true, monitoring: true, ai: true });
  const [services, setServices] = useState<Record<string, boolean>>({ emp_import: true, dept_setup: true, leave_policy: true, training: true });
  const [appliedTemplates, setAppliedTemplates] = useState<Record<string, boolean>>({});
  const [sendInviteNow, setSendInviteNow] = useState(true);

  const next = () => setStep(s => Math.min(steps.length - 1, s + 1));
  const prev = () => setStep(s => Math.max(0, s - 1));

  return (
    <div className="p-6 space-y-5">
      <PageHeader
        title="New customer setup"
        description="Implementation wizard — configure the customer environment before activation."
        actions={<Link to="/admin/tenants"><Button variant="outline" size="sm"><ArrowLeft className="mr-1.5 h-3.5 w-3.5"/>Cancel</Button></Link>}
      />

      <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
        <div className="space-y-1">
          {steps.map((s, i) => (
            <button key={s} onClick={()=>setStep(i)} className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-sm ${i===step?"bg-primary/10 text-primary font-medium":i<step?"text-foreground":"text-muted-foreground"}`}>
              <div className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${i<step?"bg-success text-success-foreground":i===step?"bg-primary text-primary-foreground":"bg-muted"}`}>
                {i<step?<Check className="h-3 w-3"/>:i+1}
              </div>
              {s}
            </button>
          ))}
        </div>

        <Card className="p-6 space-y-5">
          {step === 0 && (
            <div className="space-y-4">
              <div className="text-base font-semibold">Customer profile</div>
              <div className="grid gap-3 md:grid-cols-2">
                <div><Label className="text-xs">Company name</Label><Input placeholder="Acme Corporation"/></div>
                <div><Label className="text-xs">Tenant slug / subdomain</Label><Input placeholder="acme"/><div className="mt-1 text-[11px] text-muted-foreground">acme.onevo.work</div></div>
                <div><Label className="text-xs">Primary contact name</Label><Input placeholder="Jane Smith"/></div>
                <div><Label className="text-xs">Primary contact email</Label><Input type="email" placeholder="jane@acme.com"/></div>
                <div><Label className="text-xs">Country</Label>
                  <Select defaultValue="LK"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                    <SelectItem value="LK">Sri Lanka</SelectItem><SelectItem value="US">United States</SelectItem>
                    <SelectItem value="IN">India</SelectItem><SelectItem value="UK">United Kingdom</SelectItem>
                    <SelectItem value="SG">Singapore</SelectItem><SelectItem value="AE">UAE</SelectItem>
                  </SelectContent></Select>
                </div>
                <div><Label className="text-xs">Timezone</Label>
                  <Select defaultValue="Asia/Colombo"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                    <SelectItem value="Asia/Colombo">Asia/Colombo</SelectItem><SelectItem value="UTC">UTC</SelectItem>
                    <SelectItem value="America/New_York">America/New_York</SelectItem><SelectItem value="Asia/Singapore">Asia/Singapore</SelectItem>
                  </SelectContent></Select>
                </div>
                <div><Label className="text-xs">Currency</Label>
                  <Select defaultValue="USD"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                    <SelectItem value="USD">USD</SelectItem><SelectItem value="LKR">LKR</SelectItem><SelectItem value="EUR">EUR</SelectItem><SelectItem value="GBP">GBP</SelectItem>
                  </SelectContent></Select>
                </div>
                <div><Label className="text-xs">Industry</Label>
                  <Select defaultValue="Software"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                    <SelectItem value="Software">Software</SelectItem><SelectItem value="Manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="Retail">Retail</SelectItem><SelectItem value="Healthcare">Healthcare</SelectItem>
                    <SelectItem value="Financial">Financial Services</SelectItem><SelectItem value="BPO">BPO</SelectItem>
                  </SelectContent></Select>
                </div>
                <div><Label className="text-xs">Company size</Label>
                  <Select defaultValue="26-100"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                    <SelectItem value="1-25">1–25</SelectItem><SelectItem value="26-100">26–100</SelectItem>
                    <SelectItem value="101-500">101–500</SelectItem><SelectItem value="501-2000">501–2000</SelectItem>
                    <SelectItem value="2000+">2000+</SelectItem>
                  </SelectContent></Select>
                </div>
                <div><Label className="text-xs">Registration number (optional)</Label><Input placeholder="PV-12345"/></div>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div className="text-base font-semibold">Core package & commercial setup</div>
              <div className="text-xs text-muted-foreground">Every customer starts with a Core Package and a starter setup fee. This is not a self-serve subscription plan.</div>
              <div className="grid gap-3 md:grid-cols-3">
                {[
                  { name: "HR Core", desc: "HR-only foundation", fee: "$2,500", monthly: "$4 / user / mo" },
                  { name: "HR + Work", desc: "HR + Work Management", fee: "$4,500", monthly: "$8 / user / mo", highlighted: true },
                  { name: "Full Suite", desc: "HR + Work + Monitoring + AI", fee: "$7,500", monthly: "$14 / user / mo" },
                ].map((p, i) => (
                  <Card key={p.name} className={`p-4 cursor-pointer ${i === 1 ? "border-primary ring-1 ring-primary" : ""}`}>
                    <div className="flex items-center gap-2"><Package className="h-4 w-4 text-primary"/><div className="text-sm font-semibold">{p.name}</div></div>
                    <div className="mt-1 text-xs text-muted-foreground">{p.desc}</div>
                    <div className="mt-3 text-xs"><span className="text-muted-foreground">Setup fee:</span> <span className="font-semibold">{p.fee}</span></div>
                    <div className="text-xs"><span className="text-muted-foreground">Recurring:</span> <span className="font-semibold">{p.monthly}</span></div>
                  </Card>
                ))}
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                <div><Label className="text-xs">Starter / setup fee</Label><Input defaultValue="$4,500"/></div>
                <div><Label className="text-xs">Billing model</Label>
                  <Select defaultValue="monthly"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem><SelectItem value="annual">Annual</SelectItem>
                    <SelectItem value="one_time">One-time license + support</SelectItem>
                  </SelectContent></Select>
                </div>
                <div><Label className="text-xs">Payment mode</Label>
                  <Select defaultValue="manual"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                    <SelectItem value="manual">Manual invoice</SelectItem>
                    <SelectItem value="stripe">Stripe (placeholder)</SelectItem>
                    <SelectItem value="payhere">PayHere (placeholder)</SelectItem>
                  </SelectContent></Select>
                </div>
                <div><Label className="text-xs">Implementation start date</Label><Input type="date" defaultValue="2026-05-15"/></div>
                <div><Label className="text-xs">Target go-live date</Label><Input type="date" defaultValue="2026-06-30"/></div>
                <div><Label className="text-xs">Pricing override note</Label><Input placeholder="e.g. 10% partner discount"/></div>
              </div>
              <div><Label className="text-xs">Billing notes</Label><Textarea placeholder="PO required, NET-30, etc." rows={2}/></div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-3">
              <div className="text-base font-semibold">Add-on modules</div>
              <div className="text-xs text-muted-foreground">HR Core is required. Toggle add-ons as scoped in the customer contract.</div>
              <div className="grid gap-2 md:grid-cols-2">
                {moduleCatalog.map(m => {
                  const required = m.key === "hr_core";
                  const enabled = required || modules[m.key];
                  return (
                    <div key={m.key} className="flex items-start justify-between rounded-md border p-3">
                      <div className="min-w-0 pr-3">
                        <div className="flex items-center gap-2">
                          <div className="text-sm font-medium">{m.name}</div>
                          <Badge variant="outline" className="text-[10px] capitalize">{m.category === "core" ? "Required" : "Add-on"}</Badge>
                          {m.setupRequired && <Badge variant="outline" className="text-[10px] bg-warning/10 text-warning border-warning/30">Setup</Badge>}
                        </div>
                        <div className="text-[11px] text-muted-foreground mt-0.5">{m.description}</div>
                        <div className="text-[11px] text-muted-foreground mt-1"><span className="text-foreground font-medium">{m.price}</span> · Configuration: {enabled ? "pending" : "—"}</div>
                      </div>
                      <Switch checked={enabled} disabled={required || m.status === "inactive"} onCheckedChange={v => setModules(prev => ({ ...prev, [m.key]: v }))}/>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="text-base font-semibold">Usage limits</div>
              <div className="text-xs text-muted-foreground">Defined per the customer's contracted package and add-ons.</div>
              <div className="grid gap-3 md:grid-cols-2">
                <div><Label className="text-xs">Employee limit</Label><Input type="number" defaultValue={100}/></div>
                <div><Label className="text-xs">AI token limit (per month)</Label><Input type="number" defaultValue={500000}/></div>
                <div><Label className="text-xs">Storage limit (GB)</Label><Input type="number" defaultValue={250}/></div>
                <div><Label className="text-xs">Workspace limit</Label><Input type="number" defaultValue={20}/></div>
                <div><Label className="text-xs">Repository integrations limit</Label><Input type="number" defaultValue={10}/></div>
                <div><Label className="text-xs">Document storage (GB)</Label><Input type="number" defaultValue={100}/></div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3">
              <div className="text-base font-semibold">Apply templates</div>
              <div className="text-xs text-muted-foreground">Pre-configure the tenant with proven implementation templates.</div>
              <div className="space-y-3">
                {Array.from(new Set(setupTemplates.map(t => t.category))).map(cat => (
                  <div key={cat}>
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground mb-1">{cat}</div>
                    <div className="grid gap-2 md:grid-cols-2">
                      {setupTemplates.filter(t => t.category === cat).map(t => (
                        <label key={t.key} className="flex items-center gap-2 rounded-md border p-2 cursor-pointer hover:bg-muted/40">
                          <Checkbox checked={!!appliedTemplates[t.key]} onCheckedChange={v => setAppliedTemplates(prev => ({ ...prev, [t.key]: !!v }))}/>
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-medium truncate">{t.name}</div>
                            <div className="text-[10px] text-muted-foreground">{t.items} items</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-3">
              <div className="text-base font-semibold">Setup services</div>
              <div className="text-xs text-muted-foreground">Configure which implementation services apply to this customer.</div>
              <div className="space-y-2">
                {setupServices.map(s => (
                  <div key={s.key} className="flex items-start gap-3 rounded-md border p-3">
                    <Checkbox checked={!!services[s.key]} onCheckedChange={v => setServices(prev => ({ ...prev, [s.key]: !!v }))} className="mt-1"/>
                    <div className="flex-1">
                      <div className="flex items-center gap-2"><div className="text-sm font-medium">{s.name}</div>
                        <Badge variant="outline" className="text-[10px]">{s.relatedModule}</Badge>
                        <Badge variant="outline" className={`text-[10px] ${s.included ? "bg-success/10 text-success border-success/30" : "bg-accent/15 text-accent-foreground border-accent/30"}`}>{s.included ? "Included" : "Paid add-on"}</Badge>
                      </div>
                      <div className="text-[11px] text-muted-foreground mt-0.5">{s.checklistItems} checklist items · Owner: {s.owner}</div>
                    </div>
                    <Select defaultValue="not_required">
                      <SelectTrigger className="w-36 h-8 text-xs"><SelectValue/></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="included">Included</SelectItem>
                        <SelectItem value="paid">Paid add-on</SelectItem>
                        <SelectItem value="not_required">Not required</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 6 && (
            <div className="space-y-4">
              <div className="text-base font-semibold">Tenant owner invitation</div>
              <div className="text-xs text-muted-foreground">Invite the customer's primary admin who will own the tenant after activation.</div>
              <div className="grid gap-3 md:grid-cols-2">
                <div><Label className="text-xs">Owner name</Label><Input placeholder="Jane Smith"/></div>
                <div><Label className="text-xs">Owner email</Label><Input type="email" placeholder="jane@acme.com"/></div>
                <div><Label className="text-xs">Owner role</Label>
                  <Select defaultValue="tenant_owner"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent>
                    <SelectItem value="tenant_owner">Tenant Owner</SelectItem>
                    <SelectItem value="hr_admin">HR Admin (alt)</SelectItem>
                  </SelectContent></Select>
                </div>
              </div>
              <div className="flex items-center gap-2 rounded-md border p-3">
                <Switch checked={sendInviteNow} onCheckedChange={setSendInviteNow}/>
                <div className="text-xs"><span className="font-medium">Send invite immediately on activation</span><div className="text-muted-foreground text-[11px]">Otherwise the invite is queued and can be sent later from the customer detail page.</div></div>
              </div>
            </div>
          )}

          {step === 7 && (
            <div className="space-y-4">
              <div className="text-base font-semibold">Activation checklist</div>
              <div className="text-xs text-muted-foreground">All required items must be complete before the customer tenant can be activated.</div>
              <div className="space-y-2">
                {[
                  ["Customer profile complete", true],
                  ["Core package selected", true],
                  ["Commercial terms configured", true],
                  ["Add-on modules selected", true],
                  ["Usage limits configured", true],
                  ["Templates applied", true],
                  ["Setup services confirmed", true],
                  ["Owner invitation ready", true],
                  ["Required configuration complete", true],
                  ["Branding configured", false],
                  ["Ready for go-live", true],
                ].map(([label, ok]) => (
                  <div key={label as string} className="flex items-center gap-2 rounded-md border p-2 text-sm">
                    <Check className={`h-4 w-4 ${ok ? "text-success" : "text-muted-foreground/40"}`}/>
                    <span className={ok ? "" : "text-muted-foreground"}>{label as string}</span>
                    {!ok && <Badge variant="outline" className="ml-auto text-[10px] bg-warning/10 text-warning border-warning/30">Optional</Badge>}
                  </div>
                ))}
              </div>
              <Card className="p-4 bg-success/5 border-success/30">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">Ready to activate customer tenant</div>
                    <div className="text-[11px] text-muted-foreground">All required steps complete. Owner invitation will be sent on activation.</div>
                  </div>
                  <Button onClick={() => toast.success("Customer tenant activated")}><PlayCircle className="mr-1.5 h-3.5 w-3.5"/>Activate customer tenant</Button>
                </div>
              </Card>
            </div>
          )}

          <div className="flex items-center justify-between border-t pt-4">
            <Button variant="outline" size="sm" onClick={prev} disabled={step === 0}><ArrowLeft className="mr-1.5 h-3.5 w-3.5"/>Back</Button>
            <div className="text-xs text-muted-foreground">Step {step + 1} of {steps.length}</div>
            {step < steps.length - 1 ? (
              <Button size="sm" onClick={next}>Next<ArrowRight className="ml-1.5 h-3.5 w-3.5"/></Button>
            ) : (
              <Button size="sm" variant="outline" onClick={() => toast.success("Draft saved")}>Save draft</Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
