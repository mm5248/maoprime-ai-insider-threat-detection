import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, Badge, SectionTitle } from "@/components/page-shell";
import { Brain, Zap, Layers } from "lucide-react";

export const Route = createFileRoute("/risk-scoring")({ component: Risk });

const features = [
  { name: "Sign-in anomaly score", weight: 0.18, signal: "Identity" },
  { name: "Impossible travel", weight: 0.12, signal: "Identity" },
  { name: "Unusual file volume", weight: 0.15, signal: "Data" },
  { name: "Sensitive label access", weight: 0.10, signal: "Data" },
  { name: "Off-hours activity", weight: 0.07, signal: "Behaviour" },
  { name: "Peer cohort deviation", weight: 0.11, signal: "Behaviour" },
  { name: "Privilege change", weight: 0.09, signal: "Identity" },
  { name: "Resignation flag (HR)", weight: 0.08, signal: "Context" },
  { name: "USB insertion rate", weight: 0.05, signal: "Endpoint" },
  { name: "Cloud app risk", weight: 0.05, signal: "SaaS" },
];

export function Risk() {
  return (
    <PageShell
      eyebrow="AI Risk Scoring Engine"
      title="Explainable ML for every identity"
      description="An ensemble of XGBoost, Isolation Forest and LSTM models produces a 0–100 risk score per user, refreshed every 5 minutes."
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { l: "Model", v: "v4.2.1", t: "Ensemble" },
          { l: "Accuracy", v: "99.2%", t: "k-fold validation" },
          { l: "False positive", v: "1.4%", t: "30-day rolling" },
          { l: "Inference latency", v: "82ms", t: "p95" },
        ].map(s => (
          <Card key={s.l}>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            <div className="text-2xl font-bold mt-1">{s.v}</div>
            <div className="text-xs text-muted-foreground">{s.t}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <SectionTitle title="Feature Importance" description="Top contributing signals (SHAP values)" />
          <div className="space-y-2">
            {features.map(f => (
              <div key={f.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{f.name} <Badge tone="info">{f.signal}</Badge></span>
                  <span className="font-mono">{(f.weight * 100).toFixed(1)}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-accent" style={{ width: `${f.weight * 500}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle title="Model Pipeline" />
          <ol className="space-y-3 text-sm">
            {[
              { i: Layers, t: "Feature extraction from KQL", d: "142 engineered features per user/hour." },
              { i: Brain, t: "Ensemble scoring", d: "XGBoost (supervised) + Isolation Forest (unsupervised) + LSTM (sequence)." },
              { i: Zap, t: "Calibration & explainability", d: "Platt scaling + SHAP attribution per prediction." },
            ].map(s => (
              <li key={s.t} className="flex gap-3">
                <s.i className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <div className="font-medium">{s.t}</div>
                  <div className="text-xs text-muted-foreground">{s.d}</div>
                </div>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <Card className="mt-6">
        <SectionTitle title="Risk Band Policy" />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {[
            { band: "0–39 Low", tone: "success", action: "Monitor only" },
            { band: "40–59 Medium", tone: "info", action: "Soft alert to SOC queue" },
            { band: "60–79 High", tone: "warning", action: "MFA challenge + manager notify" },
            { band: "80–100 Critical", tone: "danger", action: "Auto-isolate + Tier-2 page" },
          ].map(b => (
            <div key={b.band} className="rounded-md border border-border p-3">
              <Badge tone={b.tone as any}>{b.band}</Badge>
              <div className="mt-2 text-sm">{b.action}</div>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
