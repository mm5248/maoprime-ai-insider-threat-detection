import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, Badge, SectionTitle } from "@/components/page-shell";
import { Activity, Users2 } from "lucide-react";

export const Route = createFileRoute("/behaviour")({ component: Behaviour });

function HeatRow({ label, values }: { label: string; values: number[] }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-20 text-xs text-muted-foreground truncate">{label}</div>
      <div className="flex gap-0.5 flex-1">
        {values.map((v, i) => (
          <div key={i} className="flex-1 h-5 rounded-sm"
            style={{ background: `oklch(${0.25 + v * 0.55} ${0.05 + v * 0.2} ${250 - v * 70})` }}
            title={`${v}`} />
        ))}
      </div>
    </div>
  );
}

function Behaviour() {
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const rand = (seed: number) => {
    const arr = [];
    let s = seed;
    for (let i = 0; i < 24; i++) {
      s = (s * 9301 + 49297) % 233280;
      arr.push(s / 233280);
    }
    return arr;
  };

  return (
    <PageShell
      eyebrow="Behaviour Analytics"
      title="User & Entity Behaviour Analytics (UEBA)"
      description="Per-identity baselines plus peer cohort comparison surface deviations invisible to static rules."
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card>
          <SectionTitle title="Identity Baseline" description="Jonas Becker · Sales Engineer" />
          <ul className="space-y-2 text-sm">
            {[
              { k: "Typical login window", v: "08:30–18:45 UTC" },
              { k: "Avg files / day", v: "42 (σ 11)" },
              { k: "Top 3 apps", v: "Salesforce, M365, GitHub" },
              { k: "Common locations", v: "Berlin, Munich" },
              { k: "Devices", v: "MBP-7821, iPhone-441" },
            ].map(b => (
              <li key={b.k} className="flex justify-between border-b border-border/50 pb-1">
                <span className="text-muted-foreground">{b.k}</span>
                <span className="font-mono text-xs">{b.v}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <SectionTitle title="Current 24h Activity" description="Deviation from baseline" />
          <ul className="space-y-2 text-sm">
            {[
              { k: "Login 02:47 UTC", tone: "danger" as const, d: "Outside window · +6.2σ" },
              { k: "Downloaded 312 files", tone: "danger" as const, d: "7.4× baseline" },
              { k: "Source IP — TOR exit", tone: "danger" as const, d: "Never seen prior" },
              { k: "USB device inserted", tone: "warning" as const, d: "First time in 90d" },
              { k: "Mass Salesforce export", tone: "warning" as const, d: "Above peer cohort" },
            ].map(a => (
              <li key={a.k} className="flex items-start justify-between gap-2">
                <span>{a.k}<div className="text-xs text-muted-foreground">{a.d}</div></span>
                <Badge tone={a.tone}>anomaly</Badge>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <SectionTitle title="Peer Cohort" description="Sales Eng · EMEA (n=87)" />
          <div className="space-y-3">
            {[
              { k: "File downloads / day", you: 312, peer: 38 },
              { k: "Cloud apps used", you: 11, peer: 5 },
              { k: "Off-hours sessions", you: 4, peer: 0.2 },
              { k: "Distinct geos / 7d", you: 6, peer: 1.4 },
            ].map(p => (
              <div key={p.k}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{p.k}</span>
                  <span className="font-mono"><span className="text-destructive">{p.you}</span> vs {p.peer}</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-destructive" style={{ width: `${Math.min(100, (p.you / (p.peer * 10)) * 100)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <SectionTitle title="Activity Heatmap" description="Last 7 days × 24 hours · darker = higher activity" action={<Badge tone="info"><Activity className="h-3 w-3 mr-1" />live</Badge>} />
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-20" />
            <div className="flex gap-0.5 flex-1 text-[9px] text-muted-foreground">
              {hours.map(h => <div key={h} className="flex-1 text-center">{h % 4 === 0 ? `${h}h` : ""}</div>)}
            </div>
          </div>
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => (
            <HeatRow key={d} label={d} values={rand(i + 1)} />
          ))}
        </div>
      </Card>

      <Card className="mt-6">
        <SectionTitle title="Behavioural Signals Tracked" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
          {[
            "Sign-in patterns", "Geo-velocity", "Device fingerprint", "App usage",
            "File access volume", "Sensitivity labels", "Email sending burst", "External sharing",
            "USB & print events", "VPN tunnel switches", "Privilege changes", "After-hours ratio",
            "Failed-auth pattern", "Group membership", "HR signals", "Calendar density",
          ].map(s => (
            <div key={s} className="flex items-center gap-2 px-2 py-1.5 rounded-md border border-border bg-muted/10">
              <Users2 className="h-3 w-3 text-primary" />
              {s}
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
