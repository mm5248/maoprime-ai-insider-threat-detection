import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Code, Shield, Rocket, FileText, GraduationCap, ExternalLink } from "lucide-react";

export const Route = createFileRoute("/docs")({
  head: () => ({ meta: [{ title: "Documentation · Maoprime" }] }),
  component: Docs,
});

const sections = [
  {
    i: Rocket, t: "Getting Started", d: "Onboarding & first-deployment guides",
    items: ["Quickstart · 30-minute deploy", "Workspace prerequisites", "Identity & RBAC setup", "First risk-score in production"],
  },
  {
    i: Code, t: "API Reference", d: "REST & KQL surface area",
    items: ["Risk Score API", "Webhook events", "MaoprimeUserRisk_CL schema", "SOAR playbook hooks"],
  },
  {
    i: Shield, t: "Security & Compliance", d: "Trust documentation",
    items: ["Architecture whitepaper", "SOC 2 Type II report", "GDPR data-processing addendum", "Penetration test summary"],
  },
  {
    i: GraduationCap, t: "Analyst Playbooks", d: "Triage runbooks per scenario",
    items: ["Data exfiltration triage", "Compromised account response", "Departing employee workflow", "Privilege escalation review"],
  },
  {
    i: FileText, t: "Rule Library", d: "All 214 detection rules documented",
    items: ["Rule catalog", "MITRE ATT&CK mapping", "Tuning guide", "Custom rule authoring"],
  },
  {
    i: BookOpen, t: "Concepts", d: "How Maoprime thinks",
    items: ["Behavioural baselining", "Composite risk scoring", "Peer-group modelling", "Explainability & SHAP"],
  },
];

function Docs() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Knowledge Base"
        title="Documentation"
        description="Everything your SOC, engineering, and compliance teams need to operate Maoprime in production."
        actions={
          <Button className="bg-gradient-cyber text-primary-foreground shadow-glow">
            <ExternalLink className="mr-2 h-4 w-4" /> Open Docs Portal
          </Button>
        }
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sections.map((s) => (
          <Card key={s.t} className="border-border bg-card p-6 shadow-card-soft transition-colors hover:border-primary/40">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <s.i className="h-5 w-5" />
              </div>
              <div>
                <div className="text-base font-semibold text-foreground">{s.t}</div>
                <div className="text-xs text-muted-foreground">{s.d}</div>
              </div>
            </div>
            <div className="mt-4 space-y-1.5">
              {s.items.map((it) => (
                <a key={it} href="#" className="flex items-center justify-between rounded border border-border/60 bg-muted/20 px-3 py-2 text-sm text-foreground/90 transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary">
                  {it}
                  <ExternalLink className="h-3 w-3 opacity-50" />
                </a>
              ))}
            </div>
          </Card>
        ))}
      </div>

      <Card className="border-border bg-gradient-surface p-8 shadow-card-soft">
        <div className="grid items-center gap-6 md:grid-cols-3">
          <div className="md:col-span-2">
            <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary">Whitepaper</Badge>
            <h3 className="mt-3 text-xl font-semibold text-foreground">
              The Maoprime AI Approach to Insider Threat Detection
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              A 32-page technical deep dive on our scoring engine, UEBA design, Sentinel integration model,
              and validation methodology.
            </p>
          </div>
          <div className="flex justify-start md:justify-end">
            <Button className="bg-gradient-cyber text-primary-foreground shadow-glow">
              Download PDF
            </Button>
          </div>
        </div>
      </Card>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <h3 className="text-base font-semibold text-foreground">Support Channels</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            { t: "Enterprise Support · 24×7", d: "support@maoprime.io" },
            { t: "Customer Slack Connect", d: "Invite available in tenant settings" },
            { t: "Status & Incident Page", d: "status.maoprime.io" },
          ].map((c) => (
            <div key={c.t} className="rounded-md border border-border bg-muted/20 p-4">
              <div className="text-sm font-medium text-foreground">{c.t}</div>
              <div className="mt-1 text-xs text-muted-foreground">{c.d}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
