import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, Badge, SectionTitle, StatCard } from "@/components/page-shell";
import { TrendingDown, TrendingUp, Globe2, Building2 } from "lucide-react";

export const Route = createFileRoute("/analytics")({ component: Analytics });

function Bars({ data, max }: { data: number[]; max: number }) {
  return (
    <div className="flex items-end gap-1 h-32">
      {data.map((v, i) => (
        <div key={i} className="flex-1 bg-gradient-to-t from-primary to-accent rounded-t-sm opacity-80 hover:opacity-100"
          style={{ height: `${(v / max) * 100}%` }} title={`${v}`} />
      ))}
    </div>
  );
}

function Analytics() {
  return (
    <PageShell
      eyebrow="Dashboard Analytics"
      title="SOC performance & threat trends"
      description="Operational KPIs covering detection, response and business risk reduction across the last 30 days."
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Incidents (30d)" value="3,842" delta="-12%" trend="down" icon={TrendingDown} tone="success" />
        <StatCard label="Critical handled" value="217" delta="100% within SLA" trend="down" icon={TrendingUp} tone="primary" />
        <StatCard label="MTTR" value="9m 14s" delta="-34%" trend="down" icon={TrendingDown} tone="success" />
        <StatCard label="Risk-reduction $ saved" value="$11.2M" delta="estimated" trend="up" icon={TrendingUp} tone="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <SectionTitle title="Incidents per day · last 30 days" action={<Badge tone="info">all severities</Badge>} />
          <Bars data={[120, 132, 118, 142, 156, 98, 76, 145, 162, 134, 128, 119, 144, 168, 152, 137, 142, 158, 174, 165, 148, 124, 138, 152, 167, 158, 144, 132, 128, 124]} max={180} />
        </Card>
        <Card>
          <SectionTitle title="Severity Mix" />
          <div className="space-y-3">
            {[
              { l: "Critical", v: 9, c: "bg-destructive" },
              { l: "High", v: 28, c: "bg-[color:var(--warning)]" },
              { l: "Medium", v: 41, c: "bg-primary" },
              { l: "Low", v: 22, c: "bg-[color:var(--success)]" },
            ].map(r => (
              <div key={r.l}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{r.l}</span><span className="font-mono">{r.v}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full ${r.c}`} style={{ width: `${r.v}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <SectionTitle title="Top Departments by Risk" action={<Badge tone="info"><Building2 className="h-3 w-3 mr-1" />org</Badge>} />
          <ul className="space-y-2 text-sm">
            {[
              { d: "Revenue / Sales", s: 78 },
              { d: "Engineering", s: 64 },
              { d: "Finance", s: 52 },
              { d: "Customer Success", s: 41 },
              { d: "People / HR", s: 33 },
              { d: "Legal", s: 22 },
            ].map(r => (
              <li key={r.d}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{r.d}</span><span className="font-mono">{r.s}</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-destructive" style={{ width: `${r.s}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <SectionTitle title="Geo-Distribution of Anomalies" action={<Badge tone="info"><Globe2 className="h-3 w-3 mr-1" />24h</Badge>} />
          <ul className="space-y-2 text-sm">
            {[
              { c: "🇩🇪 Germany", n: 142 },
              { c: "🇺🇸 United States", n: 118 },
              { c: "🇬🇧 United Kingdom", n: 87 },
              { c: "🇸🇬 Singapore", n: 54 },
              { c: "🇮🇳 India", n: 41 },
              { c: "🇧🇷 Brazil", n: 27 },
              { c: "🌐 TOR / Anonymiser", n: 18, tone: "danger" as const },
            ].map(r => (
              <li key={r.c} className="flex items-center justify-between border-b border-border/50 pb-1">
                <span>{r.c}</span>
                <span className="font-mono text-xs">{r.n}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </PageShell>
  );
}
