import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldAlert, Users, Activity, AlertOctagon, Cpu, Eye, Zap,
  ArrowRight, ChevronRight, Clock, Globe2, Lock, Radio, ShieldCheck, Crosshair,
} from "lucide-react";
import { PageShell, StatCard, Card, Badge, SectionTitle } from "@/components/page-shell";
import { AreaChart, DonutMulti, Heatmap, Gauge, LegendDot, chartColor as C } from "@/components/charts";

export const Route = createFileRoute("/")({ component: Home });

const liveAlerts = [
  { id: "INC-4821", user: "j.becker@maoprime.com",   risk: 94, type: "Data Exfiltration",     tactic: "TA0010", time: "2m",  tone: "danger"  as const },
  { id: "INC-4820", user: "a.huang@maoprime.com",    risk: 78, type: "Unusual Sign-in (TOR)", tactic: "TA0001", time: "11m", tone: "danger"  as const },
  { id: "INC-4819", user: "m.silva@maoprime.com",    risk: 62, type: "Privilege Escalation",  tactic: "TA0004", time: "27m", tone: "warning" as const },
  { id: "INC-4818", user: "r.okafor@maoprime.com",   risk: 54, type: "Mass File Access",      tactic: "TA0009", time: "44m", tone: "warning" as const },
  { id: "INC-4817", user: "t.nguyen@maoprime.com",   risk: 41, type: "After-hours Activity",  tactic: "TA0005", time: "1h",  tone: "info"    as const },
  { id: "INC-4816", user: "p.lindqvist@maoprime.com",risk: 37, type: "Mailbox Forwarding",    tactic: "TA0010", time: "1h",  tone: "info"    as const },
];

const topRisky = [
  { name: "Jonas Becker",   role: "Sales Engineer", score: 94, dept: "Revenue",     trend: "▲" },
  { name: "Amara Huang",    role: "DevOps Lead",    score: 78, dept: "Engineering", trend: "▲" },
  { name: "Miguel Silva",   role: "Finance Analyst",score: 62, dept: "Finance",     trend: "▲" },
  { name: "Rachel Okafor",  role: "HR Manager",     score: 54, dept: "People",      trend: "▼" },
  { name: "Tan Nguyen",     role: "ML Engineer",    score: 41, dept: "Engineering", trend: "▲" },
];

const RISK_TREND   = [22, 28, 26, 31, 38, 34, 42, 45, 41, 55, 48, 62, 71, 68];
const ALERT_TREND  = [ 6,  9,  7, 11, 14, 12, 18, 22, 17, 28, 24, 31, 36, 33];
const DAY_LABELS   = ["D-13","D-12","D-11","D-10","D-9","D-8","D-7","D-6","D-5","D-4","D-3","D-2","D-1","Today"];

// 7 days × 24 hours synthetic activity heatmap
const HEATMAP = Array.from({ length: 7 }, (_, d) =>
  Array.from({ length: 24 }, (_, h) => {
    const business = h >= 8 && h <= 18 ? 1 : 0.15;
    const weekend = d >= 5 ? 0.4 : 1;
    const spike = (d === 3 && h === 2) || (d === 5 && h === 23) ? 4 : 1;
    const base = Math.sin((h / 24) * Math.PI * 2 + d) * 0.4 + 0.6;
    return Math.round(business * weekend * spike * (base * 80 + 10));
  })
);

const GEO = [
  { country: "United States", code: "US", count: 4128, risk: "low"     as const },
  { country: "Germany",       code: "DE", count: 1620, risk: "low"     as const },
  { country: "United Kingdom",code: "GB", count: 1184, risk: "low"     as const },
  { country: "Singapore",     code: "SG", count:  742, risk: "low"     as const },
  { country: "Brazil",        code: "BR", count:  318, risk: "medium"  as const },
  { country: "Nigeria",       code: "NG", count:   46, risk: "high"    as const },
  { country: "Russia",        code: "RU", count:   12, risk: "critical" as const },
  { country: "North Korea",   code: "KP", count:    3, risk: "critical" as const },
];

