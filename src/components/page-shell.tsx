import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

export function PageShell({
  eyebrow, title, description, actions, breadcrumbs, children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  breadcrumbs?: { label: string; to?: string }[];
  children: ReactNode;
}) {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 lg:py-8 max-w-[1600px] mx-auto">
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-xs text-muted-foreground">
          {breadcrumbs.map((b, i) => (
            <span key={i} className="flex items-center gap-1">
              {b.to ? (
                <Link to={b.to} className="hover:text-foreground transition">{b.label}</Link>
              ) : (
                <span className="text-foreground">{b.label}</span>
              )}
              {i < breadcrumbs.length - 1 && <ChevronRight className="h-3 w-3 opacity-50" />}
            </span>
          ))}
        </nav>
      )}
      <div className="mb-6 lg:mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          {eyebrow && (
            <div className="text-[11px] uppercase tracking-[0.22em] text-primary font-semibold mb-2">
              {eyebrow}
            </div>
          )}
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h1>
          {description && (
            <p className="mt-2 text-sm text-muted-foreground max-w-3xl">{description}</p>
          )}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
      {children}
    </div>
  );
}

export function Card({
  children, className = "", as: As = "div",
}: { children: ReactNode; className?: string; as?: "div" | "section" | "article" }) {
  return (
    <As className={`rounded-lg border border-border bg-card/60 backdrop-blur p-4 sm:p-5 shadow-[var(--shadow-card)] ${className}`}>
      {children}
    </As>
  );
}

export function StatCard({
  label, value, delta, trend, icon: Icon, tone = "primary",
}: {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down";
  icon: React.ComponentType<{ className?: string }>;
  tone?: "primary" | "success" | "warning" | "danger";
}) {
  const toneMap: Record<string, { grad: string; text: string }> = {
    primary: { grad: "from-primary/15 to-primary/0", text: "text-primary" },
    success: { grad: "from-[color:var(--success)]/15 to-transparent", text: "text-[color:var(--success)]" },
    warning: { grad: "from-[color:var(--warning)]/15 to-transparent", text: "text-[color:var(--warning)]" },
    danger:  { grad: "from-destructive/15 to-transparent", text: "text-destructive" },
  };
  const t = toneMap[tone];
  const goodIsDown = tone === "danger" || tone === "warning";
  const deltaPositive = trend === "down" ? goodIsDown : !goodIsDown;
  return (
    <Card className="relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${t.grad} pointer-events-none`} aria-hidden="true" />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[11px] uppercase tracking-wider text-muted-foreground truncate">{label}</div>
          <div className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight tabular">{value}</div>
          {delta && (
            <div className={`mt-1 text-[11px] tabular ${deltaPositive ? "text-[color:var(--success)]" : "text-[color:var(--warning)]"}`}>
              <span aria-hidden="true">{trend === "down" ? "▼" : "▲"}</span> {delta}
            </div>
          )}
        </div>
        <div className={`shrink-0 rounded-md p-2 bg-background/40 ring-1 ring-border ${t.text}`} aria-hidden="true">
          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
        </div>
      </div>
    </Card>
  );
}

export function Badge({
  children, tone = "default",
}: { children: ReactNode; tone?: "default" | "success" | "warning" | "danger" | "info" }) {
  const map: Record<string, string> = {
    default: "bg-muted/60 text-muted-foreground border-border",
    success: "bg-[color:var(--success)]/12 text-[color:var(--success)] border-[color:var(--success)]/30",
    warning: "bg-[color:var(--warning)]/12 text-[color:var(--warning)] border-[color:var(--warning)]/30",
    danger:  "bg-destructive/12 text-destructive border-destructive/30",
    info:    "bg-primary/12 text-primary border-primary/30",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium ${map[tone]}`}>
      {children}
    </span>
  );
}

export function SectionTitle({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div className="min-w-0">
        <h2 className="text-base sm:text-lg font-semibold tracking-tight">{title}</h2>
        {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
