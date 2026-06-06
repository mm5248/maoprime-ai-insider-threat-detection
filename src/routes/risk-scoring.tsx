import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Brain, TrendingUp, GitBranch, Database } from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from "recharts";

export const Route = createFileRoute("/risk-scoring")({
  head: () => ({ meta: [{ title: "AI Risk Scoring Engine · Maoprime" }] }),
  component: RiskScoring,
});

const features = [
  { name: "Data Access", value: 92 },
  { name: "Authentication", value: 71 },
  { name: "Endpoint", value: 84 },
  { name: "Network", value: 58 },
  { name: "Cloud Apps", value: 88 },
  { name: "Peer Deviation", value: 79 },
];

const contributing = [
  { f: "Off-hours bulk download from SharePoint", w: 28 },
  { f: "Sustained anomalous file-access entropy", w: 22 },
  { f: "Departure-indicator: 14d post resignation", w: 18 },
  { f: "Peer-group access deviation (z=3.4)", w: 16 },
  { f: "USB mass-storage attached on managed device", w: 9 },
  { f: "Failed MFA challenges (6 in 1h)", w: 7 },
];

function RiskScoring() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Intelligence"
        title="AI Risk Scoring Engine"
        description="A composite, explainable score (0–100) computed every 5 minutes per identity, blending 40+ behavioural features through a gradient-boosted ensemble."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border bg-gradient-surface p-8 shadow-card-soft lg:col-span-1">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Subject</div>
          <div className="mt-1 font-mono text-sm text-foreground">m.chen@maoprime.io</div>
          <Badge variant="outline" className="mt-2 border-risk-critical/30 bg-risk-critical/10 text-risk-critical">
            Critical · escalated
          </Badge>
          <div className="mt-8 flex flex-col items-center">
            <div className="relative h-44 w-44">
              <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                <circle cx="60" cy="60" r="52" stroke="var(--border)" strokeWidth="10" fill="none" />
                <circle cx="60" cy="60" r="52" stroke="var(--risk-critical)" strokeWidth="10" fill="none"
                  strokeDasharray={2 * Math.PI * 52}
                  strokeDashoffset={2 * Math.PI * 52 * (1 - 0.94)}
                  strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-5xl font-semibold text-foreground">94</div>
                <div className="text-[10px] uppercase tracking-widest text-muted-foreground">AI Risk</div>
              </div>
            </div>
            <div className="mt-4 text-xs text-muted-foreground">Updated 38 seconds ago</div>
          </div>
        </Card>

        <Card className="border-border bg-card p-6 shadow-card-soft lg:col-span-2">
          <h3 className="text-base font-semibold text-foreground">Behavioural Feature Vector</h3>
          <p className="text-xs text-muted-foreground">Normalised activation across the 6 primary feature families</p>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={features}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="name" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
                <PolarRadiusAxis tick={{ fill: "var(--muted-foreground)", fontSize: 10 }} stroke="var(--border)" />
                <Radar dataKey="value" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.35} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <h3 className="text-base font-semibold text-foreground">Contributing Factors · Explainability</h3>
        <p className="text-xs text-muted-foreground">SHAP-derived weights for the current risk computation</p>
        <div className="mt-5 space-y-4">
          {contributing.map((c) => (
            <div key={c.f}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">{c.f}</span>
                <span className="font-mono text-xs text-primary">+{c.w}</span>
              </div>
              <Progress value={c.w * 3} className="mt-1.5 h-1.5" />
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { i: Brain, t: "Gradient Boosted Ensemble", d: "XGBoost + LightGBM with quarterly retraining on labelled incident corpus." },
          { i: GitBranch, t: "Peer-Group Modeling", d: "Identities clustered by role, dept, tenure — anomalies scored relative to cohort." },
          { i: TrendingUp, t: "Online Drift Detection", d: "ADWIN-based drift monitor triggers model refresh when behaviour shifts." },
          { i: Database, t: "Feature Store", d: "Centralised Azure ML feature store with point-in-time correctness." },
          { i: Brain, t: "Sequence Models", d: "Transformer encoder captures temporal patterns in user activity streams." },
          { i: GitBranch, t: "Analyst Feedback Loop", d: "Triage outcomes flow back into supervised training set within 24h." },
        ].map((m) => (
          <Card key={m.t} className="border-border bg-card p-5 shadow-card-soft">
            <m.i className="h-5 w-5 text-primary" />
            <div className="mt-3 font-medium text-foreground">{m.t}</div>
            <p className="mt-1 text-sm text-muted-foreground">{m.d}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
