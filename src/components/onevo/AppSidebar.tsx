import { Link, useRouterState } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { OnevoLogo } from "@/components/onevo/Logo";
import { Badge } from "@/components/ui/badge";
import { useSession } from "@/lib/session";
import { tenant } from "@/mock/data";
import { UserAvatar } from "@/components/onevo/Avatar";
import { sidebarFor } from "@/lib/sidebar-config";
import { personaByRole } from "@/lib/personas";

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: r => r.location.pathname });
  const { user, role } = useSession();
  const sections = sidebarFor(role);
  const persona = personaByRole(role);

  const isActive = (url: string) =>
    pathname === url || (url.split("/").length > 2 && pathname.startsWith(url));

  const isPlatform = role === "platform_admin";

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarHeader className="border-b border-sidebar-border px-3 py-3">
        <div className="flex items-center gap-2">
          <OnevoLogo size={28} withWordmark={!collapsed} />
        </div>
        {!collapsed && (
          <div className="mt-3 rounded-md bg-sidebar-accent px-2.5 py-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-sidebar-foreground/60">{isPlatform ? "Console" : "Tenant"}</span>
              <Badge variant="outline" className="h-4 border-sidebar-border text-[9px] uppercase tracking-wider">
                {persona.badge}
              </Badge>
            </div>
            <div className="mt-0.5 font-medium text-sidebar-foreground">
              {isPlatform ? "ONEVO Platform" : tenant.name}
            </div>
          </div>
        )}
      </SidebarHeader>
      <SidebarContent>
        {sections.map(section => (
          <SidebarGroup key={section.label}>
            {!collapsed && <SidebarGroupLabel>{section.label}</SidebarGroupLabel>}
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map(item => (
                  <SidebarMenuItem key={item.title + item.url}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive(item.url)}
                      tooltip={item.title}
                      className="data-[active=true]:bg-sidebar-primary data-[active=true]:text-sidebar-primary-foreground"
                    >
                      <Link to={item.url} className="flex items-center gap-2">
                        <item.icon className="h-4 w-4" />
                        {!collapsed && <span className="flex-1 truncate">{item.title}</span>}
                        {!collapsed && item.badge && (
                          <Badge className="bg-primary/20 text-primary border-0 text-[10px] h-5">{item.badge}</Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-3">
        <div className="flex items-center gap-2">
          <UserAvatar name={user.name} color={user.avatarColor} size={32} />
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{user.name}</div>
              <div className="truncate text-xs text-sidebar-foreground/60">{persona.badge}</div>
            </div>
          )}
          {!collapsed && <Bell className="h-4 w-4 text-sidebar-foreground/50" />}
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