const MITRE = [
  { id: "TA0010", name: "Exfiltration",     count: 142, tone: "danger"  as const },
  { id: "TA0001", name: "Initial Access",   count: 118, tone: "warning" as const },
  { id: "TA0004", name: "Priv. Escalation", count:  87, tone: "warning" as const },
  { id: "TA0009", name: "Collection",       count:  54, tone: "danger"  as const },
  { id: "TA0005", name: "Defense Evasion",  count:  41, tone: "info"    as const },
  { id: "TA0006", name: "Credential Access",count:  33, tone: "warning" as const },
];

function Home() {
  return (
    <PageShell
      eyebrow="Security Operations Centre"
      title="Insider Threat Command Centre"
      description="Real-time AI risk scoring, behavioural analytics and Microsoft Sentinel telemetry across 14,287 monitored identities."
      breadcrumbs={[{ label: "Home", to: "/" }, { label: "Command Centre" }]}
      actions={
        <>
          <Link
            to="/analytics"
            className="inline-flex items-center gap-2 rounded-md border border-border bg-card/60 hover:bg-card px-3 py-2 text-sm font-medium transition"
          >
            Analytics
          </Link>
          <Link
            to="/executive"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition shadow-[var(--shadow-glow)]"
          >
            Executive View <ArrowRight className="h-4 w-4" />
          </Link>
        </>
      }
    >
      {/* KPI row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <StatCard label="Monitored Identities" value="14,287" delta="+312 wk"     trend="up"   icon={Users}        tone="primary" />
        <StatCard label="Active High-Risk"     value="37"      delta="-8 vs 24h"  trend="down" icon={ShieldAlert}  tone="danger"  />
        <StatCard label="Open Incidents"       value="124"     delta="9 critical" trend="up"   icon={AlertOctagon} tone="warning" />
        <StatCard label="MTTD"                 value="3m 42s"  delta="-21% MoM"   trend="down" icon={Activity}     tone="success" />
      </div>

      {/* Trend area + Donut + Gauge */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <Card className="lg:col-span-2 grid-backdrop">
          <SectionTitle
            title="Risk &amp; Alert Velocity"
            description="Aggregate insider risk vs alert count · last 14 days"
            action={
              <div className="flex items-center gap-3">
                <LegendDot color={C.primary}>Risk score</LegendDot>
                <LegendDot color={C.danger}>Alerts</LegendDot>
                <Badge tone="info"><Radio className="h-3 w-3 mr-1" />Sentinel live</Badge>
              </div>
            }
          />
          <div className="h-44 sm:h-56">
            <AreaChart
              ariaLabel="Risk score and alert count over 14 days"
              labels={DAY_LABELS}
              series={[
                { label: "Risk",   data: RISK_TREND,  color: C.primary },
                { label: "Alerts", data: ALERT_TREND, color: C.danger },
              ]}
              height={220}
            />
          </div>
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-border text-center">
            <div><div className="text-lg sm:text-xl font-bold tabular">68</div><div className="text-[10px] uppercase tracking-wider text-muted-foreground">Avg Score</div></div>
            <div><div className="text-lg sm:text-xl font-bold text-[color:var(--success)] tabular">99.2%</div><div className="text-[10px] uppercase tracking-wider text-muted-foreground">Model Acc.</div></div>
            <div><div className="text-lg sm:text-xl font-bold text-[color:var(--warning)] tabular">1.4%</div><div className="text-[10px] uppercase tracking-wider text-muted-foreground">FP Rate</div></div>
            <div><div className="text-lg sm:text-xl font-bold text-primary tabular">2.1B</div><div className="text-[10px] uppercase tracking-wider text-muted-foreground">Events/d</div></div>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Risk Distribution" description="Population breakdown · live" />
          <div className="flex items-center gap-4">
            <DonutMulti
              centerLabel="Users"
              centerValue="14.3K"
              segments={[
                { label: "Low",      value: 13720, color: C.success },
                { label: "Medium",   value:   480, color: C.warning },
                { label: "High",     value:    50, color: C.danger  },
                { label: "Critical", value:    37, color: C.violet  },
              ]}
            />
            <div className="flex-1 space-y-2 text-xs">
              <Row color={C.success} label="Low"      value="13,720" pct="96.0%" />
              <Row color={C.warning} label="Medium"   value="480"    pct="3.4%"  />
              <Row color={C.danger}  label="High"     value="50"     pct="0.4%"  />
              <Row color={C.violet}  label="Critical" value="37"     pct="0.3%"  />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <Gauge value={0.91} label="Model Confidence" />
          </div>
        </Card>
      </div>

      {/* Heatmap + Geo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <Card className="lg:col-span-2">
          <SectionTitle
            title="Activity Heatmap"
            description="Sign-in volume by day &amp; hour (UTC) · anomalies highlighted"
            action={<Badge tone="warning"><Clock className="h-3 w-3 mr-1" />2 spikes</Badge>}
          />
          <Heatmap
            ariaLabel="Activity heatmap by day and hour"
            matrix={HEATMAP}
            xLabels={Array.from({ length: 24 }, (_, h) => `${h.toString().padStart(2, "0")}`)}
            yLabels={["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]}
          />
          <div className="mt-3 flex items-center justify-between text-[10px] text-muted-foreground">
            <span className="font-mono uppercase tracking-wider">Cooler ← volume → hotter</span>
            <span className="font-mono">UTC · last 7 days</span>
          </div>
        </Card>

        <Card>
          <SectionTitle
            title="Geo Sign-in Distribution"
            description="By source country · 24h"
            action={<Badge tone="danger"><Globe2 className="h-3 w-3 mr-1" />2 sanctioned</Badge>}
          />
          <ul className="space-y-2.5">
            {GEO.map(g => {
              const tone =
                g.risk === "critical" ? "text-destructive" :
                g.risk === "high"     ? "text-[color:var(--warning)]" :
                g.risk === "medium"   ? "text-primary" : "text-muted-foreground";
              return (
                <li key={g.code} className="flex items-center gap-2 text-xs">
                  <span className="font-mono w-7 text-muted-foreground">{g.code}</span>
                  <span className="flex-1 truncate">{g.country}</span>
                  <span className="tabular w-14 text-right">{g.count.toLocaleString()}</span>
                  <span className={`uppercase text-[10px] font-semibold tracking-wider w-14 text-right ${tone}`}>{g.risk}</span>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      {/* Live alerts + top risky */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
        <Card className="lg:col-span-2">
          <SectionTitle
            title="Live Alert Feed"
            description="AI-triaged events from Microsoft Sentinel &amp; UEBA pipeline"
            action={<Link to="/analytics" className="text-xs text-primary hover:underline">View all →</Link>}
          />
          <div className="overflow-x-auto -mx-4 sm:-mx-5 px-4 sm:px-5">
            <table className="w-full text-sm min-w-[640px]">
              <thead className="text-[10px] uppercase tracking-wider text-muted-foreground">
                <tr className="border-b border-border">
                  <th scope="col" className="text-left py-2 font-medium">Incident</th>
                  <th scope="col" className="text-left py-2 font-medium">User</th>
                  <th scope="col" className="text-left py-2 font-medium">Type</th>
                  <th scope="col" className="text-left py-2 font-medium">MITRE</th>
                  <th scope="col" className="text-left py-2 font-medium">Risk</th>
                  <th scope="col" className="text-right py-2 font-medium">Time</th>
                </tr>
              </thead>
              <tbody>
                {liveAlerts.map(a => (
                  <tr key={a.id} className="border-b border-border/40 hover:bg-muted/30 transition">
                    <td className="py-2.5 font-mono text-xs">{a.id}</td>
                    <td className="py-2.5 text-xs truncate max-w-[180px]">{a.user}</td>
                    <td className="py-2.5"><Badge tone={a.tone}>{a.type}</Badge></td>
                    <td className="py-2.5 font-mono text-[11px] text-muted-foreground">{a.tactic}</td>
                    <td className="py-2.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden" role="progressbar" aria-valuenow={a.risk} aria-valuemin={0} aria-valuemax={100}>
                          <div className={`h-full ${a.risk > 80 ? "bg-destructive" : a.risk > 60 ? "bg-[color:var(--warning)]" : "bg-primary"}`} style={{ width: `${a.risk}%` }} />
                        </div>
                        <span className="font-mono text-xs tabular w-6">{a.risk}</span>
                      </div>
                    </td>
                    <td className="py-2.5 text-xs text-muted-foreground text-right tabular">{a.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Top Risky Identities" action={<Badge tone="danger"><Crosshair className="h-3 w-3 mr-1" />Watch</Badge>} />
          <ul className="space-y-1">
            {topRisky.map(u => (
              <li key={u.name}>
                <button className="w-full flex items-center gap-3 p-2 rounded-md hover:bg-muted/30 transition text-left">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold text-primary-foreground shrink-0" aria-hidden="true">
                    {u.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{u.name}</div>
                    <div className="text-[11px] text-muted-foreground truncate">{u.role} · {u.dept}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-bold font-mono tabular ${u.score > 80 ? "text-destructive" : u.score > 60 ? "text-[color:var(--warning)]" : "text-primary"}`}>
                      {u.score}
                    </div>
                    <div className="text-[10px] text-muted-foreground">{u.trend} 7d</div>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* MITRE coverage */}
      <Card className="mb-4 sm:mb-6">
        <SectionTitle
          title="MITRE ATT&amp;CK Tactic Coverage"
          description="Detections triggered in the last 24h, mapped to ATT&amp;CK Enterprise tactics"
          action={<Badge tone="success"><ShieldCheck className="h-3 w-3 mr-1" />94% coverage</Badge>}
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
          {MITRE.map(m => (
            <div key={m.id} className="rounded-md border border-border bg-background/40 p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] text-muted-foreground">{m.id}</span>
                <Badge tone={m.tone}>{m.count}</Badge>
              </div>
              <div className="text-xs font-medium truncate">{m.name}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick links */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
        {[
          { icon: Cpu,  title: "AI Risk Engine",       desc: "Isolation Forest scoring across 142 signals.", to: "/risk-scoring" },
          { icon: Eye,  title: "Behaviour Analytics",  desc: "UEBA baselines per user and peer cohort.",      to: "/behaviour" },
          { icon: Zap,  title: "SOAR Playbooks",       desc: "Auto-contain, disable, MFA-force & notify.",    to: "/soar" },
        ].map(c => (
          <Link key={c.to} to={c.to} className="group focus:outline-none">
            <Card className="hover:border-primary/60 group-focus-visible:border-primary transition h-full">
              <div className="flex items-center gap-2 mb-2">
                <div className="rounded-md bg-primary/10 ring-1 ring-primary/30 p-1.5 text-primary">
                  <c.icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="font-semibold flex-1">{c.title}</div>
                <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition text-muted-foreground" aria-hidden="true" />
              </div>
              <p className="text-xs text-muted-foreground">{c.desc}</p>
            </Card>
          </Link>
        ))}
      </div>

      <footer className="mt-6 sm:mt-8 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-wider text-muted-foreground">
        <span className="flex items-center gap-2"><Lock className="h-3 w-3" aria-hidden="true" />Encrypted in transit · AES-256 at rest</span>
        <span className="tabular">Source · InsiderThreatRisk_CL · model iforest-v2.4.1</span>
      </footer>
    </PageShell>
  );
}

function Row({ color, label, value, pct }: { color: string; label: string; value: string; pct: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="h-2 w-2 rounded-full shrink-0" style={{ background: color }} aria-hidden="true" />
      <span className="text-muted-foreground flex-1">{label}</span>
      <span className="font-mono tabular">{value}</span>
      <span className="font-mono tabular text-muted-foreground w-12 text-right">{pct}</span>
    </div>
  );
}
