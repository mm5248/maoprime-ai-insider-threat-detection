import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, FileText, AlertTriangle, Network, Brain, Activity,
  ShieldCheck, Cloud, Zap, BarChart3, FlaskConical, BookOpen, Shield, Bell, Search, Crown,
  Command, ChevronDown, CircleDot,
} from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger,
  SidebarHeader, SidebarFooter,
} from "@/components/ui/sidebar";

type NavItem = {
  title: string;
  url: string;
  icon: typeof LayoutDashboard;
  group: string;
  badge?: { label: string; tone: "danger" | "warning" | "info" | "success" };
};

const nav: NavItem[] = [
  { title: "Command Centre",       url: "/",            icon: LayoutDashboard, group: "Overview",   badge: { label: "LIVE", tone: "success" } },
  { title: "Project Overview",     url: "/overview",    icon: FileText,        group: "Overview" },
  { title: "Problem Statement",    url: "/problem",     icon: AlertTriangle,   group: "Overview" },
  { title: "Solution Architecture",url: "/architecture",icon: Network,         group: "Overview" },
  { title: "AI Risk Scoring",      url: "/risk-scoring",icon: Brain,           group: "Detection" },
  { title: "Behaviour Analytics",  url: "/behaviour",   icon: Activity,        group: "Detection" },
  { title: "Detection Rules",      url: "/rules",       icon: ShieldCheck,     group: "Detection",  badge: { label: "5", tone: "info" } },
  { title: "Sentinel Integration", url: "/sentinel",    icon: Cloud,           group: "Operations" },
  { title: "SOAR Automation",      url: "/soar",        icon: Zap,             group: "Operations" },
  { title: "Dashboard Analytics",  url: "/analytics",   icon: BarChart3,       group: "Operations" },
  { title: "Executive Dashboard",  url: "/executive",   icon: Crown,           group: "Operations" },
  { title: "Testing & Validation", url: "/testing",     icon: FlaskConical,    group: "Quality" },
  { title: "Documentation",        url: "/docs",        icon: BookOpen,        group: "Quality" },
];

const badgeTone: Record<string, string> = {
  danger:  "bg-destructive/20 text-destructive border-destructive/40",
  warning: "bg-[color:var(--warning)]/20 text-[color:var(--warning)] border-[color:var(--warning)]/40",
  info:    "bg-primary/20 text-primary border-primary/40",
  success: "bg-[color:var(--success)]/20 text-[color:var(--success)] border-[color:var(--success)]/40",
};

