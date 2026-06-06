import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cloud, Database, Plug, Activity, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/sentinel")({
  head: () => ({ meta: [{ title: "Microsoft Sentinel Integration · Maoprime" }] }),
  component: Sentinel,
});

const connectors = [
  { n: "Microsoft 365", t: "Audit, Exchange, SharePoint, Teams", s: "healthy", e: "412M/day" },
  { n: "Entra ID (Azure AD)", t: "Sign-ins, audits, identity protection", s: "healthy", e: "84M/day" },
  { n: "Defender for Endpoint", t: "Device telemetry & alerts", s: "healthy", e: "188M/day" },
  { n: "Defender for Cloud Apps", t: "CASB · shadow IT", s: "healthy", e: "31M/day" },
  { n: "AWS CloudTrail", t: "Multi-account API audit", s: "degraded", e: "67M/day" },
  { n: "GitHub Enterprise", t: "Audit, code scanning, secrets", s: "healthy", e: "4.2M/day" },
  { n: "Okta", t: "Identity events", s: "healthy", e: "12M/day" },
  { n: "ServiceNow", t: "ITSM tickets & change records", s: "healthy", e: "180K/day" },
];

function Sentinel() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Integration"
        title="Microsoft Sentinel Integration"
        description="Maoprime is a Sentinel-native solution. We deploy as a managed solution into your Log Analytics workspace, with no agents to install and no data to move."
      />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { l: "Workspace", v: "maoprime-prod-eu", i: Cloud },
          { l: "Daily Ingestion", v: "892 GB", i: Database },
          { l: "Active Connectors", v: "12 / 14", i: Plug },
          { l: "Pipeline Latency", v: "14s p95", i: Activity },
        ].map((s) => (
          <Card key={s.l} className="border-border bg-card p-5 shadow-card-soft">
            <s.i className="h-5 w-5 text-primary" />
            <div className="mt-3 text-2xl font-semibold text-foreground">{s.v}</div>
            <div className="text-xs text-muted-foreground">{s.l}</div>
          </Card>
        ))}
      </div>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <h3 className="text-base font-semibold text-foreground">Data Connectors</h3>
        <p className="text-xs text-muted-foreground">Native Sentinel connectors plus Maoprime-managed sources</p>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {connectors.map((c) => (
            <div key={c.n} className="flex items-center justify-between rounded-lg border border-border bg-muted/20 p-4">
              <div>
                <div className="text-sm font-medium text-foreground">{c.n}</div>
                <div className="text-xs text-muted-foreground">{c.t}</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-xs text-foreground">{c.e}</div>
                <Badge variant="outline" className={c.s === "healthy" ? "mt-1 border-risk-low/30 bg-risk-low/10 text-risk-low text-[10px]" : "mt-1 border-risk-medium/30 bg-risk-medium/10 text-risk-medium text-[10px]"}>
                  {c.s}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card p-6 shadow-card-soft">
          <h3 className="text-base font-semibold text-foreground">Sentinel Solution Package</h3>
          <p className="text-xs text-muted-foreground">Deployed via Content Hub · ARM template</p>
          <div className="mt-4 space-y-2.5">
            {[
              "214 analytic rules (scheduled + NRT)",
              "38 hunting queries",
              "12 workbooks (executive, analyst, identity)",
              "9 SOAR playbooks (Logic Apps)",
              "MAO_UserRisk_CL custom table",
              "ASIM parsers for all sources",
            ].map((f) => (
              <div key={f} className="flex items-center gap-2 text-sm text-foreground">
                <CheckCircle2 className="h-4 w-4 text-risk-low" /> {f}
              </div>
            ))}
          </div>
        </Card>

        <Card className="border-border bg-card p-6 shadow-card-soft">
          <h3 className="text-base font-semibold text-foreground">KQL · Custom Risk Table</h3>
          <pre className="mt-3 overflow-x-auto rounded-md border border-border bg-[oklch(0.13_0.02_250)] p-4 font-mono text-xs leading-relaxed text-foreground/90">
{`MaoprimeUserRisk_CL
| where TimeGenerated > ago(1h)
| summarize arg_max(TimeGenerated, *) by UserPrincipalName_s
| where RiskScore_d >= 70
| project User=UserPrincipalName_s,
          Score=RiskScore_d,
          TopFactor=TopContributingFactor_s,
          Department=Department_s
| order by Score desc`}
          </pre>
        </Card>
      </div>
    </div>
  );
}
