import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, Badge, SectionTitle } from "@/components/page-shell";
import { Cloud, Plug, Workflow } from "lucide-react";

export const Route = createFileRoute("/sentinel")({ component: Sentinel });

function Sentinel() {
  return (
    <PageShell
      eyebrow="Microsoft Sentinel"
      title="Sentinel Integration"
      description="Sentinel is the central SIEM/SOAR substrate — every signal, model output and response action flows through the Log Analytics workspace."
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { l: "Workspace", v: "mp-sentinel-prod" }, { l: "Region", v: "West Europe" },
          { l: "Data ingest / day", v: "612 GB" }, { l: "Retention", v: "730 days" },
        ].map(s => (
          <Card key={s.l}>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            <div className="text-lg font-bold mt-1">{s.v}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <SectionTitle title="Connected Data Sources" action={<Badge tone="success"><Plug className="h-3 w-3 mr-1" />23 connectors</Badge>} />
          <div className="space-y-2">
            {[
              { n: "Microsoft Entra ID", v: "Sign-in + Audit", s: "healthy" },
              { n: "Defender XDR", v: "Alerts + raw events", s: "healthy" },
              { n: "Defender for Endpoint", v: "DeviceProcessEvents", s: "healthy" },
              { n: "Defender for Cloud Apps", v: "MCAS Shadow IT", s: "healthy" },
              { n: "Office 365", v: "Exchange · SharePoint · Teams", s: "healthy" },
              { n: "Azure Activity", v: "Subscription audit", s: "healthy" },
              { n: "AWS CloudTrail", v: "Multi-account", s: "healthy" },
              { n: "Workday HR", v: "REST connector", s: "degraded" },
            ].map(c => (
              <div key={c.n} className="flex items-center justify-between p-2 rounded-md border border-border bg-muted/10">
                <div>
                  <div className="text-sm font-medium">{c.n}</div>
                  <div className="text-xs text-muted-foreground">{c.v}</div>
                </div>
                <Badge tone={c.s === "healthy" ? "success" : "warning"}>{c.s}</Badge>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <SectionTitle title="Sentinel Components Used" />
          <ul className="space-y-3 text-sm">
            {[
              { t: "Log Analytics workspace", d: "Central storage for all telemetry tables." },
              { t: "Analytic Rules", d: "38 scheduled and NRT rules in KQL." },
              { t: "Watchlists", d: "Resignation flags, VIPs, sanctioned apps." },
              { t: "UEBA", d: "Sentinel native UEBA + Maoprime ML overlay." },
              { t: "Incidents", d: "Auto-correlation and assignment to SOC queue." },
              { t: "Workbooks", d: "Insider Threat workbook embedded below." },
              { t: "Logic Apps Playbooks", d: "Triggered on incident creation for SOAR." },
              { t: "Threat Intelligence", d: "MISP + MSFT TI indicators enrichment." },
            ].map(c => (
              <li key={c.t} className="border-l-2 border-primary/60 pl-3">
                <div className="font-medium flex items-center gap-2"><Cloud className="h-3 w-3 text-primary" />{c.t}</div>
                <div className="text-xs text-muted-foreground">{c.d}</div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mt-6">
        <SectionTitle title="Sentinel Workbook Embed" description="Insider Threat — Maoprime AI" action={<Badge tone="info"><Workflow className="h-3 w-3 mr-1" />interactive</Badge>} />
        <div className="rounded-md border border-border bg-muted/10 p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { l: "Incidents (24h)", v: "124", c: "text-primary" },
            { l: "Mean risk", v: "38.2", c: "text-[color:var(--warning)]" },
            { l: "Critical", v: "9", c: "text-destructive" },
            { l: "Auto-closed (SOAR)", v: "84", c: "text-[color:var(--success)]" },
            { l: "Escalated to Tier-2", v: "27", c: "text-primary" },
            { l: "Avg analyst dwell", v: "3m 42s", c: "text-[color:var(--success)]" },
          ].map(t => (
            <div key={t.l} className="rounded-md bg-background/40 p-4">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{t.l}</div>
              <div className={`text-3xl font-bold mt-1 ${t.c}`}>{t.v}</div>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
