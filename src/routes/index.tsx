import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ShieldCheck,
  Users,
  TrendingUp,
  Eye,
  Zap,
  Clock,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { PageHeader } from "@/components/PageHeader";
import { StatCard } from "@/components/StatCard";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [{ title: "Home Dashboard · Maoprime Insider Threat AI" }],
  }),
  component: HomeDashboard,
});

const trendData = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i}:00`,
  events: 800 + Math.round(Math.sin(i / 3) * 250 + Math.random() * 200),
  anomalies: 30 + Math.round(Math.cos(i / 4) * 18 + Math.random() * 15),
}));

const riskDistribution = [
  { name: "Critical", value: 12, color: "var(--risk-critical)" },
  { name: "High", value: 38, color: "var(--risk-high)" },
  { name: "Medium", value: 124, color: "var(--risk-medium)" },
  { name: "Low", value: 612, color: "var(--risk-low)" },
];

const topRiskyUsers = [
  { user: "m.chen@maoprime.io", dept: "Finance", score: 94, status: "critical", reason: "Bulk export · off-hours" },
  { user: "j.okafor@maoprime.io", dept: "Engineering", score: 87, status: "high", reason: "Repo clone spike" },
  { user: "s.patel@maoprime.io", dept: "Sales", score: 81, status: "high", reason: "CRM export · unusual geo" },
  { user: "k.müller@maoprime.io", dept: "Legal", score: 76, status: "high", reason: "SharePoint download surge" },
  { user: "r.alvarez@maoprime.io", dept: "HR", score: 68, status: "medium", reason: "Failed MFA · 6x" },
];

const liveAlerts = [
  { time: "11:42:08", sev: "critical", title: "Mass file exfiltration detected", user: "m.chen", rule: "DLP-447" },
  { time: "11:38:51", sev: "high", title: "Privileged role escalation", user: "svc-deploy", rule: "AAD-119" },
  { time: "11:31:14", sev: "medium", title: "Anomalous login geography", user: "s.patel", rule: "UEBA-22" },
  { time: "11:24:02", sev: "high", title: "USB mass storage attached", user: "j.okafor", rule: "EDR-08" },
];

const sevColor: Record<string, string> = {
  critical: "bg-risk-critical/15 text-risk-critical border-risk-critical/30",
  high: "bg-risk-high/15 text-risk-high border-risk-high/30",
  medium: "bg-risk-medium/15 text-risk-medium border-risk-medium/30",
  low: "bg-risk-low/15 text-risk-low border-risk-low/30",
};

function HomeDashboard() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="SOC Console"
        title="Insider Threat Operations"
        description="Real-time visibility into user risk, behavioural anomalies, and automated SOAR responses across your Microsoft Sentinel estate."
        actions={
          <>
            <Button variant="outline" className="border-border">
              <Clock className="mr-2 h-4 w-4" /> Last 24h
            </Button>
            <Button className="bg-gradient-cyber text-primary-foreground shadow-glow hover:opacity-90">
              <Zap className="mr-2 h-4 w-4" /> Run Hunt
            </Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Risk Score" value="7.4 / 10" delta="+0.8 vs yesterday" trend="down" icon={TrendingUp} tone="warning" />
        <StatCard label="Critical Alerts" value="12" delta="3 awaiting triage" trend="down" icon={AlertTriangle} tone="critical" />
        <StatCard label="Monitored Identities" value="14,238" delta="+162 onboarded" trend="up" icon={Users} />
        <StatCard label="Auto-Contained" value="86%" delta="SOAR playbooks · 24h" trend="up" icon={ShieldCheck} tone="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border bg-card p-6 shadow-card-soft lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-foreground">Telemetry & Anomalies</h3>
              <p className="text-xs text-muted-foreground">Events ingested vs. behavioural anomalies (24h)</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" />Events</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-risk-high" />Anomalies</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="ev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="an" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--risk-high)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="var(--risk-high)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="hour" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Area type="monotone" dataKey="events" stroke="var(--primary)" fill="url(#ev)" strokeWidth={2} />
                <Area type="monotone" dataKey="anomalies" stroke="var(--risk-high)" fill="url(#an)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-border bg-card p-6 shadow-card-soft">
          <h3 className="text-base font-semibold text-foreground">Risk Distribution</h3>
          <p className="mb-2 text-xs text-muted-foreground">Identities by AI risk band</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={riskDistribution} dataKey="value" innerRadius={50} outerRadius={80} paddingAngle={3} stroke="none">
                  {riskDistribution.map((d) => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 space-y-2">
            {riskDistribution.map((r) => (
              <div key={r.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <span className="h-2 w-2 rounded-sm" style={{ background: r.color }} />
                  {r.name}
                </span>
                <span className="font-mono text-foreground">{r.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="border-border bg-card p-6 shadow-card-soft lg:col-span-3">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-foreground">Top Risk Identities</h3>
              <p className="text-xs text-muted-foreground">Ranked by composite AI risk score</p>
            </div>
            <Button variant="ghost" size="sm" className="text-primary"><Eye className="mr-2 h-4 w-4" />View all</Button>
          </div>
          <div className="space-y-3">
            {topRiskyUsers.map((u) => (
              <div key={u.user} className="rounded-lg border border-border bg-muted/20 p-4 transition-colors hover:border-primary/40">
                <div className="flex items-center justify-between">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="truncate font-mono text-sm text-foreground">{u.user}</span>
                      <Badge variant="outline" className="border-border text-[10px]">{u.dept}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{u.reason}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-semibold text-foreground">{u.score}</div>
                    <Badge variant="outline" className={`border text-[10px] uppercase ${sevColor[u.status]}`}>{u.status}</Badge>
                  </div>
                </div>
                <Progress value={u.score} className="mt-3 h-1.5" />
              </div>
            ))}
          </div>
        </Card>

        <Card className="border-border bg-card p-6 shadow-card-soft lg:col-span-2">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-foreground">Live Alert Stream</h3>
              <p className="text-xs text-muted-foreground">Sentinel → Maoprime AI pipeline</p>
            </div>
            <span className="flex items-center gap-1.5 text-xs text-risk-low">
              <span className="h-2 w-2 animate-pulse rounded-full bg-risk-low" />
              Streaming
            </span>
          </div>
          <div className="space-y-2.5">
            {liveAlerts.map((a, i) => (
              <div key={i} className="flex items-start gap-3 rounded-md border border-border bg-muted/20 p-3">
                <Activity className={`mt-0.5 h-4 w-4 ${a.sev === "critical" ? "text-risk-critical" : a.sev === "high" ? "text-risk-high" : "text-risk-medium"}`} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium text-foreground">{a.title}</span>
                    <span className="font-mono text-[10px] text-muted-foreground">{a.time}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <span className="font-mono">{a.user}</span> · <span>{a.rule}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <div className="mb-4">
          <h3 className="text-base font-semibold text-foreground">Detection Coverage by MITRE ATT&amp;CK Tactic</h3>
          <p className="text-xs text-muted-foreground">Insider-relevant techniques mapped to active rules</p>
        </div>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[
              { t: "Initial Access", c: 12 },
              { t: "Persistence", c: 18 },
              { t: "Privilege Esc.", c: 22 },
              { t: "Defense Evasion", c: 14 },
              { t: "Credential Access", c: 27 },
              { t: "Discovery", c: 19 },
              { t: "Collection", c: 31 },
              { t: "Exfiltration", c: 38 },
              { t: "Impact", c: 9 },
            ]}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="t" tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="c" fill="var(--primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
