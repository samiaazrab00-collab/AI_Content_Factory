import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, Sparkles, ListChecks, Mic2, Settings } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "New Generation", url: "/new-generation", icon: Sparkles },
  { title: "Content Queue", url: "/content-queue", icon: ListChecks },
  { title: "Brand Voice", url: "/brand-voice", icon: Mic2 },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (r) => r.location.pathname });

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2.5 px-2 py-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white shadow-soft">
            <Sparkles className="h-5 w-5" />
          </div>
          {!collapsed && (
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold text-sidebar-foreground">Content Factory</span>
              <span className="text-[11px] text-sidebar-foreground/70">AI content studio</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/70">Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => {
                const active = pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      tooltip={item.title}
                      className="text-sidebar-foreground/85 hover:bg-white/10 hover:text-sidebar-foreground data-[active=true]:bg-teal data-[active=true]:text-white data-[active=true]:font-medium"
                    >
                      <Link to={item.url}>
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        {!collapsed ? (
          <div className="rounded-lg bg-white/10 p-3">
            <p className="text-xs font-medium text-sidebar-foreground">Powered by n8n + AI</p>
            <p className="mt-0.5 text-[11px] text-sidebar-foreground/70">Automated content pipeline</p>
          </div>
        ) : (
          <div className="flex justify-center py-2">
            <div className="h-2 w-2 rounded-full bg-white" />
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
