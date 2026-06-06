import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from "recharts";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Dashboard Analytics · Maoprime" }] }),
  component: Analytics,
});

const incidents = [
  { m: "Jan", det: 84, res: 78 },
  { m: "Feb", det: 92, res: 88 },
  { m: "Mar", det: 71, res: 70 },
  { m: "Apr", det: 118, res: 112 },
  { m: "May", det: 134, res: 128 },
  { m: "Jun", det: 96, res: 94 },
  { m: "Jul", det: 142, res: 138 },
  { m: "Aug", det: 121, res: 119 },
];

const dept = [
  { d: "Finance", c: 42 },
  { d: "Engineering", c: 38 },
  { d: "Sales", c: 31 },
  { d: "Legal", c: 18 },
  { d: "HR", c: 12 },
  { d: "Marketing", c: 9 },
  { d: "Ops", c: 22 },
];

function Analytics() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Reporting"
        title="Dashboard Analytics"
        description="Executive-ready metrics on detection performance, response efficacy, and organisational risk posture."
      />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { l: "Mean Detection Time", v: "3.2 min" },
          { l: "Mean Response Time", v: "84 sec" },
          { l: "True Positive Rate", v: "94.6%" },
          { l: "Analyst Hours Saved · 30d", v: "1,820" },
        ].map((s) => (
          <Card key={s.l} className="border-border bg-card p-5 shadow-card-soft">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            <div className="mt-2 text-3xl font-semibold text-foreground">{s.v}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card p-6 shadow-card-soft">
          <h3 className="text-base font-semibold text-foreground">Incidents · Detected vs Resolved</h3>
          <p className="text-xs text-muted-foreground">8-month trend across all severities</p>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={incidents}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="m" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="det" name="Detected" stroke="var(--primary)" strokeWidth={2.5} dot={{ r: 3 }} />
                <Line type="monotone" dataKey="res" name="Resolved" stroke="var(--risk-low)" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-border bg-card p-6 shadow-card-soft">
          <h3 className="text-base font-semibold text-foreground">Risk by Department</h3>
          <p className="text-xs text-muted-foreground">Aggregate scored identities · last 30 days</p>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dept} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis type="number" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis dataKey="d" type="category" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} width={80} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="c" fill="var(--primary)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <h3 className="text-base font-semibold text-foreground">Compliance & Audit Readiness</h3>
        <div className="mt-4 grid gap-4 md:grid-cols-4">
          {[
            { f: "ISO 27001", c: "98%" },
            { f: "SOC 2 Type II", c: "100%" },
            { f: "GDPR", c: "96%" },
            { f: "NIST 800-53", c: "94%" },
          ].map((c) => (
            <div key={c.f} className="rounded-lg border border-border bg-muted/20 p-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.f}</div>
              <div className="mt-2 text-2xl font-semibold text-risk-low">{c.c}</div>
              <div className="text-[10px] text-muted-foreground">Control coverage</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
