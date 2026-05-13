import { createFileRoute, Navigate, Outlet, useRouterState } from "@tanstack/react-router";
import { useSession } from "@/lib/session";
import { dashboardFor } from "@/lib/access";

export const Route = createFileRoute("/_app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — ONEVO" }] }),
  component: DashboardLayout,
});

function DashboardLayout() {
  const { role } = useSession();
  const pathname = useRouterState({ select: r => r.location.pathname });
  if (pathname === "/dashboard" || pathname === "/dashboard/") {
    return <Navigate to={dashboardFor(role)} replace />;
  }
  return <Outlet />;
}
