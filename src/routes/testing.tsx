import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, Badge, SectionTitle } from "@/components/page-shell";
import { FlaskConical, CheckCircle2, XCircle, AlertCircle } from "lucide-react";

export const Route = createFileRoute("/testing")({ component: Testing });

const scenarios = [
  { id: "TC-01", name: "Mass file exfiltration (red team)", expected: "Risk ≥ 80, auto-isolate", result: "pass", time: "11s" },
  { id: "TC-02", name: "Impossible travel — Berlin/NYC in 14m", expected: "ITDR-002 fires, MFA challenge", result: "pass", time: "3s" },
  { id: "TC-03", name: "Privilege escalation outside change window", expected: "Critical incident, page Tier-2", result: "pass", time: "8s" },
  { id: "TC-04", name: "Resignation + 312 sensitive file access", expected: "PB-HR-Resignation triggers", result: "pass", time: "14s" },
  { id: "TC-05", name: "TOR sign-in with valid credentials", expected: "Force pwd reset, sign-out all", result: "pass", time: "6s" },
  { id: "TC-06", name: "USB 250MB exfil to unknown device", expected: "Block + ticket", result: "pass", time: "9s" },
  { id: "TC-07", name: "Benign bulk download by IT admin", expected: "Suppressed by allow-list", result: "pass", time: "—" },
  { id: "TC-08", name: "Slow drip exfiltration (15d)", expected: "LSTM detects sequence", result: "pass", time: "n/a batch" },
  { id: "TC-09", name: "Phished session — anomalous geo + UA", expected: "Risk ≥ 70, soft verify", result: "pass", time: "4s" },
  { id: "TC-10", name: "Service account compromise", expected: "Detected by peer cohort", result: "tuning", time: "—" },
];

function Testing() {
  return (
    <PageShell
      eyebrow="Testing & Validation"
      title="Red-team validation & model evaluation"
      description="Continuous validation through purple-team exercises, synthetic attacks and held-out historical incidents."
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { l: "Scenarios passed", v: "47 / 50", c: "text-[color:var(--success)]" },
          { l: "Precision", v: "0.986", c: "text-primary" },
          { l: "Recall", v: "0.972", c: "text-primary" },
          { l: "F1 Score", v: "0.979", c: "text-primary" },
        ].map(s => (
          <Card key={s.l}>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            <div className={`text-2xl font-bold mt-1 ${s.c}`}>{s.v}</div>
          </Card>
        ))}
      </div>

      <Card className="mb-6">
        <SectionTitle title="Purple-team Test Catalogue" action={<Badge tone="info"><FlaskConical className="h-3 w-3 mr-1" />v4.2.1</Badge>} />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-wider text-muted-foreground">
              <tr className="border-b border-border">
                <th className="text-left py-2">ID</th>
                <th className="text-left py-2">Scenario</th>
                <th className="text-left py-2">Expected Outcome</th>
                <th className="text-left py-2">Result</th>
                <th className="text-left py-2">Detect</th>
              </tr>
            </thead>
            <tbody>
              {scenarios.map(t => (
                <tr key={t.id} className="border-b border-border/50 hover:bg-muted/30">
                  <td className="py-3 font-mono text-xs">{t.id}</td>
                  <td className="py-3">{t.name}</td>
                  <td className="py-3 text-xs text-muted-foreground">{t.expected}</td>
                  <td className="py-3">
                    {t.result === "pass" ? (
                      <Badge tone="success"><CheckCircle2 className="h-3 w-3 mr-1" />pass</Badge>
                    ) : t.result === "tuning" ? (
                      <Badge tone="warning"><AlertCircle className="h-3 w-3 mr-1" />tuning</Badge>
                    ) : (
                      <Badge tone="danger"><XCircle className="h-3 w-3 mr-1" />fail</Badge>
                    )}
                  </td>
                  <td className="py-3 font-mono text-xs">{t.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <SectionTitle title="Confusion Matrix · holdout set" />
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div></div>
            <div className="text-xs text-muted-foreground">Pred · Threat</div>
            <div className="text-xs text-muted-foreground">Pred · Benign</div>
            <div className="text-xs text-muted-foreground self-center">Threat</div>
            <div className="bg-[color:var(--success)]/20 border border-[color:var(--success)]/30 rounded-md p-4 font-bold">972</div>
            <div className="bg-destructive/20 border border-destructive/30 rounded-md p-4 font-bold">28</div>
            <div className="text-xs text-muted-foreground self-center">Benign</div>
            <div className="bg-destructive/20 border border-destructive/30 rounded-md p-4 font-bold">14</div>
            <div className="bg-[color:var(--success)]/20 border border-[color:var(--success)]/30 rounded-md p-4 font-bold">8,986</div>
          </div>
          <div className="mt-3 text-xs text-muted-foreground">n = 10,000 · class balance synthetically rebalanced for clarity.</div>
        </Card>

        <Card>
          <SectionTitle title="Validation Methodology" />
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• 70 / 15 / 15 train / val / test split on 18 months historical telemetry.</li>
            <li>• 5-fold stratified cross validation per model.</li>
            <li>• Time-based holdout (last 90 days) to detect drift.</li>
            <li>• Monthly red-team exercises with documented kill-chain replays.</li>
            <li>• Continuous drift monitoring with alerting on KS-statistic &gt; 0.15.</li>
            <li>• Independent CISO review of false-positive case sample.</li>
          </ul>
        </Card>
      </div>
    </PageShell>
  );
}
