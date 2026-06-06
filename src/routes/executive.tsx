import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, Badge, SectionTitle, StatCard } from "@/components/page-shell";
import {
  Users, ShieldCheck, ShieldAlert, ShieldX, Flame, Activity,
  Building2, Brain, Wrench, FolderOpen, FolderCheck, TrendingDown, TrendingUp,
} from "lucide-react";

export const Route = createFileRoute("/executive")({ component: ExecutiveDashboard });

// ---------------------------------------------------------------------------
// Synthetic dataset (matches schema produced by generate_data.py / score_users.py)
// ---------------------------------------------------------------------------
const TOTAL_USERS = 4820;
const LOW = 4180;
const MEDIUM = 412;
const HIGH = 187;
const CRITICAL = 41;

const TOP_RISKY_USERS = [
  { upn: "h.becker@maoprime.com",    dept: "Finance",      score: 96, level: "Critical", reason: "Bulk file download + after-hours access",      action: "Disable account · Manual review" },
  { upn: "a.novak@maoprime.com",     dept: "Engineering",  score: 93, level: "Critical", reason: "Source-code repo exfiltration pattern",         action: "Revoke sessions · Force MFA" },
  { upn: "p.lindqvist@maoprime.com", dept: "Sales",        score: 91, level: "Critical", reason: "CRM mass export (Leaver flag)",                 action: "Disable account · Legal hold" },
  { upn: "s.okafor@maoprime.com",    dept: "HR",           score: 88, level: "Critical", reason: "Sensitive HR document download spike",          action: "Force password reset · Investigate" },
  { upn: "m.dubois@maoprime.com",    dept: "Legal",        score: 84, level: "Critical", reason: "New country login (TOR exit) + privileged op",  action: "Block sign-in · SOC review" },
  { upn: "j.tanaka@maoprime.com",    dept: "Engineering",  score: 78, level: "High",     reason: "Privileged access outside business hours",      action: "Require MFA re-registration" },
  { upn: "r.alvarez@maoprime.com",   dept: "Marketing",    score: 74, level: "High",     reason: "Anomalous SharePoint browsing volume",          action: "Add to watchlist · Notify manager" },
  { upn: "k.virtanen@maoprime.com",  dept: "Finance",      score: 71, level: "High",     reason: "USB mass-storage write event",                  action: "Disable removable media · Investigate" },
  { upn: "l.romano@maoprime.com",    dept: "IT Ops",       score: 68, level: "High",     reason: "Disabled MFA + new device enrolment",           action: "Force MFA · Notify manager" },
  { upn: "f.haddad@maoprime.com",    dept: "Sales",        score: 64, level: "High",     reason: "Mailbox auto-forwarding to external domain",    action: "Remove forwarding · Review mail flow" },
];

// Risk score trend (last 14 days, average score across population)
const RISK_TREND = [38, 41, 39, 43, 47, 46, 49, 52, 55, 53, 58, 62, 60, 64];

const RISK_BY_DEPARTMENT = [
  { dept: "Finance",         users: 612, avg: 58, crit: 11 },
  { dept: "Engineering",     users: 1180, avg: 52, crit: 9 },
  { dept: "Sales",           users: 740, avg: 49, crit: 8 },
  { dept: "HR",              users: 188, avg: 44, crit: 5 },
  { dept: "Legal",           users: 96,  avg: 41, crit: 3 },
  { dept: "IT Ops",          users: 312, avg: 38, crit: 3 },
  { dept: "Marketing",       users: 420, avg: 32, crit: 1 },
  { dept: "Customer Success",users: 1272, avg: 24, crit: 1 },
];

const TOP_THREAT_INDICATORS = [
  { name: "Bulk File Download",            count: 142, tone: "danger"  as const },
  { name: "After-Hours Privileged Access", count: 118, tone: "warning" as const },
  { name: "New Country Login",             count:  87, tone: "warning" as const },
  { name: "Mailbox Auto-Forwarding",       count:  54, tone: "danger"  as const },
  { name: "Leaver Sensitive Access",       count:  41, tone: "danger"  as const },
  { name: "Impossible Travel",             count:  33, tone: "warning" as const },
  { name: "USB Mass-Storage Write",        count:  27, tone: "warning" as const },
  { name: "MFA Disabled / New Device",     count:  19, tone: "info"    as const },
];

const RECOMMENDED_ACTIONS = [
  { action: "Force password reset",        count: 84, tone: "warning" as const },
  { action: "Require MFA re-registration", count: 67, tone: "warning" as const },
  { action: "Revoke active sessions",      count: 41, tone: "danger"  as const },
  { action: "Add to high-risk watchlist",  count: 38, tone: "info"    as const },
  { action: "Disable account (approval)",  count: 12, tone: "danger"  as const },
  { action: "Notify line manager",         count: 96, tone: "default" as const },
];

