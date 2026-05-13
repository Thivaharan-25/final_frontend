import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Plus } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AdminCard,
  AdminPageHeader,
  AdminPrimaryButton,
  AdminSecondaryButton,
  AdminStatusBadge,
} from "@/components/onevo/AdminPrimitives";

export const Route = createFileRoute("/admin/subscription-plans")({
  component: SubscriptionPlansPage,
});

type CompanyBand = "1-25" | "26-50" | "51-200" | "201-500" | "501-2000" | "2000+";

type PlanModule = {
  key: string;
  name: string;
  monthly: number;
  annual: number;
  license: number;
  maintenanceRate: number;
};

type Plan = {
  id: string;
  name: string;
  band: CompanyBand;
  modules: string[];
  monthly: number;
  annual: number;
  license: number;
  maintenance: number;
};

const companyBands: CompanyBand[] = ["1-25", "26-50", "51-200", "201-500", "501-2000", "2000+"];

const planModules: PlanModule[] = [
  {
    key: "core_hr",
    name: "Core HR",
    monthly: 6.5,
    annual: 70.2,
    license: 120,
    maintenanceRate: 0.18,
  },
  {
    key: "org_structure",
    name: "Org Structure",
    monthly: 1.5,
    annual: 16.2,
    license: 30,
    maintenanceRate: 0.12,
  },
  {
    key: "attendance_leave",
    name: "Attendance and Leave",
    monthly: 2.5,
    annual: 27,
    license: 45,
    maintenanceRate: 0.15,
  },
  {
    key: "monitoring_agent",
    name: "Monitoring Agent",
    monthly: 8,
    annual: 86.4,
    license: 90,
    maintenanceRate: 0.2,
  },
  {
    key: "foundation_automation",
    name: "Foundation Automation",
    monthly: 1,
    annual: 10.8,
    license: 20,
    maintenanceRate: 0.1,
  },
];

const seededPlans: Plan[] = [
  {
    id: "starter",
    name: "Starter HR",
    band: "1-25",
    modules: ["core_hr", "org_structure"],
    monthly: 8,
    annual: 86.4,
    license: 150,
    maintenance: 25.2,
  },
  {
    id: "growth",
    name: "Growth Suite",
    band: "51-200",
    modules: ["core_hr", "attendance_leave", "foundation_automation"],
    monthly: 10,
    annual: 108,
    license: 185,
    maintenance: 30.1,
  },
];

