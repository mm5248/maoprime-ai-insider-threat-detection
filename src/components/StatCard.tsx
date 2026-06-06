import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down" | "neutral";
  icon: LucideIcon;
  tone?: "default" | "critical" | "warning" | "success";
}

const toneStyles: Record<string, string> = {
  default: "text-primary bg-primary/10",
  critical: "text-risk-critical bg-risk-critical/10",
  warning: "text-risk-high bg-risk-high/10",
  success: "text-risk-low bg-risk-low/10",
};

export function StatCard({ label, value, delta, trend, icon: Icon, tone = "default" }: StatCardProps) {
  return (
    <Card className="relative overflow-hidden border-border bg-card p-5 shadow-card-soft">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {label}
          </div>
          <div className="mt-2 text-3xl font-semibold tracking-tight text-foreground">
            {value}
          </div>
          {delta && (
            <div
              className={cn(
                "mt-2 text-xs font-medium",
                trend === "up" && "text-risk-low",
                trend === "down" && "text-risk-critical",
                trend === "neutral" && "text-muted-foreground",
              )}
            >
              {delta}
            </div>
          )}
        </div>
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-md", toneStyles[tone])}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
