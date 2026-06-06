import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, Badge, SectionTitle } from "@/components/page-shell";
import { Database, Cpu, Cloud, Zap, ShieldCheck, Eye } from "lucide-react";

export const Route = createFileRoute("/architecture")({ component: Architecture });

function Architecture() {
  return (
    <PageShell
      eyebrow="Solution Architecture"
      title="End-to-end data, ML and response pipeline"
      description="Six logical layers from raw telemetry collection through automated response, designed for Azure-native deployment."
    >
      <Card className="mb-6">
        <SectionTitle title="Reference Architecture" description="Logical data flow" />
        <div className="grid grid-cols-1 md:grid-cols-6 gap-2 text-center text-xs">
          {[
            { icon: Database, label: "Ingest", color: "primary", desc: "AAD · Defender · M365 · SaaS · HR" },
            { icon: Cloud, label: "Lake", color: "info", desc: "Sentinel Log Analytics workspace" },
            { icon: Eye, label: "UEBA", color: "primary", desc: "Per-user & cohort baselines" },
            { icon: Cpu, label: "ML Scoring", color: "warning", desc: "Azure ML · XGBoost ensemble" },
            { icon: ShieldCheck, label: "Detection", color: "danger", desc: "KQL + analytic rules" },
            { icon: Zap, label: "Response", color: "success", desc: "Logic Apps · SOAR playbooks" },
          ].map((b, i) => (
            <div key={b.label} className="relative">
              <div className="rounded-lg border border-border bg-muted/20 p-4">
                <b.icon className="h-6 w-6 mx-auto text-primary mb-2" />
                <div className="font-semibold text-sm">{b.label}</div>
                <div className="text-[10px] text-muted-foreground mt-1">{b.desc}</div>
              </div>
              {i < 5 && (
                <div className="hidden md:block absolute top-1/2 -right-1 text-primary">→</div>
              )}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <SectionTitle title="Data Sources" description="23 connectors" />
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              "Azure AD Sign-ins", "Azure AD Audit", "Microsoft Defender XDR",
              "Defender for Endpoint", "Defender for Cloud Apps", "Office 365 Activity",
              "SharePoint / OneDrive", "Exchange Online", "Teams Audit",
              "GitHub Enterprise", "Salesforce", "Workday HR",
              "AWS CloudTrail", "GCP Audit", "Okta", "ServiceNow", "Zscaler",
              "Print Logs", "USB Insertion", "VPN", "Badge Access", "DLP Events", "ATP Mail",
            ].map(s => (
              <div key={s} className="px-2 py-1.5 rounded-md border border-border bg-muted/10 truncate">
                {s}
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle title="Component Stack" />
          <div className="space-y-3 text-sm">
            {[
              { layer: "Ingestion", tech: "Sentinel data connectors, Event Hub, Logstash", badge: "info" as const },
              { layer: "Storage", tech: "Log Analytics workspace + ADX for hot/cold tiering", badge: "info" as const },
              { layer: "Modelling", tech: "Azure ML (XGBoost, Isolation Forest, LSTM)", badge: "warning" as const },
              { layer: "Detection", tech: "Sentinel analytic rules in KQL", badge: "danger" as const },
              { layer: "Enrichment", tech: "Watchlists, Threat Intel, HR context", badge: "default" as const },
              { layer: "Response", tech: "Logic Apps playbooks, Defender actions, ServiceNow", badge: "success" as const },
              { layer: "Visualisation", tech: "Sentinel Workbooks, Power BI, this platform", badge: "info" as const },
            ].map(l => (
              <div key={l.layer} className="flex items-center justify-between gap-3 p-2 rounded-md border border-border bg-muted/10">
                <div>
                  <div className="font-medium">{l.layer}</div>
                  <div className="text-xs text-muted-foreground">{l.tech}</div>
                </div>
                <Badge tone={l.badge}>Azure-native</Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <SectionTitle title="Deployment Topology" />
        <pre className="text-xs text-muted-foreground bg-muted/20 rounded-md p-4 overflow-x-auto">
{`┌───────────────────────────────────────────────────────────────────────┐
│                       Maoprime Insider Threat Platform                │
├──────────────┬────────────────┬─────────────────┬─────────────────────┤
│  Identity    │   Endpoint     │     Cloud       │       SaaS / HR     │
│  Azure AD    │  Defender XDR  │  CloudTrail     │   Workday · Okta    │
└──────┬───────┴────────┬───────┴────────┬────────┴──────────┬──────────┘
       │                │                │                   │
       └────────────────┴────────────────┴───────────────────┘
                                │
                ┌───────────────▼────────────────┐
                │   Microsoft Sentinel Workspace │
                │   (Log Analytics + KQL)        │
                └───────────────┬────────────────┘
                                │
            ┌───────────────────┼───────────────────┐
            ▼                   ▼                   ▼
      ┌──────────┐       ┌──────────┐       ┌──────────────┐
      │  UEBA    │       │ Azure ML │       │ Analytic     │
      │ Baselines│──────▶│ Risk     │──────▶│ Rules (KQL)  │
      └──────────┘       │ Scoring  │       └──────┬───────┘
                         └──────────┘              │
                                                    ▼
                                          ┌──────────────────┐
                                          │  SOAR (Logic     │
                                          │   Apps Playbook) │
                                          └──────────────────┘`}
        </pre>
      </Card>
    </PageShell>
  );
}
