import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Target, Layers, Calendar, Users, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/overview")({
  head: () => ({ meta: [{ title: "Project Overview · Maoprime" }] }),
  component: Overview,
});

function Overview() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Project"
        title="Project Overview"
        description="Maoprime AI Insider Threat Detection unifies behavioural analytics, machine learning, and Microsoft Sentinel into a single SOC-grade platform purpose-built for modern enterprises."
      />

      <div className="grid gap-6 md:grid-cols-3">
        {[
          { icon: Target, label: "Mission", value: "Stop insider risk before it becomes a breach." },
          { icon: Calendar, label: "Phase", value: "Production GA · Release 2.4" },
          { icon: Users, label: "Target Org", value: "1,000 – 50,000 identities" },
        ].map((m) => (
          <Card key={m.label} className="border-border bg-card p-5 shadow-card-soft">
            <m.icon className="h-5 w-5 text-primary" />
            <div className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">{m.label}</div>
            <div className="mt-1 text-base font-medium text-foreground">{m.value}</div>
          </Card>
        ))}
      </div>

      <Card className="border-border bg-card p-8 shadow-card-soft">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary">Executive Summary</Badge>
            <h2 className="mt-4 text-2xl font-semibold text-foreground">A unified AI control plane for insider risk</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Traditional SIEMs flood analysts with low-fidelity signals. Maoprime layers
              behavioural baselines, peer-group analytics, and supervised ML on top of Microsoft Sentinel
              to surface only the few identities that genuinely matter — with full forensic context and
              automated SOAR response.
            </p>
          </div>
          <div className="space-y-3">
            {[
              "Unified telemetry across Microsoft 365, Entra ID, Defender, and endpoints",
              "Adaptive UEBA baselines per user, role, and peer-group cohort",
              "Composite AI risk scoring with explainable contributing factors",
              "Pre-built SOAR playbooks for containment, investigation, and HR escalation",
            ].map((b) => (
              <div key={b} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-risk-low" />
                <span className="text-sm text-foreground">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <div>
        <h3 className="mb-4 text-lg font-semibold text-foreground">Core Capabilities</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Layers, t: "Unified Telemetry", d: "Sentinel-native connectors across cloud, identity, and endpoint." },
            { icon: Sparkles, t: "AI Risk Engine", d: "Composite scoring across 40+ behavioural features." },
            { icon: ShieldCheck, t: "Adaptive Detection", d: "200+ analytic rules tuned with ML feedback loop." },
            { icon: Users, t: "Identity-Centric", d: "Every signal correlated to a person, role, and peer cohort." },
          ].map((c) => (
            <Card key={c.t} className="border-border bg-card p-5 shadow-card-soft transition-colors hover:border-primary/40">
              <c.icon className="h-5 w-5 text-primary" />
              <div className="mt-3 font-medium text-foreground">{c.t}</div>
              <p className="mt-1 text-sm text-muted-foreground">{c.d}</p>
            </Card>
          ))}
        </div>
      </div>

      <Card className="border-border bg-gradient-surface p-8 shadow-card-soft">
        <h3 className="text-lg font-semibold text-foreground">Project Milestones</h3>
        <div className="mt-6 space-y-4">
          {[
            { q: "Q1", t: "Discovery & threat modelling", s: "complete" },
            { q: "Q2", t: "Sentinel integration & data lake build-out", s: "complete" },
            { q: "Q3", t: "AI scoring engine & UEBA baselines", s: "complete" },
            { q: "Q4", t: "SOAR playbooks & production rollout", s: "in-progress" },
          ].map((m) => (
            <div key={m.q} className="flex items-center gap-4 rounded-md border border-border bg-card/60 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 font-mono text-sm font-semibold text-primary">{m.q}</div>
              <span className="flex-1 text-sm text-foreground">{m.t}</span>
              <Badge variant="outline" className={m.s === "complete" ? "border-risk-low/30 bg-risk-low/10 text-risk-low" : "border-risk-medium/30 bg-risk-medium/10 text-risk-medium"}>
                {m.s}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
