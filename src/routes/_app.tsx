import { createFileRoute, Outlet, useRouterState } from "@tanstack/react-router";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/onevo/AppSidebar";
import { TopBar } from "@/components/onevo/TopBar";
import { DemoGuide } from "@/components/onevo/DemoGuide";
import { useSession } from "@/lib/session";
import { dashboardFor, routeAccessCheck } from "@/lib/access";
import { PermissionDenied } from "@/components/onevo/States";

export const Route = createFileRoute("/_app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <SidebarInset className="flex min-w-0 flex-1 flex-col">
          <TopBar />
          <main className="flex-1 overflow-x-hidden">
            <Guarded />
          </main>
        </SidebarInset>
        <DemoGuide />
      </div>
    </SidebarProvider>
  );
}

function Guarded() {
  const { role } = useSession();
  const pathname = useRouterState({ select: r => r.location.pathname });
  const check = routeAccessCheck(role, pathname);
  if (!check.allowed) {
    return (
      <div className="p-6">
        <PermissionDenied dashboardHref={dashboardFor(role)} requiredModule={check.module} />
      </div>
    );
  }
  return <Outlet />;
}
