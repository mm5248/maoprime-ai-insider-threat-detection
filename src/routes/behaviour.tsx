import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ScatterChart, Scatter, ZAxis } from "recharts";
import { Activity, Clock, MapPin, Fingerprint } from "lucide-react";

export const Route = createFileRoute("/behaviour")({
  head: () => ({ meta: [{ title: "Behaviour Analytics · Maoprime" }] }),
  component: Behaviour,
});

const baseline = Array.from({ length: 14 }, (_, i) => ({
  day: `D${i + 1}`,
  user: 100 + Math.round(Math.sin(i / 2) * 20 + Math.random() * 15),
  peer: 95 + Math.round(Math.cos(i / 2) * 10 + Math.random() * 8),
  upper: 140,
  lower: 70,
}));

const scatter = Array.from({ length: 60 }, () => ({
  x: Math.random() * 24,
  y: Math.random() * 100,
  z: 100 + Math.random() * 400,
}));

function Behaviour() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="UEBA"
        title="Behaviour Analytics"
        description="Per-identity baselines built over rolling 30-day windows. Deviations are quantified, peer-compared, and surfaced as ranked anomalies."
      />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { i: Activity, l: "Baselined Identities", v: "14,238" },
          { i: Fingerprint, l: "Behaviour Features", v: "42" },
          { i: Clock, l: "Refresh Cadence", v: "5 min" },
          { i: MapPin, l: "Geos Tracked", v: "118" },
        ].map((s) => (
          <Card key={s.l} className="border-border bg-card p-5 shadow-card-soft">
            <s.i className="h-5 w-5 text-primary" />
            <div className="mt-3 text-2xl font-semibold text-foreground">{s.v}</div>
            <div className="text-xs text-muted-foreground">{s.l}</div>
          </Card>
        ))}
      </div>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-foreground">User vs. Peer-Group Baseline</h3>
            <p className="text-xs text-muted-foreground">Daily activity index — m.chen@maoprime.io vs. Finance peers</p>
          </div>
          <Badge variant="outline" className="border-risk-high/30 bg-risk-high/10 text-risk-high">+3.2σ deviation</Badge>
        </div>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={baseline}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="day" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
              <Line dataKey="upper" stroke="var(--risk-high)" strokeDasharray="4 4" dot={false} strokeWidth={1} />
              <Line dataKey="lower" stroke="var(--risk-high)" strokeDasharray="4 4" dot={false} strokeWidth={1} />
              <Line dataKey="peer" stroke="var(--muted-foreground)" strokeWidth={2} dot={false} />
              <Line dataKey="user" stroke="var(--primary)" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="border-border bg-card p-6 shadow-card-soft lg:col-span-3">
          <h3 className="text-base font-semibold text-foreground">Activity Heatmap · Hour vs Volume</h3>
          <p className="text-xs text-muted-foreground">Anomalous off-hour clusters surfaced automatically</p>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis type="number" dataKey="x" name="Hour" domain={[0, 24]} tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                <YAxis type="number" dataKey="y" name="Activity" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                <ZAxis type="number" dataKey="z" range={[40, 400]} />
                <Tooltip cursor={{ strokeDasharray: "3 3" }} contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Scatter data={scatter} fill="var(--primary)" fillOpacity={0.6} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="border-border bg-card p-6 shadow-card-soft lg:col-span-2">
          <h3 className="text-base font-semibold text-foreground">Top Anomalous Patterns</h3>
          <div className="mt-4 space-y-3">
            {[
              { t: "Impossible travel · Lagos→Berlin in 22m", s: "critical" },
              { t: "1,438 file downloads in 9 minutes", s: "critical" },
              { t: "First-ever access to /legal-archive", s: "high" },
              { t: "Console login from new device class", s: "medium" },
              { t: "Email forwarding rule created", s: "high" },
              { t: "Token replay across 3 IP ranges", s: "high" },
            ].map((a, i) => (
              <div key={i} className="flex items-start justify-between rounded-md border border-border bg-muted/20 p-3">
                <span className="text-sm text-foreground">{a.t}</span>
                <Badge variant="outline" className={
                  a.s === "critical" ? "border-risk-critical/30 bg-risk-critical/10 text-risk-critical text-[10px] uppercase" :
                  a.s === "high" ? "border-risk-high/30 bg-risk-high/10 text-risk-high text-[10px] uppercase" :
                  "border-risk-medium/30 bg-risk-medium/10 text-risk-medium text-[10px] uppercase"
                }>{a.s}</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
