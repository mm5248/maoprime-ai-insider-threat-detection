import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, Badge, SectionTitle } from "@/components/page-shell";
import { Target, Layers, Users2, Calendar, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/overview")({ component: Overview });

function Overview() {
  return (
    <PageShell
      eyebrow="Project Overview"
      title="Maoprime AI Insider Threat Detection Platform"
      description="A production-grade SOC capability that fuses machine learning, behavioural analytics and Microsoft Sentinel to detect, score and respond to insider threats in real time."
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <SectionTitle title="Executive Summary" />
          <p className="text-sm text-muted-foreground leading-relaxed">
            Insider threats account for an estimated 34% of all enterprise data breaches and average
            $15.4M per incident. The Maoprime platform delivers an end-to-end detection and response
            capability that ingests identity, endpoint and cloud telemetry through Microsoft Sentinel,
            applies machine-learning risk scoring and UEBA baselines, and automates containment via
            SOAR playbooks. The result is a measurable reduction in dwell time from days to minutes.
          </p>
          <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { l: "Build phase", v: "Phase 3 / 4" },
              { l: "Pilot users", v: "14,287" },
              { l: "Data sources", v: "23" },
              { l: "Go-live", v: "Q3 2026" },
            ].map(s => (
              <div key={s.l} className="rounded-md border border-border bg-muted/20 p-3">
                <div className="text-xs text-muted-foreground">{s.l}</div>
                <div className="text-lg font-semibold mt-1">{s.v}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle title="Objectives" />
          <ul className="space-y-3 text-sm">
            {[
              "Reduce MTTD for insider threats by 85%",
              "Achieve >99% ML detection accuracy",
              "Automate Tier-1 triage end-to-end",
              "Unify identity, endpoint, and cloud signals",
              "Provide explainable AI for every alert",
            ].map(o => (
              <li key={o} className="flex gap-2"><CheckCircle2 className="h-4 w-4 text-[color:var(--success)] mt-0.5 shrink-0" /><span>{o}</span></li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        {[
          { icon: Target, title: "Scope", text: "All employees, contractors and service accounts across M365, Azure AD, endpoints and SaaS." },
          { icon: Layers, title: "Stack", text: "Microsoft Sentinel · Defender XDR · Azure ML · Logic Apps · KQL · Python." },
          { icon: Users2, title: "Stakeholders", text: "CISO, SOC, HR, Legal, Data Protection Officer, Risk & Compliance." },
          { icon: Calendar, title: "Timeline", text: "20-week delivery: discovery → pilot → tuning → enterprise rollout." },
        ].map(s => (
          <Card key={s.title}>
            <s.icon className="h-5 w-5 text-primary mb-2" />
            <div className="font-semibold">{s.title}</div>
            <p className="text-xs text-muted-foreground mt-1">{s.text}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <SectionTitle title="Delivery Roadmap" />
        <div className="space-y-3">
          {[
            { phase: "Phase 1", name: "Discovery & Data Onboarding", status: "complete", weeks: "Wk 1-4" },
            { phase: "Phase 2", name: "ML Model Training & UEBA Baselines", status: "complete", weeks: "Wk 5-10" },
            { phase: "Phase 3", name: "Sentinel & SOAR Integration", status: "in-progress", weeks: "Wk 11-16" },
            { phase: "Phase 4", name: "Pilot Validation & Enterprise Rollout", status: "upcoming", weeks: "Wk 17-20" },
          ].map(p => (
            <div key={p.phase} className="flex items-center gap-4 p-3 rounded-md border border-border bg-muted/10">
              <div className="text-xs font-mono text-muted-foreground w-16">{p.phase}</div>
              <div className="flex-1">
                <div className="text-sm font-medium">{p.name}</div>
                <div className="text-xs text-muted-foreground">{p.weeks}</div>
              </div>
              <Badge tone={p.status === "complete" ? "success" : p.status === "in-progress" ? "warning" : "default"}>
                {p.status}
              </Badge>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
