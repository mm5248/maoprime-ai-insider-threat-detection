import type { ReactNode } from "react";

export function PageShell({
  eyebrow, title, description, actions, children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="px-6 py-8 max-w-[1600px] mx-auto">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          {eyebrow && (
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-2">
              {eyebrow}
            </div>
          )}
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
          {description && (
            <p className="mt-2 text-sm text-muted-foreground max-w-3xl">{description}</p>
          )}
        </div>
        {actions && <div className="flex gap-2">{actions}</div>}
      </div>
      {children}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-border bg-card/60 backdrop-blur p-5 ${className}`}>
      {children}
    </div>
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
  const toneMap: Record<string, string> = {
    primary: "from-primary/20 to-primary/0 text-primary",
    success: "from-[color:var(--success)]/20 to-transparent text-[color:var(--success)]",
    warning: "from-[color:var(--warning)]/20 to-transparent text-[color:var(--warning)]",
    danger: "from-destructive/20 to-transparent text-destructive",
  };
  return (
    <Card className="relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${toneMap[tone]} opacity-50 pointer-events-none`} />
      <div className="relative flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-2 text-3xl font-bold tracking-tight">{value}</div>
          {delta && (
            <div className={`mt-1 text-xs ${trend === "down" ? "text-[color:var(--success)]" : "text-[color:var(--warning)]"}`}>
              {trend === "down" ? "▼" : "▲"} {delta}
            </div>
          )}
        </div>
        <div className={`rounded-lg p-2 bg-background/40 ${toneMap[tone].split(" ").pop()}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}

export function Badge({
  children, tone = "default",
}: { children: ReactNode; tone?: "default" | "success" | "warning" | "danger" | "info" }) {
  const map: Record<string, string> = {
    default: "bg-muted text-muted-foreground border-border",
    success: "bg-[color:var(--success)]/15 text-[color:var(--success)] border-[color:var(--success)]/30",
    warning: "bg-[color:var(--warning)]/15 text-[color:var(--warning)] border-[color:var(--warning)]/30",
    danger: "bg-destructive/15 text-destructive border-destructive/30",
    info: "bg-primary/15 text-primary border-primary/30",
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
      <div>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        {description && <p className="text-xs text-muted-foreground mt-0.5">{description}</p>}
      </div>
      {action}
    </div>
  );
}
