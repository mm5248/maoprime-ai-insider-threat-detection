import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, Badge, SectionTitle } from "@/components/page-shell";
import { ShieldCheck, FileCode2 } from "lucide-react";

export const Route = createFileRoute("/rules")({ component: Rules });

const rules = [
  { id: "ITDR-001", name: "Mass file download anomaly", severity: "high", source: "M365 + UEBA", triggers: 142, status: "enabled" },
  { id: "ITDR-002", name: "Impossible travel between sign-ins", severity: "high", source: "Azure AD", triggers: 89, status: "enabled" },
  { id: "ITDR-003", name: "Privilege escalation outside change window", severity: "critical", source: "Azure AD Audit", triggers: 7, status: "enabled" },
  { id: "ITDR-004", name: "Resignation flag + sensitive label access", severity: "critical", source: "Workday + MIP", triggers: 3, status: "enabled" },
  { id: "ITDR-005", name: "TOR / anonymiser sign-in", severity: "high", source: "Sign-in logs", triggers: 24, status: "enabled" },
  { id: "ITDR-006", name: "Burst email to personal domains", severity: "medium", source: "Exchange", triggers: 61, status: "enabled" },
  { id: "ITDR-007", name: "USB exfiltration > 100MB", severity: "high", source: "Defender Endpoint", triggers: 12, status: "enabled" },
  { id: "ITDR-008", name: "GitHub mass clone outside repo cohort", severity: "high", source: "GitHub audit", triggers: 19, status: "tuning" },
  { id: "ITDR-009", name: "Cloud app discovery — shadow IT", severity: "low", source: "Defender for Cloud Apps", triggers: 304, status: "enabled" },
  { id: "ITDR-010", name: "After-hours admin action burst", severity: "medium", source: "Azure Activity", triggers: 38, status: "enabled" },
];

function Rules() {
  return (
    <PageShell
      eyebrow="Detection Rules"
      title="Analytic rules catalogue"
      description="38 production KQL rules mapped to MITRE ATT&CK and the Insider Threat Kill Chain."
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { l: "Total rules", v: "38" }, { l: "Enabled", v: "34" },
          { l: "MITRE techniques", v: "47" }, { l: "Triggers (24h)", v: "612" },
        ].map(s => (
          <Card key={s.l}>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            <div className="text-2xl font-bold mt-1">{s.v}</div>
          </Card>
        ))}
      </div>

      <Card>
        <SectionTitle title="Rule Catalogue" action={<Badge tone="info"><ShieldCheck className="h-3 w-3 mr-1" />KQL · Sentinel</Badge>} />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-wider text-muted-foreground">
              <tr className="border-b border-border">
                <th className="text-left py-2">ID</th>
                <th className="text-left py-2">Name</th>
                <th className="text-left py-2">Severity</th>
                <th className="text-left py-2">Source</th>
                <th className="text-left py-2">24h Triggers</th>
                <th className="text-left py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {rules.map(r => (
                <tr key={r.id} className="border-b border-border/50 hover:bg-muted/30">
                  <td className="py-3 font-mono text-xs">{r.id}</td>
                  <td className="py-3">{r.name}</td>
                  <td className="py-3"><Badge tone={r.severity === "critical" ? "danger" : r.severity === "high" ? "warning" : "info"}>{r.severity}</Badge></td>
                  <td className="py-3 text-xs text-muted-foreground">{r.source}</td>
                  <td className="py-3 font-mono">{r.triggers}</td>
                  <td className="py-3"><Badge tone={r.status === "enabled" ? "success" : "warning"}>{r.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="mt-6">
        <SectionTitle title="Sample KQL — Mass file download anomaly" action={<Badge tone="info"><FileCode2 className="h-3 w-3 mr-1" />ITDR-001</Badge>} />
        <pre className="text-xs bg-muted/30 rounded-md p-4 overflow-x-auto border border-border">
{`// Detect users downloading files at >5σ vs their 30d baseline
let lookback = 30d;
let window = 1h;
let baseline = OfficeActivity
  | where TimeGenerated > ago(lookback)
  | where Operation in ("FileDownloaded", "FileSyncDownloadedFull")
  | summarize hourly = count() by UserId, bin(TimeGenerated, 1h)
  | summarize avg = avg(hourly), stdev = stdev(hourly) by UserId;
OfficeActivity
| where TimeGenerated > ago(window)
| where Operation in ("FileDownloaded", "FileSyncDownloadedFull")
| summarize current = count() by UserId
| join kind=inner baseline on UserId
| extend zscore = (current - avg) / coalesce(stdev, 1.0)
| where zscore > 5.0 and current > 50
| project UserId, current, avg, stdev, zscore
| order by zscore desc`}
        </pre>
      </Card>
    </PageShell>
  );
}