const OPEN_INCIDENTS  = 47;
const CLOSED_INCIDENTS = 312;
const MODEL_CONFIDENCE = 0.91;
const MODEL_VERSION    = "iforest-v2.4.1";

// ---------------------------------------------------------------------------
// Small visual helpers
// ---------------------------------------------------------------------------
function Sparkline({ data, max }: { data: number[]; max: number }) {
  const w = 100, h = 40;
  const step = w / (data.length - 1);
  const pts = data.map((v, i) => `${(i * step).toFixed(2)},${(h - (v / max) * h).toFixed(2)}`).join(" ");
  const area = `0,${h} ${pts} ${w},${h}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="oklch(0.70 0.18 210)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="oklch(0.70 0.18 210)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={area} fill="url(#trendGrad)" />
      <polyline points={pts} fill="none" stroke="oklch(0.70 0.18 210)" strokeWidth="1.5" />
    </svg>
  );
}

function levelTone(level: string): "success" | "info" | "warning" | "danger" {
  if (level === "Critical") return "danger";
  if (level === "High")     return "warning";
  if (level === "Medium")   return "info";
  return "success";
}

function Donut({ value, label }: { value: number; label: string }) {
  const r = 36, c = 2 * Math.PI * r;
  const offset = c - value * c;
  return (
    <div className="relative h-32 w-32">
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={r} stroke="oklch(0.30 0.025 250)" strokeWidth="10" fill="none" />
        <circle cx="50" cy="50" r={r} stroke="oklch(0.72 0.17 155)" strokeWidth="10" fill="none"
          strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-2xl font-bold">{Math.round(value * 100)}%</div>
        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
function ExecutiveDashboard() {
  const trendMax = Math.max(...RISK_TREND) * 1.1;
  const deptMaxAvg = Math.max(...RISK_BY_DEPARTMENT.map(d => d.avg));
  const indicatorMax = Math.max(...TOP_THREAT_INDICATORS.map(t => t.count));

  return (
    <PageShell
      eyebrow="Executive Security Dashboard"
      title="Insider Threat — Board View"
      description="Real-time view of population risk, top offenders and SOC response posture. Data sourced from the synthetic Maoprime dataset and InsiderThreatRisk_CL telemetry."
      actions={
        <>
          <Badge tone="info">Model {MODEL_VERSION}</Badge>
          <Badge tone="success">Last refresh · 2 min ago</Badge>
        </>
      }
    >
      {/* Population breakdown */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <StatCard label="Total Users"    value={TOTAL_USERS.toLocaleString()} delta="monitored" trend="up"   icon={Users}        tone="primary" />
        <StatCard label="Low Risk"       value={LOW.toLocaleString()}        delta={`${((LOW/TOTAL_USERS)*100).toFixed(1)}%`}      trend="down" icon={ShieldCheck}  tone="success" />
        <StatCard label="Medium Risk"    value={MEDIUM.toLocaleString()}     delta={`${((MEDIUM/TOTAL_USERS)*100).toFixed(1)}%`}   trend="up"   icon={ShieldAlert}  tone="primary" />
        <StatCard label="High Risk"      value={HIGH.toLocaleString()}       delta={`${((HIGH/TOTAL_USERS)*100).toFixed(1)}%`}     trend="up"   icon={ShieldX}      tone="warning" />
        <StatCard label="Critical Risk"  value={CRITICAL.toLocaleString()}   delta={`${((CRITICAL/TOTAL_USERS)*100).toFixed(2)}%`} trend="up"   icon={Flame}        tone="danger"  />
      </div>

      {/* Trend + Confidence + Incidents */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <SectionTitle
            title="Risk Trend · last 14 days"
            description="Mean Isolation-Forest risk score across the monitored population."
            action={<Badge tone="warning"><TrendingUp className="h-3 w-3 mr-1" />+18% w/w</Badge>}
          />
          <div className="h-40">
            <Sparkline data={RISK_TREND} max={trendMax} />
          </div>
          <div className="mt-2 flex justify-between text-[10px] text-muted-foreground font-mono">
            <span>D-14</span><span>D-10</span><span>D-7</span><span>D-3</span><span>Today</span>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Model Confidence" description={`Average ConfidenceScore · ${MODEL_VERSION}`} />
          <div className="flex items-center gap-4">
            <Donut value={MODEL_CONFIDENCE} label="Avg conf." />
            <div className="space-y-2 text-xs">
              <div className="flex justify-between gap-6"><span className="text-muted-foreground">Critical</span><span className="font-mono">0.96</span></div>
              <div className="flex justify-between gap-6"><span className="text-muted-foreground">High</span>    <span className="font-mono">0.92</span></div>
              <div className="flex justify-between gap-6"><span className="text-muted-foreground">Medium</span>  <span className="font-mono">0.87</span></div>
              <div className="flex justify-between gap-6"><span className="text-muted-foreground">Low</span>     <span className="font-mono">0.81</span></div>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard label="Open Incidents"     value={OPEN_INCIDENTS.toString()}       delta="9 critical · 18 high"  trend="up"   icon={FolderOpen}  tone="danger"  />
        <StatCard label="Closed Incidents"   value={CLOSED_INCIDENTS.toString()}     delta="last 30 days"          trend="down" icon={FolderCheck} tone="success" />
        <StatCard label="Avg Confidence"     value={`${(MODEL_CONFIDENCE*100).toFixed(0)}%`} delta="model healthy" trend="down" icon={Brain}       tone="primary" />
        <StatCard label="Auto-Actions Today" value="284"                              delta="SOAR playbooks"        trend="up"   icon={Wrench}      tone="warning" />
      </div>

      {/* Top users + Department risk */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <Card className="lg:col-span-2">
          <SectionTitle title="Top Risky Users" description="Highest RiskScore from the latest scoring run" action={<Badge tone="danger">{CRITICAL} critical</Badge>} />
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="text-[10px] uppercase tracking-wider text-muted-foreground border-b border-border">
                <tr>
                  <th className="text-left py-2 pr-2">UserPrincipalName</th>
                  <th className="text-left py-2 pr-2">Dept</th>
                  <th className="text-right py-2 pr-2">Score</th>
                  <th className="text-left py-2 pr-2">Level</th>
                  <th className="text-left py-2 pr-2">Top Risk Reason</th>
                  <th className="text-left py-2">Recommended Action</th>
                </tr>
              </thead>
              <tbody>
                {TOP_RISKY_USERS.map(u => (
                  <tr key={u.upn} className="border-b border-border/40 hover:bg-card/40">
                    <td className="py-2 pr-2 font-mono">{u.upn}</td>
                    <td className="py-2 pr-2 text-muted-foreground">{u.dept}</td>
                    <td className="py-2 pr-2 text-right font-mono font-bold">{u.score}</td>
                    <td className="py-2 pr-2"><Badge tone={levelTone(u.level)}>{u.level}</Badge></td>
                    <td className="py-2 pr-2 text-muted-foreground">{u.reason}</td>
                    <td className="py-2 text-muted-foreground">{u.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <SectionTitle title="Risk by Department" action={<Badge tone="info"><Building2 className="h-3 w-3 mr-1" />org</Badge>} />
          <ul className="space-y-3 text-sm">
            {RISK_BY_DEPARTMENT.map(r => (
              <li key={r.dept}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{r.dept} <span className="text-muted-foreground">· {r.users}</span></span>
                  <span className="font-mono">{r.avg} <span className="text-destructive">({r.crit})</span></span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-destructive"
                    style={{ width: `${(r.avg / deptMaxAvg) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Threat indicators + Recommended actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <SectionTitle title="Most Common Threat Indicators" description="Detection feature contributions across the last 24h" action={<Badge tone="warning"><Activity className="h-3 w-3 mr-1" />24h</Badge>} />
          <ul className="space-y-2 text-sm">
            {TOP_THREAT_INDICATORS.map(t => (
              <li key={t.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{t.name}</span>
                  <Badge tone={t.tone}>{t.count}</Badge>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full ${t.tone === "danger" ? "bg-destructive" : t.tone === "warning" ? "bg-[color:var(--warning)]" : "bg-primary"}`}
                    style={{ width: `${(t.count / indicatorMax) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <SectionTitle title="Recommended Actions" description="SOAR playbook triggers awaiting or executed" action={<Badge tone="info"><Wrench className="h-3 w-3 mr-1" />24h</Badge>} />
          <ul className="space-y-2 text-sm">
            {RECOMMENDED_ACTIONS.map(a => (
              <li key={a.action} className="flex items-center justify-between border-b border-border/40 pb-2">
                <span>{a.action}</span>
                <Badge tone={a.tone}>{a.count}</Badge>
              </li>
            ))}
          </ul>
          <div className="mt-4 grid grid-cols-2 gap-2 text-center">
            <div className="rounded-md border border-border bg-background/40 p-3">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Open Incidents</div>
              <div className="mt-1 text-2xl font-bold text-destructive">{OPEN_INCIDENTS}</div>
            </div>
            <div className="rounded-md border border-border bg-background/40 p-3">
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Closed (30d)</div>
              <div className="mt-1 text-2xl font-bold text-[color:var(--success)]">{CLOSED_INCIDENTS}</div>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 flex items-center justify-between text-[10px] uppercase tracking-wider text-muted-foreground">
        <span>Source · InsiderThreatRisk_CL · synthetic dataset v1.3</span>
        <span className="flex items-center gap-2">
          <TrendingDown className="h-3 w-3 text-[color:var(--success)]" /> MTTR improving 34% MoM
        </span>
      </div>
    </PageShell>
  );
}
