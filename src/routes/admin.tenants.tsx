import { createFileRoute, Link } from "@tanstack/react-router";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { customerTenants, setupStatusLabels, setupStatusStyles } from "@/mock/platform";
import {
  AdminCard,
  AdminChromeIconButton,
  AdminPageHeader,
  AdminPrimaryButton,
  AdminStatusBadge,
} from "@/components/onevo/AdminPrimitives";
import {
  Search,
  Plus,
  MoreHorizontal,
  Mail,
  PlayCircle,
  Pause,
  Settings,
  Package,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const healthDot: Record<string, string> = {
  healthy: "bg-success",
  warning: "bg-warning",
  critical: "bg-destructive",
};
const inviteCfg: Record<string, string> = {
  not_sent: "bg-muted text-muted-foreground",
  sent: "bg-warning/10 text-warning border-warning/30",
  accepted: "bg-success/10 text-success border-success/30",
  expired: "bg-destructive/10 text-destructive border-destructive/30",
};

export const Route = createFileRoute("/admin/tenants")({
  component: TenantsPage,
});

function TenantsPage() {
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("all");
  const [pkg, setPkg] = useState("all");
  const filtered = customerTenants.filter(
    (t) =>
      (status === "all" || t.setupStatus === status) &&
      (pkg === "all" || t.corePackage === pkg) &&
      (!q || t.name.toLowerCase().includes(q.toLowerCase()) || t.slug.includes(q.toLowerCase())),
  );
  return (
    <div className="p-6 space-y-4">
      <AdminPageHeader
        title="Customers / Tenants"
        description={`${customerTenants.length} customer tenants across the implementation pipeline`}
        actions={
          <Link to="/admin/provision">
            <AdminPrimaryButton size="sm">
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              New customer setup
            </AdminPrimaryButton>
          </Link>
        }
      />
      <AdminCard className="p-3 flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search company or slug…"
            className="pl-9 h-9"
          />
        </div>
        <Select value={status} onValueChange={setStatus}>
          <SelectTrigger className="w-44 h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All setup statuses</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="in_setup">In Setup</SelectItem>
            <SelectItem value="configuration_pending">Configuration Pending</SelectItem>
            <SelectItem value="ready_for_activation">Ready for Activation</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="suspended">Suspended</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
        <Select value={pkg} onValueChange={setPkg}>
          <SelectTrigger className="w-40 h-9">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All core packages</SelectItem>
            <SelectItem value="HR Core">HR Core</SelectItem>
            <SelectItem value="HR + Work">HR + Work</SelectItem>
            <SelectItem value="Full Suite">Full Suite</SelectItem>
          </SelectContent>
        </Select>
      </AdminCard>

      <AdminCard className="p-0 overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Industry / Size</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Commercial</TableHead>
              <TableHead>Core package</TableHead>
              <TableHead>Add-ons</TableHead>
              <TableHead>Setup status</TableHead>
              <TableHead>Owner invite</TableHead>
              <TableHead>Go-live</TableHead>
              <TableHead>Health</TableHead>
              <TableHead className="w-10"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((t) => (
              <TableRow key={t.id}>
                <TableCell>
                  <Link
                    to="/admin/tenants/$id"
                    params={{ id: t.id }}
                    className="flex items-center gap-2 hover:underline"
                  >
                    <div className="grid h-8 w-8 place-items-center rounded-md bg-primary/10 text-primary text-xs font-bold">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-medium">{t.name}</div>
                      <div className="text-[11px] text-muted-foreground">{t.slug}.onevo.work</div>
                    </div>
                  </Link>
                </TableCell>
                <TableCell>
                  <div className="text-xs">{t.industry}</div>
                  <div className="text-[11px] text-muted-foreground">{t.size}</div>
                </TableCell>
                <TableCell>
                  <AdminStatusBadge>{t.country}</AdminStatusBadge>
                </TableCell>
                <TableCell className="capitalize text-xs">
                  {t.commercialModel.replace(/_/g, " ")}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1.5">
                    <Package className="h-3 w-3 text-primary" />
                    <span className="text-xs font-medium">{t.corePackage}</span>
                  </div>
                  <div className="text-[10px] text-muted-foreground capitalize">
                    {t.corePackageStatus.replace(/_/g, " ")}
                  </div>
                </TableCell>
                <TableCell>
                  <AdminStatusBadge>{t.addOns.length} add-ons</AdminStatusBadge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={`text-[10px] ${setupStatusStyles[t.setupStatus]}`}
                  >
                    {setupStatusLabels[t.setupStatus]}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={`text-[10px] capitalize ${inviteCfg[t.ownerInvite]}`}
                  >
                    {t.ownerInvite.replace(/_/g, " ")}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs tabular-nums">{t.goLive}</TableCell>
                <TableCell>
                  <span className={`inline-block h-2 w-2 rounded-full ${healthDot[t.health]}`} />{" "}
                  <span className="text-xs ml-1 capitalize">{t.health}</span>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <AdminChromeIconButton className="h-7 w-7">
                        <MoreHorizontal className="h-4 w-4" />
                      </AdminChromeIconButton>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link to="/admin/tenants/$id" params={{ id: t.id }}>
                          View customer
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toast.info("Continue setup wizard")}>
                        <Settings className="mr-2 h-3.5 w-3.5" />
                        Continue setup
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toast.info("Edit commercial setup")}>
                        Edit commercial setup
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toast.info("Configure modules")}>
                        Configure modules
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => toast.success("Owner invite sent to " + t.ownerEmail)}
                      >
                        <Mail className="mr-2 h-3.5 w-3.5" />
                        Send owner invite
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={() => toast.success(t.name + " activated")}>
                        <PlayCircle className="mr-2 h-3.5 w-3.5" />
                        Activate
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        className="text-destructive"
                        onClick={() => toast.warning(t.name + " suspended")}
                      >
                        <Pause className="mr-2 h-3.5 w-3.5" />
                        Suspend
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </AdminCard>
    </div>
  );
}
