import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Package, Plus, Trash2 } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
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
  AdminChromeIconButton,
  AdminPageHeader,
  AdminPrimaryButton,
  AdminSecondaryButton,
  AdminStatusBadge,
} from "@/components/onevo/AdminPrimitives";
import { moduleCatalog } from "@/mock/platform";

type ModuleKey =
  | "foundation_inbox"
  | "foundation_calendar"
  | "foundation_automation"
  | "core_hr"
  | "org_structure"
  | "attendance_leave"
  | "monitoring_agent";

type PriceUnit = "per_employee" | "per_device";

type PriceBucket = {
  id: string;
  min: string;
  max: string;
  monthly: string;
  annual: string;
};

type CatalogModule = (typeof moduleCatalog)[number] & {
  moduleKey?: ModuleKey;
  priceUnit?: PriceUnit;
  fullLicense?: string;
  maintenanceRate?: string;
  buckets?: PriceBucket[];
  permissions?: string[];
};

type ModuleForm = {
  name: string;
  moduleKey: ModuleKey;
  priceUnit: PriceUnit;
  fullLicense: string;
  maintenanceRate: string;
  buckets: PriceBucket[];
  permissions: string[];
};

const moduleKeyOptions: Array<{ value: ModuleKey; label: string }> = [
  { value: "foundation_inbox", label: "Foundation - Inbox" },
  { value: "foundation_calendar", label: "Foundation - Calendar" },
  { value: "foundation_automation", label: "Foundation - Automation" },
  { value: "core_hr", label: "Core HR" },
  { value: "org_structure", label: "Org Structure" },
  { value: "attendance_leave", label: "Attendance and Leave Management" },
  { value: "monitoring_agent", label: "Monitoring Agent" },
];

const permissionPool: Record<ModuleKey, string[]> = {
  foundation_inbox: ["inbox.view", "inbox.assign", "inbox.approve", "inbox.delegate"],
  foundation_calendar: [
    "calendar.view",
    "calendar.manage",
    "calendar.holiday.configure",
    "calendar.company_events.manage",
  ],
  foundation_automation: [
    "automation.view",
    "automation.create",
    "automation.run",
    "automation.configure",
  ],
  core_hr: ["hr.employee.view", "hr.employee.create", "hr.employee.update", "hr.documents.manage"],
  org_structure: ["org.view", "org.department.manage", "org.job_family.manage", "org.chart.manage"],
  attendance_leave: [
    "attendance.view",
    "attendance.adjust",
    "leave.request.manage",
    "leave.policy.configure",
  ],
  monitoring_agent: [
    "monitoring.device.view",
    "monitoring.device.manage",
    "monitoring.agent.deploy",
    "monitoring.policy.configure",
  ],
};

const seededPermissions: Record<string, string[]> = {
  hr_core: ["hr.employee.view", "hr.documents.manage", "leave.policy.configure"],
  monitoring: ["monitoring.device.view", "monitoring.policy.configure"],
  api: ["automation.run"],
};

const emptyBucket = (): PriceBucket => ({
  id: crypto.randomUUID(),
  min: "",
  max: "",
  monthly: "",
  annual: "",
});

const defaultForm = (): ModuleForm => ({
  name: "",
  moduleKey: "foundation_inbox",
  priceUnit: "per_employee",
  fullLicense: "",
  maintenanceRate: "",
  buckets: [emptyBucket()],
  permissions: [],
});

export const Route = createFileRoute("/admin/module-catalog")({
  component: ModuleCatalogPage,
});

