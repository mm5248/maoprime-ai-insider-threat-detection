import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Plus } from "lucide-react";

export const Route = createFileRoute("/rules")({
  head: () => ({ meta: [{ title: "Detection Rules · Maoprime" }] }),
  component: Rules,
});

const rules = [
  { id: "MAO-DLP-447", name: "Mass file exfiltration to external storage", tactic: "Exfiltration", sev: "critical", fp: "1.2%", status: "enabled" },
  { id: "MAO-UEBA-022", name: "Anomalous login geography", tactic: "Initial Access", sev: "high", fp: "3.4%", status: "enabled" },
  { id: "MAO-AAD-119", name: "Privileged role escalation outside change window", tactic: "Privilege Escalation", sev: "high", fp: "0.8%", status: "enabled" },
  { id: "MAO-EDR-008", name: "Removable media attached on managed endpoint", tactic: "Collection", sev: "medium", fp: "5.1%", status: "enabled" },
  { id: "MAO-M365-310", name: "Mailbox forwarding rule to external domain", tactic: "Exfiltration", sev: "high", fp: "2.0%", status: "enabled" },
  { id: "MAO-DEP-091", name: "Departing employee data hoarding pattern", tactic: "Collection", sev: "high", fp: "1.7%", status: "tuning" },
  { id: "MAO-REPO-014", name: "Git repository mass clone burst", tactic: "Collection", sev: "high", fp: "2.9%", status: "enabled" },
  { id: "MAO-IAM-203", name: "Service principal abuse · non-human escalation", tactic: "Persistence", sev: "critical", fp: "0.4%", status: "enabled" },
];

const sevColor: Record<string, string> = {
  critical: "border-risk-critical/30 bg-risk-critical/10 text-risk-critical",
  high: "border-risk-high/30 bg-risk-high/10 text-risk-high",
  medium: "border-risk-medium/30 bg-risk-medium/10 text-risk-medium",
};

const kql = `// MAO-DLP-447 · Mass file exfiltration to external storage
let window = 10m;
let threshold = 500;
OfficeActivity
| where TimeGenerated > ago(window)
| where Operation in ("FileDownloaded","FileSyncDownloadedFull")
| summarize Count = count(), Files = make_set(SourceFileName, 100)
    by UserId, ClientIP, bin(TimeGenerated, window)
| where Count > threshold
| join kind=inner (MaoprimeUserRisk_CL
    | where RiskScore_d > 70) on $left.UserId == $right.UserPrincipalName_s
| project TimeGenerated, UserId, ClientIP, Count, RiskScore_d, Files
| extend Severity = "Critical", Tactic = "Exfiltration"`;

function Rules() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Detection"
        title="Detection Rules"
        description="A curated library of 200+ analytics rules — KQL-based, MITRE-mapped, and continuously tuned with machine-learning feedback."
        actions={
          <>
            <Button variant="outline" className="border-border"><Search className="mr-2 h-4 w-4" />Hunt</Button>
            <Button className="bg-gradient-cyber text-primary-foreground shadow-glow"><Plus className="mr-2 h-4 w-4" />New Rule</Button>
          </>
        }
      />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { l: "Total Rules", v: "214" },
          { l: "Enabled", v: "201" },
          { l: "Avg. False Positive Rate", v: "2.3%" },
          { l: "MITRE Coverage", v: "78%" },
        ].map((s) => (
          <Card key={s.l} className="border-border bg-card p-5 shadow-card-soft">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            <div className="mt-2 text-3xl font-semibold text-foreground">{s.v}</div>
          </Card>
        ))}
      </div>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <div className="mb-4 flex items-center gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Filter rules…" className="border-border bg-muted/30 pl-9" />
          </div>
          <Badge variant="outline" className="border-border">All tactics</Badge>
          <Badge variant="outline" className="border-border">All severities</Badge>
        </div>

        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Rule ID</th>
                <th className="px-4 py-3 text-left">Name</th>
                <th className="px-4 py-3 text-left">Tactic</th>
                <th className="px-4 py-3 text-left">Severity</th>
                <th className="px-4 py-3 text-left">FP Rate</th>
                <th className="px-4 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {rules.map((r) => (
                <tr key={r.id} className="border-t border-border transition-colors hover:bg-muted/20">
                  <td className="px-4 py-3 font-mono text-xs text-primary">{r.id}</td>
                  <td className="px-4 py-3 text-foreground">{r.name}</td>
                  <td className="px-4 py-3 text-muted-foreground">{r.tactic}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className={`text-[10px] uppercase ${sevColor[r.sev]}`}>{r.sev}</Badge>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{r.fp}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs ${r.status === "enabled" ? "text-risk-low" : "text-risk-medium"}`}>● {r.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-foreground">Sample KQL · MAO-DLP-447</h3>
            <p className="text-xs text-muted-foreground">Executed every 5 minutes in the Sentinel workspace</p>
          </div>
          <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary">KQL</Badge>
        </div>
        <pre className="overflow-x-auto rounded-md border border-border bg-[oklch(0.13_0.02_250)] p-4 font-mono text-xs leading-relaxed text-foreground/90">
{kql}
        </pre>
      </Card>
    </div>
  );
}
