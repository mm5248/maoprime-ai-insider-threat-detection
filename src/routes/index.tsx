import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldAlert, Users, Activity, AlertOctagon, TrendingUp, Cpu, Eye, Zap,
  ArrowRight, ChevronRight,
} from "lucide-react";
import { PageShell, StatCard, Card, Badge, SectionTitle } from "@/components/page-shell";

export const Route = createFileRoute("/")({ component: Home });

const liveAlerts = [
  { id: "INC-4821", user: "j.becker@maoprime.io", risk: 94, type: "Data Exfiltration", time: "2m ago", tone: "danger" as const },
  { id: "INC-4820", user: "a.huang@maoprime.io", risk: 78, type: "Unusual Sign-in (TOR)", time: "11m ago", tone: "danger" as const },
  { id: "INC-4819", user: "m.silva@maoprime.io", risk: 62, type: "Privilege Escalation", time: "27m ago", tone: "warning" as const },
  { id: "INC-4818", user: "r.okafor@maoprime.io", risk: 54, type: "Mass File Access", time: "44m ago", tone: "warning" as const },
  { id: "INC-4817", user: "t.nguyen@maoprime.io", risk: 41, type: "After-hours Activity", time: "1h ago", tone: "info" as const },
];

const topRisky = [
  { name: "Jonas Becker", role: "Sales Engineer", score: 94, dept: "Revenue" },
  { name: "Amara Huang", role: "DevOps Lead", score: 78, dept: "Engineering" },
  { name: "Miguel Silva", role: "Finance Analyst", score: 62, dept: "Finance" },
  { name: "Rachel Okafor", role: "HR Manager", score: 54, dept: "People" },
];

function Spark({ points }: { points: number[] }) {
  const max = Math.max(...points);
  const d = points.map((v, i) => `${i === 0 ? "M" : "L"} ${(i / (points.length - 1)) * 100} ${30 - (v / max) * 28}`).join(" ");
  return (
    <svg viewBox="0 0 100 30" className="w-full h-10">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function Home() {
  return (
    <PageShell
      eyebrow="Security Operations Centre"
      title="Insider Threat Command"
      description="Real-time AI risk scoring, behavioural analytics, and Microsoft Sentinel telemetry across your enterprise workforce."
      actions={
        <Link to="/analytics" className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90">
          Open Analytics <ArrowRight className="h-4 w-4" />
        </Link>
      }
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Monitored Identities" value="14,287" delta="+312 this week" trend="up" icon={Users} tone="primary" />
        <StatCard label="Active High-Risk Users" value="37" delta="-8 vs last 24h" trend="down" icon={ShieldAlert} tone="danger" />
        <StatCard label="Open Incidents" value="124" delta="9 critical" trend="up" icon={AlertOctagon} tone="warning" />
        <StatCard label="Mean Time to Detect" value="3m 42s" delta="-21% MoM" trend="down" icon={Activity} tone="success" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <SectionTitle
            title="Risk Score Trend — 14 days"
            description="Aggregated insider risk across all monitored identities"
            action={<Badge tone="info">Sentinel · live</Badge>}
          />
          <div className="text-primary">
            <Spark points={[12, 18, 22, 19, 28, 34, 30, 42, 38, 55, 48, 62, 71, 68]} />
          </div>
          <div className="grid grid-cols-4 gap-3 mt-4 pt-4 border-t border-border text-center">
            <div><div className="text-xl font-bold">68</div><div className="text-xs text-muted-foreground">Avg Score</div></div>
            <div><div className="text-xl font-bold text-[color:var(--success)]">99.2%</div><div className="text-xs text-muted-foreground">Model Acc.</div></div>
            <div><div className="text-xl font-bold text-[color:var(--warning)]">1.4%</div><div className="text-xs text-muted-foreground">False Positive</div></div>
            <div><div className="text-xl font-bold text-primary">2.1B</div><div className="text-xs text-muted-foreground">Events / day</div></div>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Threat Categories" description="Last 24 hours" />
          <ul className="space-y-3">
            {[
              { label: "Data Exfiltration", pct: 38, tone: "bg-destructive" },
              { label: "Credential Misuse", pct: 24, tone: "bg-[color:var(--warning)]" },
              { label: "Policy Violation", pct: 18, tone: "bg-primary" },
              { label: "Lateral Movement", pct: 12, tone: "bg-accent" },
              { label: "Shadow IT", pct: 8, tone: "bg-[color:var(--success)]" },
            ].map(r => (
              <li key={r.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">{r.label}</span>
                  <span className="font-mono">{r.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className={`h-full ${r.tone}`} style={{ width: `${r.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <SectionTitle
            title="Live Alert Feed"
            description="AI-triaged events from Microsoft Sentinel & UEBA pipeline"
            action={<Link to="/analytics" className="text-xs text-primary hover:underline">View all</Link>}
          />
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-xs uppercase tracking-wider text-muted-foreground">
                <tr className="border-b border-border">
                  <th className="text-left py-2 font-medium">Incident</th>
                  <th className="text-left py-2 font-medium">User</th>
                  <th className="text-left py-2 font-medium">Type</th>
                  <th className="text-left py-2 font-medium">Risk</th>
                  <th className="text-left py-2 font-medium">Time</th>
                </tr>
              </thead>
              <tbody>
                {liveAlerts.map(a => (
                  <tr key={a.id} className="border-b border-border/50 hover:bg-muted/30">
                    <td className="py-3 font-mono text-xs">{a.id}</td>
                    <td className="py-3 text-xs">{a.user}</td>
                    <td className="py-3"><Badge tone={a.tone}>{a.type}</Badge></td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 rounded-full bg-muted overflow-hidden">
                          <div className={`h-full ${a.risk > 80 ? "bg-destructive" : a.risk > 60 ? "bg-[color:var(--warning)]" : "bg-primary"}`} style={{ width: `${a.risk}%` }} />
                        </div>
                        <span className="font-mono text-xs">{a.risk}</span>
                      </div>
                    </td>
                    <td className="py-3 text-xs text-muted-foreground">{a.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Top Risky Identities" />
          <ul className="space-y-3">
            {topRisky.map(u => (
              <li key={u.name} className="flex items-center gap-3 p-2 rounded-md hover:bg-muted/30">
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-xs font-bold">
                  {u.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{u.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{u.role} · {u.dept}</div>
                </div>
                <div className={`text-sm font-bold font-mono ${u.score > 80 ? "text-destructive" : u.score > 60 ? "text-[color:var(--warning)]" : "text-primary"}`}>{u.score}</div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {[
          { icon: Cpu, title: "AI Risk Engine", desc: "Gradient-boosted scoring across 142 signals.", to: "/risk-scoring" },
          { icon: Eye, title: "Behaviour Analytics", desc: "UEBA baselines per user and peer cohort.", to: "/behaviour" },
          { icon: Zap, title: "SOAR Playbooks", desc: "Auto-contain, disable, and notify.", to: "/soar" },
        ].map(c => (
          <Link key={c.to} to={c.to} className="group">
            <Card className="hover:border-primary/60 transition">
              <c.icon className="h-6 w-6 text-primary mb-3" />
              <div className="font-semibold flex items-center gap-2">
                {c.title} <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition" />
              </div>
              <p className="text-xs text-muted-foreground mt-1">{c.desc}</p>
            </Card>
          </Link>
        ))}
      </div>
    </PageShell>
  );
}
