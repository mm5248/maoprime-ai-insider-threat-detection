import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { AlertTriangle, Clock, DollarSign, TrendingDown, UserX, Eye, Database } from "lucide-react";

export const Route = createFileRoute("/problem")({
  head: () => ({ meta: [{ title: "Problem Statement · Maoprime" }] }),
  component: Problem,
});

function Problem() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Why Maoprime"
        title="Problem Statement"
        description="Insider threats — malicious or negligent — account for a growing share of enterprise breaches, yet remain the hardest class of attack to detect with conventional security tooling."
      />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { v: "60%", l: "of breaches involve an insider", i: UserX, tone: "text-risk-critical bg-risk-critical/10" },
          { v: "$16.2M", l: "avg. annual cost per org", i: DollarSign, tone: "text-risk-high bg-risk-high/10" },
          { v: "85 days", l: "median time to contain", i: Clock, tone: "text-risk-medium bg-risk-medium/10" },
          { v: "44%", l: "rise in incidents YoY", i: TrendingDown, tone: "text-primary bg-primary/10" },
        ].map((s) => (
          <Card key={s.l} className="border-border bg-card p-5 shadow-card-soft">
            <div className={`flex h-10 w-10 items-center justify-center rounded-md ${s.tone}`}>
              <s.i className="h-5 w-5" />
            </div>
            <div className="mt-3 text-3xl font-semibold text-foreground">{s.v}</div>
            <div className="mt-1 text-xs text-muted-foreground">{s.l}</div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card p-6 shadow-card-soft">
          <h3 className="text-lg font-semibold text-foreground">Why insider threats evade traditional defences</h3>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            {[
              "Authorised users operate within trusted boundaries — perimeter tools see nothing wrong.",
              "Signatures and IOC-based detection miss novel, behaviour-driven misuse.",
              "Static rules generate excessive false positives and alert fatigue.",
              "SOC teams lack identity context to differentiate normal vs. malicious behaviour.",
              "Investigations span fragmented tools — email, files, endpoints, cloud apps.",
            ].map((p) => (
              <li key={p} className="flex gap-3">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-risk-high" />
                <span className="text-foreground/80">{p}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="border-border bg-card p-6 shadow-card-soft">
          <h3 className="text-lg font-semibold text-foreground">Classes of insider risk we address</h3>
          <div className="mt-4 space-y-3">
            {[
              { t: "Malicious Insider", d: "Disgruntled employee deliberately exfiltrating IP or sabotaging systems.", i: UserX },
              { t: "Compromised Account", d: "External attacker leveraging stolen credentials of a trusted user.", i: Eye },
              { t: "Negligent User", d: "Accidental data exposure through misconfiguration or shadow IT.", i: AlertTriangle },
              { t: "Departing Employee", d: "Pre-resignation data hoarding from CRM, repos, or file shares.", i: Database },
            ].map((c) => (
              <div key={c.t} className="flex items-start gap-3 rounded-md border border-border bg-muted/20 p-3">
                <c.i className="mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <div className="text-sm font-medium text-foreground">{c.t}</div>
                  <p className="mt-0.5 text-xs text-muted-foreground">{c.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="border-l-4 border-l-primary bg-card p-6 shadow-card-soft">
        <div className="text-xs uppercase tracking-wider text-primary">Our Thesis</div>
        <p className="mt-2 text-lg leading-relaxed text-foreground">
          The only durable defence against insider threats is to understand <em>who is normal</em> for every identity in the
          organisation — then surface, in real time, the few who are not. Maoprime makes that possible at enterprise scale.
        </p>
      </Card>
    </div>
  );
}
