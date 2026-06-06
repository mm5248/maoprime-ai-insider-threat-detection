import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, FileText, AlertTriangle, Network, Brain, Activity,
  ShieldCheck, Cloud, Zap, BarChart3, FlaskConical, BookOpen, Shield, Bell, Search, Crown,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger,
  SidebarHeader, SidebarFooter,
} from "@/components/ui/sidebar";

const nav = [
  { title: "Home Dashboard", url: "/", icon: LayoutDashboard, group: "Overview" },
  { title: "Project Overview", url: "/overview", icon: FileText, group: "Overview" },
  { title: "Problem Statement", url: "/problem", icon: AlertTriangle, group: "Overview" },
  { title: "Solution Architecture", url: "/architecture", icon: Network, group: "Overview" },
  { title: "AI Risk Scoring", url: "/risk-scoring", icon: Brain, group: "Detection" },
  { title: "Behaviour Analytics", url: "/behaviour", icon: Activity, group: "Detection" },
  { title: "Detection Rules", url: "/rules", icon: ShieldCheck, group: "Detection" },
  { title: "Sentinel Integration", url: "/sentinel", icon: Cloud, group: "Operations" },
  { title: "SOAR Automation", url: "/soar", icon: Zap, group: "Operations" },
  { title: "Dashboard Analytics", url: "/analytics", icon: BarChart3, group: "Operations" },
  { title: "Executive Dashboard", url: "/executive", icon: Crown, group: "Operations" },
  { title: "Testing & Validation", url: "/testing", icon: FlaskConical, group: "Quality" },
  { title: "Documentation", url: "/docs", icon: BookOpen, group: "Quality" },
];

function AppSidebar() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  const groups = Array.from(new Set(nav.map(n => n.group)));

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/15 ring-1 ring-primary/30">
            <Shield className="h-5 w-5 text-primary" />
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <div className="text-sm font-bold tracking-tight">Maoprime</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground">
              Insider Threat AI
            </div>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {groups.map(g => (
          <SidebarGroup key={g}>
            <SidebarGroupLabel>{g}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {nav.filter(n => n.group === g).map(item => {
                  const active = pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton asChild isActive={active}>
                        <Link to={item.url} className="flex items-center gap-2">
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
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <div className="flex items-center gap-2 px-2 py-2 group-data-[collapsible=icon]:hidden">
          <div className="h-2 w-2 rounded-full bg-[color:var(--success)] animate-pulse" />
          <span className="text-xs text-muted-foreground">SOC ONLINE · v2.4.1</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="sticky top-0 z-40 h-14 flex items-center gap-3 border-b border-border bg-background/70 backdrop-blur px-4">
            <SidebarTrigger />
            <div className="hidden md:flex items-center gap-2 rounded-md border border-border bg-card/50 px-3 py-1.5 text-sm text-muted-foreground w-80">
              <Search className="h-4 w-4" />
              <span>Search users, alerts, incidents…</span>
            </div>
            <div className="ml-auto flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 text-xs">
                <span className="flex h-2 w-2 rounded-full bg-[color:var(--success)]" />
                <span className="text-muted-foreground">All systems operational</span>
              </div>
              <button className="relative rounded-md border border-border bg-card/50 p-2 hover:bg-card">
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold flex items-center justify-center text-destructive-foreground">7</span>
              </button>
              <div className="flex items-center gap-2 rounded-md border border-border bg-card/50 px-2 py-1">
                <div className="h-7 w-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-primary-foreground">SA</div>
                <div className="hidden sm:block text-xs leading-tight">
                  <div className="font-semibold">SOC Analyst</div>
                  <div className="text-muted-foreground">Tier 2 · Maoprime</div>
                </div>
              </div>
            </div>
          </header>
          <main className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
