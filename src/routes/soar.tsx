import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Card, Badge, SectionTitle } from "@/components/page-shell";
import { Zap, PlayCircle, GitBranch, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/soar")({ component: Soar });

const playbooks = [
  { name: "PB-Contain-User", trigger: "Risk ≥ 80", actions: "Disable AAD · Revoke tokens · Quarantine device", runs: 42 },
  { name: "PB-Soft-Verify", trigger: "Risk 60–79", actions: "MFA challenge · Manager notify", runs: 187 },
  { name: "PB-Exfil-Block", trigger: "ITDR-001 critical", actions: "Block download · Apply MIP label · Ticket", runs: 12 },
  { name: "PB-Compromise-Reset", trigger: "TOR sign-in + risk > 70", actions: "Force pwd reset · Sign-out all sessions", runs: 24 },
  { name: "PB-HR-Resignation", trigger: "Resignation + sensitive access", actions: "Notify Legal · Hold mailbox · Read-only", runs: 5 },
  { name: "PB-False-Positive-Close", trigger: "Analyst tag", actions: "Close incident · Feed back to ML training", runs: 312 },
];

function Soar() {
  return (
    <PageShell
      eyebrow="SOAR Automation"
      title="Automated response & orchestration"
      description="Logic Apps playbooks reduce Tier-1 manual effort by 76% and contain critical insider events in under 60 seconds."
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { l: "Playbooks", v: "18" }, { l: "Auto-closed / day", v: "84" },
          { l: "Avg contain time", v: "47s" }, { l: "Analyst hours saved", v: "312/wk" },
        ].map(s => (
          <Card key={s.l}>
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{s.l}</div>
            <div className="text-2xl font-bold mt-1">{s.v}</div>
          </Card>
        ))}
      </div>

      <Card className="mb-6">
        <SectionTitle title="Playbook Catalogue" />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-wider text-muted-foreground">
              <tr className="border-b border-border">
                <th className="text-left py-2">Playbook</th>
                <th className="text-left py-2">Trigger</th>
                <th className="text-left py-2">Actions</th>
                <th className="text-left py-2">7d Runs</th>
              </tr>
            </thead>
            <tbody>
              {playbooks.map(p => (
                <tr key={p.name} className="border-b border-border/50 hover:bg-muted/30">
                  <td className="py-3 font-mono text-xs">{p.name}</td>
                  <td className="py-3"><Badge tone="info">{p.trigger}</Badge></td>
                  <td className="py-3 text-xs text-muted-foreground">{p.actions}</td>
                  <td className="py-3 font-mono">{p.runs}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Card>
        <SectionTitle title="Response Flow — Critical Risk Event" action={<Badge tone="danger"><Zap className="h-3 w-3 mr-1" />auto</Badge>} />
        <div className="space-y-3">
          {[
            { t: "Sentinel incident created", d: "Risk score ≥ 80, evidence bundle attached", icon: PlayCircle },
            { t: "Logic App playbook PB-Contain-User triggered", d: "REST call · auth via managed identity", icon: GitBranch },
            { t: "AAD account disabled & sessions revoked", d: "Graph API · 4.2s", icon: CheckCircle2 },
            { t: "Endpoint isolated via Defender", d: "Microsoft Defender ATP action · 11.8s", icon: CheckCircle2 },
            { t: "ServiceNow ticket opened (P1)", d: "Assigned to Tier-2 Insider Threat queue", icon: CheckCircle2 },
            { t: "Manager + Legal notified via Teams", d: "Adaptive card with evidence summary", icon: CheckCircle2 },
            { t: "Audit log written to immutable storage", d: "Azure Storage with legal hold", icon: CheckCircle2 },
          ].map((s, i) => (
            <div key={i} className="flex gap-3 items-start">
              <div className="flex flex-col items-center">
                <div className="h-8 w-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center">
                  <s.icon className="h-4 w-4 text-primary" />
                </div>
                {i < 6 && <div className="w-px flex-1 bg-border my-1" style={{ minHeight: "20px" }} />}
              </div>
              <div className="pb-4">
                <div className="text-sm font-medium">{s.t}</div>
                <div className="text-xs text-muted-foreground">{s.d}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </PageShell>
  );
}
