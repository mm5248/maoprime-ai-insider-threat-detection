import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, SectionTitle } from "@/components/page-shell";
import { AlertTriangle, DollarSign, Clock, EyeOff } from "lucide-react";

export const Route = createFileRoute("/problem")({ component: Problem });

function Problem() {
  return (
    <PageShell
      eyebrow="Problem Statement"
      title="Why insider threats remain the hardest breach to detect"
      description="Traditional perimeter and signature-based controls fail against trusted identities operating within authorised systems."
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { i: DollarSign, l: "Avg cost per incident", v: "$15.4M", t: "Ponemon Institute, 2024" },
          { i: Clock, l: "Mean dwell time", v: "85 days", t: "Industry benchmark" },
          { i: EyeOff, l: "Go undetected", v: "62%", t: "Insider threat report" },
          { i: AlertTriangle, l: "Breaches caused", v: "34%", t: "Verizon DBIR" },
        ].map(s => (
          <Card key={s.l}>
            <s.i className="h-5 w-5 text-destructive mb-2" />
            <div className="text-2xl font-bold">{s.v}</div>
            <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5 italic">{s.t}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <SectionTitle title="Threat Categories" description="Patterns observed across our customer base" />
          <ul className="space-y-3 text-sm">
            {[
              { name: "Malicious insider", desc: "Disgruntled employee exfiltrating IP before resignation." },
              { name: "Negligent insider", desc: "Misconfigured share, accidental email, weak password reuse." },
              { name: "Compromised insider", desc: "Phished credentials abused by external attacker." },
              { name: "Third-party / contractor", desc: "Vendor account with over-privileged access." },
              { name: "Privileged abuse", desc: "Admin granting silent rights or disabling logs." },
            ].map(c => (
              <li key={c.name} className="border-l-2 border-primary/60 pl-3">
                <div className="font-medium">{c.name}</div>
                <div className="text-muted-foreground text-xs">{c.desc}</div>
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <SectionTitle title="Why existing tooling fails" />
          <ul className="space-y-3 text-sm">
            {[
              "SIEM rules generate >10,000 daily alerts — analyst fatigue and missed signal.",
              "DLP triggers on content, not intent — high false-positive rate.",
              "Identity logs lack behavioural context — no peer baselining.",
              "No correlation across endpoint, identity, cloud and SaaS telemetry.",
              "Manual triage averages 27 minutes per alert — unsustainable at scale.",
              "Lack of explainability — analysts can't justify or escalate decisions.",
            ].map(r => (
              <li key={r} className="flex gap-2">
                <AlertTriangle className="h-4 w-4 text-[color:var(--warning)] mt-0.5 shrink-0" />
                <span className="text-muted-foreground">{r}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mt-6 border-destructive/30">
        <SectionTitle title="Case study — Anonymised customer incident" />
        <p className="text-sm text-muted-foreground leading-relaxed">
          A senior product manager downloaded 14GB of customer data across 47 SharePoint sites over
          11 days prior to resignation. Activity stayed below DLP thresholds, used valid credentials
          and approved devices, and bypassed perimeter controls. The breach was discovered 91 days
          later — by which time data had been monetised. A behavioural baseline plus peer cohort
          comparison would have flagged the anomaly within the first 4 hours.
        </p>
      </Card>
    </PageShell>
  );
}
