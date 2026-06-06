import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cloud, Database, Brain, Workflow, Shield, Users, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/architecture")({
  head: () => ({ meta: [{ title: "Solution Architecture · Maoprime" }] }),
  component: Architecture,
});

const layers = [
  {
    name: "Data Sources",
    icon: Database,
    color: "var(--chart-2)",
    items: ["Microsoft 365 Audit", "Entra ID Sign-ins", "Defender for Endpoint", "Defender for Cloud Apps", "AWS / GCP Logs", "HRIS · Identity"],
  },
  {
    name: "Ingestion · Sentinel",
    icon: Cloud,
    color: "var(--cyber-blue)",
    items: ["Data Connectors", "Log Analytics Workspace", "Normalisation (ASIM)", "Watchlists & Threat Intel"],
  },
  {
    name: "AI & Analytics",
    icon: Brain,
    color: "var(--primary)",
    items: ["UEBA Baselines", "Risk Scoring Engine", "Peer-Group ML Models", "Sequence-Aware Detection"],
  },
  {
    name: "Response · SOAR",
    icon: Workflow,
    color: "var(--risk-medium)",
    items: ["Logic Apps Playbooks", "Auto-Containment", "Analyst Workbench", "HR / Legal Escalation"],
  },
];

function Architecture() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Architecture"
        title="Solution Architecture"
        description="A layered, Sentinel-native architecture that ingests, normalises, scores, and responds to insider signals in near real time."
      />

      <Card className="border-border bg-gradient-surface p-8 shadow-card-soft">
        <div className="grid gap-4 lg:grid-cols-4">
          {layers.map((layer, i) => (
            <div key={layer.name} className="relative">
              <Card className="h-full border-border bg-card p-5">
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md" style={{ background: `${layer.color}20`, color: layer.color }}>
                    <layer.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Layer {i + 1}</div>
                    <div className="text-sm font-semibold text-foreground">{layer.name}</div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {layer.items.map((it) => (
                    <div key={it} className="rounded border border-border/60 bg-muted/30 px-2 py-1.5 text-xs text-foreground/90">
                      {it}
                    </div>
                  ))}
                </div>
              </Card>
              {i < layers.length - 1 && (
                <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-primary lg:block" />
              )}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="border-border bg-card p-6 shadow-card-soft">
          <Shield className="h-5 w-5 text-primary" />
          <h3 className="mt-3 text-base font-semibold text-foreground">Zero-Trust Foundation</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Every component runs under least-privilege managed identities, with all data
            encrypted in transit and at rest using customer-managed keys.
          </p>
        </Card>
        <Card className="border-border bg-card p-6 shadow-card-soft">
          <Users className="h-5 w-5 text-primary" />
          <h3 className="mt-3 text-base font-semibold text-foreground">Identity-Centric</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Telemetry is fused around the Entra ID user object, enabling cross-source
            correlation and peer-group benchmarking.
          </p>
        </Card>
        <Card className="border-border bg-card p-6 shadow-card-soft">
          <Cloud className="h-5 w-5 text-primary" />
          <h3 className="mt-3 text-base font-semibold text-foreground">Cloud-Native Scale</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Built on Azure Sentinel + Log Analytics, scaling elastically from
            10GB/day to 50TB/day with no infrastructure to manage.
          </p>
        </Card>
      </div>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <h3 className="text-base font-semibold text-foreground">Technology Stack</h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Microsoft Sentinel", "Azure Log Analytics", "Azure ML", "KQL", "Logic Apps", "Defender XDR", "Entra ID", "Python · scikit-learn", "PyTorch", "Power BI", "Azure Functions", "Event Hubs"].map((t) => (
            <Badge key={t} variant="outline" className="border-border bg-muted/30 text-foreground">
              {t}
            </Badge>
          ))}
        </div>
      </Card>
    </div>
  );
}