function AppSidebar() {
  const pathname = useRouterState({ select: s => s.location.pathname });
  const groups = Array.from(new Set(nav.map(n => n.group)));

  return (
    <Sidebar collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-2.5 px-2 py-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-gradient-to-br from-primary/30 to-primary/5 ring-1 ring-primary/40">
            <Shield className="h-4.5 w-4.5 text-primary" aria-hidden="true" />
          </div>
          <div className="group-data-[collapsible=icon]:hidden min-w-0">
            <div className="text-sm font-bold tracking-tight truncate">Maoprime AI</div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground truncate">
              Insider Threat Detection
            </div>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {groups.map(g => (
          <SidebarGroup key={g}>
            <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground/80">
              {g}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {nav.filter(n => n.group === g).map(item => {
                  const active = pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton asChild isActive={active} tooltip={item.title}>
                        <Link
                          to={item.url}
                          aria-current={active ? "page" : undefined}
                          className="flex items-center gap-2 relative"
                        >
                          {active && (
                            <span aria-hidden="true" className="absolute -left-2 top-1/2 -translate-y-1/2 h-5 w-0.5 rounded-r-full bg-primary" />
                          )}
                          <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span className="truncate">{item.title}</span>
                          {item.badge && (
                            <span className={`ml-auto group-data-[collapsible=icon]:hidden inline-flex items-center rounded-sm border px-1.5 py-0 text-[9px] font-semibold tabular ${badgeTone[item.badge.tone]}`}>
                              {item.badge.label}
                            </span>
                          )}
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
        <div className="px-2 py-2 group-data-[collapsible=icon]:hidden space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--success)] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--success)]" />
              </span>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground tabular">SOC ONLINE</span>
            </div>
            <span className="text-[10px] text-muted-foreground tabular">v2.4.1</span>
          </div>
          <div className="text-[9px] leading-tight text-muted-foreground/80">
            © {new Date().getFullYear()} Maoprime Limited<br />
            <a href="https://www.maoprime.com" target="_blank" rel="noreferrer" className="hover:text-foreground">www.maoprime.com</a>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}

function ClassificationBar() {
  return (
    <div
      role="note"
      aria-label="Data classification: TLP AMBER"
      className="flex items-center justify-center gap-2 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[oklch(0.2_0.05_60)] bg-[color:var(--warning)]"
    >
      <CircleDot className="h-3 w-3" aria-hidden="true" />
      <span>TLP:AMBER · Restricted · For SOC use only</span>
    </div>
  );
}

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider>
      <a href="#main-content" className="skip-link focus:skip-link-visible">Skip to main content</a>
      <div className="min-h-dvh flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <ClassificationBar />
          <header className="sticky top-0 z-40 flex items-center gap-2 sm:gap-3 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 px-3 sm:px-4 h-14">
            <SidebarTrigger aria-label="Toggle navigation" />
            <button
              type="button"
              aria-label="Open command palette"
              className="hidden md:flex items-center gap-2 rounded-md border border-border bg-card/50 hover:bg-card transition px-3 py-1.5 text-sm text-muted-foreground w-72 lg:w-96"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="flex-1 text-left">Search users, alerts, incidents…</span>
              <kbd className="hidden lg:inline-flex items-center gap-1 rounded border border-border bg-background/60 px-1.5 py-0.5 text-[10px] font-mono">
                <Command className="h-3 w-3" aria-hidden="true" />K
              </kbd>
            </button>
            <button
              type="button"
              aria-label="Search"
              className="md:hidden rounded-md border border-border bg-card/50 p-2 hover:bg-card"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              <div className="hidden sm:flex items-center gap-2 rounded-md border border-border bg-card/40 px-2.5 py-1 text-[11px]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[color:var(--success)] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--success)]" />
                </span>
                <span className="text-muted-foreground">All systems operational</span>
              </div>
              <div className="hidden lg:flex items-center gap-3 text-[11px] tabular text-muted-foreground border-l border-border pl-3">
                <span><span className="text-foreground font-semibold">2.1B</span> events/d</span>
                <span><span className="text-destructive font-semibold">9</span> P1</span>
                <span><span className="text-[color:var(--warning)] font-semibold">37</span> high-risk</span>
              </div>
              <button
                type="button"
                aria-label="Notifications, 7 unread"
                className="relative rounded-md border border-border bg-card/50 p-2 hover:bg-card transition"
              >
                <Bell className="h-4 w-4" aria-hidden="true" />
                <span
                  aria-hidden="true"
                  className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-destructive text-[10px] font-bold flex items-center justify-center text-destructive-foreground"
                >7</span>
              </button>
              <button
                type="button"
                className="flex items-center gap-2 rounded-md border border-border bg-card/50 px-2 py-1 hover:bg-card transition"
                aria-label="Account menu for SOC Analyst"
              >
                <div className="h-7 w-7 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-primary-foreground" aria-hidden="true">SA</div>
                <div className="hidden sm:block text-left text-[11px] leading-tight">
                  <div className="font-semibold">SOC Analyst</div>
                  <div className="text-muted-foreground">Tier 2 · Maoprime</div>
                </div>
                <ChevronDown className="hidden sm:block h-3 w-3 text-muted-foreground" aria-hidden="true" />
              </button>
            </div>
          </header>
          <main id="main-content" className="flex-1 min-w-0">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