function ModuleCatalogPage() {
  const [catalog, setCatalog] = useState<CatalogModule[]>(() =>
    moduleCatalog.map((m) => ({ ...m, permissions: seededPermissions[m.key] ?? [] })),
  );
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<ModuleForm>(() => defaultForm());

  const assignedPermissions = useMemo(() => {
    const assigned = new Map<string, string>();
    catalog.forEach((module) => {
      module.permissions?.forEach((permission) => {
        assigned.set(permission, module.name);
      });
    });
    return assigned;
  }, [catalog]);

  const core = catalog.filter((m) => m.category === "core");
  const addons = catalog.filter((m) => m.category === "addon");
  const currentPermissions = permissionPool[form.moduleKey];

  const updateModuleKey = (moduleKey: ModuleKey) => {
    setForm((current) => ({
      ...current,
      moduleKey,
      priceUnit: moduleKey === "monitoring_agent" ? "per_device" : "per_employee",
      permissions: current.permissions.filter((permission) =>
        permissionPool[moduleKey].includes(permission),
      ),
    }));
  };

  const updateBucket = (id: string, patch: Partial<PriceBucket>) => {
    setForm((current) => ({
      ...current,
      buckets: current.buckets.map((bucket) =>
        bucket.id === id ? { ...bucket, ...patch } : bucket,
      ),
    }));
  };

  const removeBucket = (id: string) => {
    setForm((current) => ({
      ...current,
      buckets:
        current.buckets.length === 1
          ? current.buckets
          : current.buckets.filter((bucket) => bucket.id !== id),
    }));
  };

  const togglePermission = (permission: string, checked: boolean) => {
    if (assignedPermissions.has(permission)) return;
    setForm((current) => ({
      ...current,
      permissions: checked
        ? [...current.permissions, permission]
        : current.permissions.filter((item) => item !== permission),
    }));
  };

  const saveModule = () => {
    const moduleLabel = moduleKeyOptions.find((option) => option.value === form.moduleKey)?.label;
    const moduleId = `${form.moduleKey}_${Date.now()}`;
    const validBuckets = form.buckets.filter(
      (bucket) => bucket.min || bucket.max || bucket.monthly || bucket.annual,
    );

    setCatalog((current) => [
      ...current,
      {
        key: moduleId,
        name: form.name.trim() || moduleLabel || "New module",
        moduleKey: form.moduleKey,
        category: "addon",
        description: `${moduleLabel} commercial module with ${form.permissions.length} permission${form.permissions.length === 1 ? "" : "s"}.`,
        setupRequired: true,
        price:
          validBuckets.length > 0
            ? `${validBuckets.length} ${form.priceUnit === "per_device" ? "device" : "employee"} price bucket${validBuckets.length === 1 ? "" : "s"}`
            : "Pricing not configured",
        status: "active",
        priceUnit: form.priceUnit,
        fullLicense: form.fullLicense,
        maintenanceRate: form.maintenanceRate,
        buckets: validBuckets,
        permissions: form.permissions,
      },
    ]);
    setOpen(false);
    setForm(defaultForm());
  };

  return (
    <div className="space-y-5 p-6">
      <AdminPageHeader
        title="Module catalog"
        description="Core package and add-on modules available to customers."
        actions={
          <AdminPrimaryButton size="sm" onClick={() => setOpen(true)}>
            <Plus className="mr-1.5 h-3.5 w-3.5" />
            Add new module
          </AdminPrimaryButton>
        }
      />

      <div>
        <div className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">
          Core package
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {core.map((m) => (
            <ModuleCard key={m.key} m={m} />
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">
          Add-on modules
        </div>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {addons.map((m) => (
            <ModuleCard key={m.key} m={m} />
          ))}
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[88vh] max-w-5xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add new module</DialogTitle>
            <DialogDescription>
              Configure commercial pricing, license terms, price buckets, and module permissions.
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-5">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="module-name">Module name</Label>
                <Input
                  id="module-name"
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Example: Attendance Pro"
                />
              </div>

              <div className="space-y-2">
                <Label>Module key</Label>
                <Select
                  value={form.moduleKey}
                  onValueChange={(value) => updateModuleKey(value as ModuleKey)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {moduleKeyOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="price-unit">Price unit</Label>
                <Input
                  id="price-unit"
                  value={form.priceUnit === "per_device" ? "Per device" : "Per employee"}
                  readOnly
                  className="bg-muted/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="full-license">Full license</Label>
                <Input
                  id="full-license"
                  value={form.fullLicense}
                  onChange={(event) => setForm({ ...form, fullLicense: event.target.value })}
                  placeholder="Example: $12,000"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="maintenance-rate">Maintenance rate for full license - annual</Label>
                <Input
                  id="maintenance-rate"
                  value={form.maintenanceRate}
                  onChange={(event) => setForm({ ...form, maintenanceRate: event.target.value })}
                  placeholder="Example: 18%"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold">Price buckets</div>
                  <div className="text-xs text-muted-foreground">
                    Add one or more min/max ranges with monthly and annual prices.
                  </div>
                </div>
                <AdminSecondaryButton
                  type="button"
                  size="sm"
                  onClick={() =>
                    setForm((current) => ({
                      ...current,
                      buckets: [...current.buckets, emptyBucket()],
                    }))
                  }
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add bucket
                </AdminSecondaryButton>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>
                      Min {form.priceUnit === "per_device" ? "devices" : "employees"}
                    </TableHead>
                    <TableHead>
                      Max {form.priceUnit === "per_device" ? "devices" : "employees"}
                    </TableHead>
                    <TableHead>Monthly price</TableHead>
                    <TableHead>Annual price</TableHead>
                    <TableHead className="w-10" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {form.buckets.map((bucket) => (
                    <TableRow key={bucket.id}>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          value={bucket.min}
                          onChange={(event) => updateBucket(bucket.id, { min: event.target.value })}
                          placeholder="1"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          value={bucket.max}
                          onChange={(event) => updateBucket(bucket.id, { max: event.target.value })}
                          placeholder="25"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          value={bucket.monthly}
                          onChange={(event) =>
                            updateBucket(bucket.id, { monthly: event.target.value })
                          }
                          placeholder="$8"
                        />
                      </TableCell>
                      <TableCell>
                        <Input
                          value={bucket.annual}
                          onChange={(event) =>
                            updateBucket(bucket.id, { annual: event.target.value })
                          }
                          placeholder="$80"
                        />
                      </TableCell>
                      <TableCell>
                        <AdminChromeIconButton
                          type="button"
                          className="h-8 w-8"
                          disabled={form.buckets.length === 1}
                          onClick={() => removeBucket(bucket.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </AdminChromeIconButton>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="space-y-3">
              <div>
                <div className="text-sm font-semibold">Permissions</div>
                <div className="text-xs text-muted-foreground">
                  Assigned permissions cannot be selected for another module.
                </div>
              </div>
              <div className="grid gap-2 md:grid-cols-2">
                {currentPermissions.map((permission) => {
                  const owner = assignedPermissions.get(permission);
                  const checked = form.permissions.includes(permission);
                  return (
                    <label
                      key={permission}
                      className={`flex items-start gap-3 rounded-md border p-3 text-sm ${
                        owner ? "bg-muted/40 text-muted-foreground" : "bg-background"
                      }`}
                    >
                      <Checkbox
                        checked={checked}
                        disabled={!!owner}
                        onCheckedChange={(value) => togglePermission(permission, value === true)}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-foreground">{permission}</span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                          {owner ? `Already assigned to ${owner}` : "Available for this module"}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          <DialogFooter>
            <AdminSecondaryButton type="button" onClick={() => setOpen(false)}>
              Cancel
            </AdminSecondaryButton>
            <AdminPrimaryButton type="button" onClick={saveModule}>
              Add module
            </AdminPrimaryButton>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function ModuleCard({ m }: { m: CatalogModule }) {
  return (
    <AdminCard className="space-y-2 p-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <Package className="h-4 w-4 text-[#1E1E1E]" />
          <div className="text-sm font-semibold">{m.name}</div>
        </div>
        <Switch defaultChecked={m.status === "active"} />
      </div>
      <div className="text-xs text-muted-foreground">{m.description}</div>
      <div className="flex flex-wrap items-center gap-1">
        <AdminStatusBadge>{m.category === "core" ? "Required" : "Add-on"}</AdminStatusBadge>
        {m.setupRequired && <AdminStatusBadge tone="warning">Setup required</AdminStatusBadge>}
        <AdminStatusBadge>{m.status}</AdminStatusBadge>
        {m.moduleKey && (
          <AdminStatusBadge>
            {moduleKeyOptions.find((option) => option.value === m.moduleKey)?.label}
          </AdminStatusBadge>
        )}
      </div>
      <div className="text-xs">
        <span className="text-muted-foreground">Pricing:</span>{" "}
        <span className="font-medium">{m.price}</span>
      </div>
      {m.permissions && m.permissions.length > 0 && (
        <div className="text-xs text-muted-foreground">
          {m.permissions.length} permission{m.permissions.length === 1 ? "" : "s"} assigned
        </div>
      )}
    </AdminCard>
  );
}
