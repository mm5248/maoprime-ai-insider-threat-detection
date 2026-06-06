import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, Badge, SectionTitle } from "@/components/page-shell";
import { BookOpen, Download, ExternalLink, FileText } from "lucide-react";

export const Route = createFileRoute("/docs")({ component: Docs });

function Docs() {
  return (
    <PageShell
      eyebrow="Documentation"
      title="Engineering & operations documentation"
      description="Everything required to deploy, operate, audit and extend the Maoprime Insider Threat platform."
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {[
          { i: BookOpen, t: "Admin Guide", d: "Installation, workspace setup, connector onboarding, role assignment.", v: "v2.4" },
          { i: FileText, t: "Analyst Playbook", d: "Triage workflow, evidence collection, escalation matrix.", v: "v1.8" },
          { i: BookOpen, t: "ML Model Card", d: "Training data, features, fairness review, performance, drift policy.", v: "v4.2" },
        ].map(d => (
          <Card key={d.t} className="hover:border-primary/60 transition">
            <d.i className="h-6 w-6 text-primary mb-3" />
            <div className="font-semibold">{d.t}</div>
            <p className="text-xs text-muted-foreground mt-1">{d.d}</p>
            <div className="mt-4 flex justify-between items-center">
              <Badge tone="info">{d.v}</Badge>
              <button className="text-xs text-primary inline-flex items-center gap-1 hover:underline">
                <Download className="h-3 w-3" /> PDF
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mb-6">
        <SectionTitle title="Documentation Library" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          {[
            "Architecture Decision Records (ADR-001 … ADR-027)",
            "Sentinel Connector Configuration Guide",
            "KQL Rule Authoring Standards",
            "Logic Apps SOAR Cookbook",
            "Azure ML Pipeline Reference",
            "Threat Model & STRIDE Analysis",
            "Data Protection Impact Assessment (DPIA)",
            "GDPR & Employee Privacy Notice",
            "ISO 27001 Control Mapping",
            "NIST 800-53 Control Mapping",
            "Disaster Recovery & RPO/RTO Plan",
            "Operational Runbooks (12 documents)",
            "MITRE ATT&CK Coverage Matrix",
            "Change Management Policy",
            "Incident Response Plan",
            "Service Level Objectives (SLOs)",
          ].map(d => (
            <div key={d} className="flex items-center justify-between p-2 rounded-md border border-border bg-muted/10 hover:bg-muted/30">
              <span className="text-xs">{d}</span>
              <ExternalLink className="h-3 w-3 text-muted-foreground" />
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <SectionTitle title="Compliance & Governance" />
          <div className="flex flex-wrap gap-2">
            {["ISO 27001", "SOC 2 Type II", "NIST 800-53", "GDPR Art. 32", "MITRE ATT&CK", "Cyber Essentials Plus", "DPIA"].map(c => (
              <Badge key={c} tone="info">{c}</Badge>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Maoprime maintains independent annual audits across all controls listed above. Evidence
            packs are available via the Risk & Compliance portal.
          </p>
        </Card>

        <Card>
          <SectionTitle title="Support & Contact" />
          <ul className="space-y-2 text-sm">
            <li><span className="text-muted-foreground">SOC Hotline:</span> +44 20 7946 0000 (24/7)</li>
            <li><span className="text-muted-foreground">Email:</span> soc@maoprime.io</li>
            <li><span className="text-muted-foreground">Status:</span> status.maoprime.io</li>
            <li><span className="text-muted-foreground">Docs:</span> docs.maoprime.io/insider-threat</li>
            <li><span className="text-muted-foreground">Slack:</span> #maoprime-insider-threat</li>
          </ul>
        </Card>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-8">
        © 2026 Maoprime · Insider Threat Detection Platform · Built for the modern SOC.
      </p>
    </PageShell>
  );
}