function SubscriptionPlansPage() {
  const [plans, setPlans] = useState(seededPlans);
  const [editing, setEditing] = useState(false);
  const [planName, setPlanName] = useState("");
  const [description, setDescription] = useState("");
  const [tierLabel, setTierLabel] = useState("Starter");
  const [band, setBand] = useState<CompanyBand>("51-200");
  const [selectedModules, setSelectedModules] = useState<string[]>(["core_hr"]);

  const selectedCatalogModules = useMemo(
    () => planModules.filter((module) => selectedModules.includes(module.key)),
    [selectedModules],
  );

  const totals = useMemo(() => {
    const monthly = selectedCatalogModules.reduce((sum, module) => sum + module.monthly, 0);
    const annual = selectedCatalogModules.reduce((sum, module) => sum + module.annual, 0);
    const license = selectedCatalogModules.reduce((sum, module) => sum + module.license, 0);
    const maintenance = selectedCatalogModules.reduce(
      (sum, module) => sum + module.license * module.maintenanceRate,
      0,
    );
    return { monthly, annual, license, maintenance };
  }, [selectedCatalogModules]);

  const toggleModule = (key: string, checked: boolean) => {
    setSelectedModules((current) =>
      checked ? [...current, key] : current.filter((moduleKey) => moduleKey !== key),
    );
  };

  const savePlan = () => {
    setPlans((current) => [
      ...current,
      {
        id: `plan_${Date.now()}`,
        name: planName.trim() || "New subscription plan",
        band,
        modules: selectedModules,
        monthly: totals.monthly,
        annual: totals.annual,
        license: totals.license,
        maintenance: totals.maintenance,
      },
    ]);
    setEditing(false);
    setPlanName("");
    setDescription("");
    setTierLabel("Starter");
    setBand("51-200");
    setSelectedModules(["core_hr"]);
  };

  if (editing) {
    return (
      <div className="min-h-full bg-[#F7F8FA]">
        <div className="border-b bg-white px-5 py-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-lg font-semibold">New subscription plan</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Defines catalog defaults including subscription overrides, full-license total, and
                annual maintenance fee from selected modules.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <AdminSecondaryButton onClick={() => setEditing(false)}>Cancel</AdminSecondaryButton>
              <AdminPrimaryButton onClick={savePlan}>
                <Check className="h-4 w-4" />
                Save plan
              </AdminPrimaryButton>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-5 xl:grid-cols-[minmax(0,1fr)_310px]">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="plan-name">Plan name*</Label>
              <Input
                id="plan-name"
                value={planName}
                onChange={(event) => setPlanName(event.target.value)}
                placeholder="e.g. Regional Growth"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="plan-description">Description</Label>
              <Input
                id="plan-description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Commercial positioning..."
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tier-label">Tier label</Label>
              <Input
                id="tier-label"
                value={tierLabel}
                onChange={(event) => setTierLabel(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Company size (for bracket match)</Label>
              <Select value={band} onValueChange={(value) => setBand(value as CompanyBand)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {companyBands.map((companyBand) => (
                    <SelectItem key={companyBand} value={companyBand}>
                      {companyBand}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="text-xs text-muted-foreground">
                Drives module bracket rows below. Same bands as tenant wizard.
              </div>
            </div>

            <AdminCard className="space-y-4 p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Catalog defaults (USD, stored on plan)
              </div>
              <div className="grid gap-3 md:grid-cols-4">
                <DefaultField label="default_override_price_monthly" value={totals.monthly} />
                <DefaultField label="default_override_price_annual" value={totals.annual} />
                <DefaultField label="default_license_amount" value={totals.license} />
                <DefaultField label="default_maintenance_fee_annual" value={totals.maintenance} />
              </div>
              <div className="text-xs text-muted-foreground">
                Changing modules or size band refreshes these catalog fields. Maintenance is summed
                from selected modules' full-license maintenance rates.
              </div>
            </AdminCard>

            <div className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Modules in plan
              </div>
              <AdminCard className="overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Module</TableHead>
                      <TableHead className="text-right">Monthly</TableHead>
                      <TableHead className="text-right">Annual</TableHead>
                      <TableHead className="text-right">Full license</TableHead>
                      <TableHead className="text-right">Annual maintenance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {planModules.map((module) => {
                      const checked = selectedModules.includes(module.key);
                      const maintenance = module.license * module.maintenanceRate;
                      return (
                        <TableRow key={module.key}>
                          <TableCell>
                            <label className="flex items-center gap-3">
                              <Checkbox
                                checked={checked}
                                onCheckedChange={(value) =>
                                  toggleModule(module.key, value === true)
                                }
                              />
                              <span>
                                <span className="block font-medium">{module.name}</span>
                                <span className="text-xs text-muted-foreground">{module.key}</span>
                              </span>
                            </label>
                          </TableCell>
                          <TableCell className="text-right">
                            ${module.monthly.toFixed(2)} /mo
                          </TableCell>
                          <TableCell className="text-right">${module.annual.toFixed(2)}</TableCell>
                          <TableCell className="text-right">${module.license.toFixed(2)}</TableCell>
                          <TableCell className="text-right">
                            ${maintenance.toFixed(2)} /yr
                            <div className="text-[11px] text-muted-foreground">
                              {(module.maintenanceRate * 100).toFixed(0)}%
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </AdminCard>
            </div>
          </div>

          <AdminCard className="h-fit p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Live preview
            </div>
            <div className="mt-4 text-sm text-muted-foreground">Band</div>
            <div className="text-lg font-semibold">{band}</div>
            <div className="my-4 h-px bg-border" />
            <PreviewRow label="Monthly" value={totals.monthly} />
            <PreviewRow label="Annual" value={totals.annual} />
            <PreviewRow label="Full license" value={totals.license} />
            <PreviewRow label="Maintenance / yr" value={totals.maintenance} />
            <p className="mt-4 text-xs leading-5 text-muted-foreground">
              Saved plan carries defaults into the tenant form. Maintenance is derived from the
              modules selected in this plan.
            </p>
          </AdminCard>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 p-6">
      <AdminPageHeader
        title="Subscription plans"
        description="Catalog-level subscription bundles and commercial defaults."
        actions={
          <AdminPrimaryButton size="sm" onClick={() => setEditing(true)}>
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Add plan
          </AdminPrimaryButton>
        }
      />

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {plans.map((plan) => (
          <AdminCard key={plan.id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-semibold">{plan.name}</div>
                <div className="text-xs text-muted-foreground">{plan.band} employees</div>
              </div>
              <AdminStatusBadge>{plan.modules.length} modules</AdminStatusBadge>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <PlanMetric label="Monthly" value={plan.monthly} />
              <PlanMetric label="Annual" value={plan.annual} />
              <PlanMetric label="License" value={plan.license} />
              <PlanMetric label="Maintenance" value={plan.maintenance} />
            </div>
          </AdminCard>
        ))}
      </div>
    </div>
  );
}

function DefaultField({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-1">
      <Label className="text-xs">{label}</Label>
      <Input value={value.toFixed(2)} readOnly className="bg-white" />
    </div>
  );
}

function PreviewRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="mb-2 flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-mono font-semibold">${value.toFixed(2)}</span>
    </div>
  );
}

function PlanMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-md bg-muted/40 p-2">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="font-medium">${value.toFixed(2)}</div>
    </div>
  );
}
