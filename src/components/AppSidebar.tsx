import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  FileText,
  AlertTriangle,
  Network,
  Brain,
  Activity,
  ShieldCheck,
  Cloud,
  Workflow,
  BarChart3,
  FlaskConical,
  BookOpen,
  ShieldHalf,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const sections = [
  {
    label: "Overview",
    items: [
      { title: "Home Dashboard", url: "/", icon: LayoutDashboard },
      { title: "Project Overview", url: "/overview", icon: FileText },
      { title: "Problem Statement", url: "/problem", icon: AlertTriangle },
      { title: "Solution Architecture", url: "/architecture", icon: Network },
    ],
  },
  {
    label: "Intelligence",
    items: [
      { title: "AI Risk Scoring", url: "/risk-scoring", icon: Brain },
      { title: "Behaviour Analytics", url: "/behaviour", icon: Activity },
      { title: "Detection Rules", url: "/rules", icon: ShieldCheck },
    ],
  },
  {
    label: "Operations",
    items: [
      { title: "Sentinel Integration", url: "/sentinel", icon: Cloud },
      { title: "SOAR Automation", url: "/soar", icon: Workflow },
      { title: "Dashboard Analytics", url: "/analytics", icon: BarChart3 },
    ],
  },
  {
    label: "Delivery",
    items: [
      { title: "Testing & Validation", url: "/testing", icon: FlaskConical },
      { title: "Documentation", url: "/docs", icon: BookOpen },
    ],
  },
];

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2.5 px-2 py-2">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-md bg-gradient-cyber shadow-glow">
            <ShieldHalf className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col leading-tight group-data-[collapsible=icon]:hidden">
            <span className="text-sm font-semibold tracking-tight text-sidebar-foreground">
              Maoprime
            </span>
            <span className="text-[10px] uppercase tracking-[0.15em] text-muted-foreground">
              Insider Threat AI
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        {sections.map((section) => (
          <SidebarGroup key={section.label}>
            <SidebarGroupLabel className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {section.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => {
                  const active = pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.url}>
                      <SidebarMenuButton asChild isActive={active} tooltip={item.title}>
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
          <div className="h-2 w-2 rounded-full bg-risk-low animate-pulse" />
          <span className="text-xs text-muted-foreground">SOC online · v2.4.1</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
