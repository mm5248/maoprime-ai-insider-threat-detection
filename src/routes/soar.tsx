import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Workflow, Zap, ShieldOff, Mail, UserX, FileSearch, Lock, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/soar")({
  head: () => ({ meta: [{ title: "SOAR Automation · Maoprime" }] }),
  component: SOAR,
});

const playbooks = [
  { n: "PB-001 · Auto-Isolate Compromised Endpoint", trigger: "Risk ≥ 90 & EDR signal", runs: 38, success: "97%", i: ShieldOff },
  { n: "PB-002 · Revoke Sessions & Force MFA", trigger: "Impossible travel", runs: 124, success: "99%", i: Lock },
  { n: "PB-003 · Disable Account & Notify HR", trigger: "Departure + exfil pattern", runs: 14, success: "100%", i: UserX },
  { n: "PB-004 · Quarantine Email & Reset Forwarding", trigger: "External forward rule", runs: 56, success: "98%", i: Mail },
  { n: "PB-005 · Enrich & Open ServiceNow Incident", trigger: "Any high severity alert", runs: 412, success: "100%", i: FileSearch },
  { n: "PB-006 · Block IP at Edge Firewall", trigger: "Repeated malicious origin", runs: 89, success: "96%", i: ShieldOff },
];

const flow = [
  { l: "Detect", d: "Sentinel analytics rule fires" },
  { l: "Enrich", d: "Identity, asset, threat-intel context attached" },
  { l: "Decide", d: "AI risk threshold & policy evaluation" },
  { l: "Respond", d: "Logic App executes containment steps" },
  { l: "Notify", d: "Analyst, HR, legal stakeholders informed" },
];

function SOAR() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Response"
        title="SOAR Automation"
        description="Pre-built Logic Apps playbooks orchestrate enrichment, containment, and stakeholder notification — reducing MTTR from hours to under 90 seconds."
      />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { l: "MTTR (auto)", v: "84s" },
          { l: "MTTR (manual baseline)", v: "4h 12m" },
          { l: "Playbook Runs · 30d", v: "1,284" },
          { l: "Automation Coverage", v: "86%" },
        ].map((s) => (
          <Card key={s.l} className="border-border bg-card p-5 shadow-card-soft">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            <div className="mt-2 text-3xl font-semibold text-foreground">{s.v}</div>
          </Card>
        ))}
      </div>

      <Card className="border-border bg-gradient-surface p-8 shadow-card-soft">
        <h3 className="text-base font-semibold text-foreground">Response Flow</h3>
        <div className="mt-6 grid gap-3 md:grid-cols-5">
          {flow.map((s, i) => (
            <div key={s.l} className="relative">
              <Card className="h-full border-border bg-card p-4 text-center">
                <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 font-mono text-xs font-semibold text-primary">{i + 1}</div>
                <div className="mt-2 text-sm font-semibold text-foreground">{s.l}</div>
                <p className="mt-1 text-xs text-muted-foreground">{s.d}</p>
              </Card>
              {i < flow.length - 1 && <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-primary md:block" />}
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-foreground">Active Playbooks</h3>
            <p className="text-xs text-muted-foreground">Azure Logic Apps · triggered by Sentinel incidents</p>
          </div>
          <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary">
            <Zap className="mr-1 h-3 w-3" /> 9 active
          </Badge>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {playbooks.map((p) => (
            <div key={p.n} className="flex items-start gap-3 rounded-lg border border-border bg-muted/20 p-4 transition-colors hover:border-primary/40">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <p.i className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-medium text-foreground">{p.n}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">Trigger · {p.trigger}</div>
                <div className="mt-2 flex items-center gap-3 text-xs">
                  <span className="font-mono text-muted-foreground">{p.runs} runs</span>
                  <span className="text-risk-low">● {p.success} success</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <h3 className="text-base font-semibold text-foreground">Sample Playbook · PB-001</h3>
        <p className="text-xs text-muted-foreground">Auto-isolate compromised endpoint</p>
        <div className="mt-4 space-y-2">
          {[
            "1. Receive Sentinel incident webhook (HTTP trigger)",
            "2. Query Maoprime risk score & contributing factors",
            "3. Call Defender for Endpoint · isolate device",
            "4. Revoke all Entra ID refresh tokens for the user",
            "5. Create ServiceNow P1 incident with full context",
            "6. Notify SOC channel in Microsoft Teams",
            "7. Append timeline entry to Maoprime case file",
          ].map((s) => (
            <div key={s} className="rounded border border-border bg-muted/20 px-3 py-2 font-mono text-xs text-foreground/90">{s}</div>
          ))}
        </div>
      </Card>
    </div>
  );
}
