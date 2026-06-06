import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, FlaskConical, ShieldCheck, Gauge } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/testing")({
  head: () => ({ meta: [{ title: "Testing & Validation · Maoprime" }] }),
  component: Testing,
});

const scenarios = [
  { id: "TS-01", t: "Departing employee data hoarding", outcome: "detected", time: "2m 14s", confidence: 96 },
  { id: "TS-02", t: "Compromised credentials · impossible travel", outcome: "detected", time: "0m 38s", confidence: 99 },
  { id: "TS-03", t: "Privilege escalation · service principal", outcome: "detected", time: "1m 02s", confidence: 92 },
  { id: "TS-04", t: "Mass SharePoint export off-hours", outcome: "detected", time: "0m 51s", confidence: 98 },
  { id: "TS-05", t: "USB exfiltration to removable media", outcome: "detected", time: "1m 47s", confidence: 89 },
  { id: "TS-06", t: "Mailbox forwarding to personal address", outcome: "detected", time: "2m 31s", confidence: 94 },
  { id: "TS-07", t: "Git repo mass clone before resignation", outcome: "detected", time: "1m 19s", confidence: 91 },
  { id: "TS-08", t: "Low-volume stealth exfil over 21 days", outcome: "missed", time: "—", confidence: 0 },
];

function Testing() {
  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Validation"
        title="Testing & Validation"
        description="Continuous purple-team validation using attack simulation, atomic red-team tests, and historical incident replays."
      />

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { i: FlaskConical, l: "Test Scenarios", v: "146" },
          { i: CheckCircle2, l: "Pass Rate", v: "94.5%" },
          { i: Gauge, l: "Avg. Detection Time", v: "1m 28s" },
          { i: ShieldCheck, l: "Coverage · MITRE", v: "78%" },
        ].map((s) => (
          <Card key={s.l} className="border-border bg-card p-5 shadow-card-soft">
            <s.i className="h-5 w-5 text-primary" />
            <div className="mt-3 text-2xl font-semibold text-foreground">{s.v}</div>
            <div className="text-xs text-muted-foreground">{s.l}</div>
          </Card>
        ))}
      </div>

      <Card className="border-border bg-card p-6 shadow-card-soft">
        <h3 className="text-base font-semibold text-foreground">Purple-Team Scenario Results</h3>
        <p className="text-xs text-muted-foreground">Latest validation cycle · executed Aug 28</p>
        <div className="mt-5 overflow-hidden rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/30 text-xs uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">ID</th>
                <th className="px-4 py-3 text-left">Scenario</th>
                <th className="px-4 py-3 text-left">Outcome</th>
                <th className="px-4 py-3 text-left">Detect Time</th>
                <th className="px-4 py-3 text-left">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {scenarios.map((s) => (
                <tr key={s.id} className="border-t border-border hover:bg-muted/20">
                  <td className="px-4 py-3 font-mono text-xs text-primary">{s.id}</td>
                  <td className="px-4 py-3 text-foreground">{s.t}</td>
                  <td className="px-4 py-3">
                    {s.outcome === "detected" ? (
                      <Badge variant="outline" className="border-risk-low/30 bg-risk-low/10 text-risk-low text-[10px] uppercase">
                        <CheckCircle2 className="mr-1 h-3 w-3" /> detected
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="border-risk-critical/30 bg-risk-critical/10 text-risk-critical text-[10px] uppercase">
                        <XCircle className="mr-1 h-3 w-3" /> missed
                      </Badge>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{s.time}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Progress value={s.confidence} className="h-1.5 w-24" />
                      <span className="font-mono text-xs text-muted-foreground">{s.confidence}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-border bg-card p-6 shadow-card-soft">
          <h3 className="text-base font-semibold text-foreground">Validation Methodology</h3>
          <div className="mt-4 space-y-3">
            {[
              { t: "Atomic Red Team", d: "Single-technique tests aligned to MITRE ATT&CK." },
              { t: "Attack Simulation", d: "End-to-end kill-chain replays in isolated tenant." },
              { t: "Historical Replay", d: "Past insider incidents re-ingested to validate coverage." },
              { t: "ML Backtesting", d: "Risk scoring evaluated against labelled corpus monthly." },
            ].map((m) => (
              <div key={m.t} className="rounded-md border border-border bg-muted/20 p-3">
                <div className="text-sm font-medium text-foreground">{m.t}</div>
                <p className="mt-0.5 text-xs text-muted-foreground">{m.d}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="border-border bg-card p-6 shadow-card-soft">
          <h3 className="text-base font-semibold text-foreground">Model Performance · Confusion</h3>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { l: "True Positives", v: "1,284", c: "text-risk-low" },
              { l: "False Positives", v: "73", c: "text-risk-medium" },
              { l: "True Negatives", v: "48,917", c: "text-risk-low" },
              { l: "False Negatives", v: "12", c: "text-risk-critical" },
            ].map((m) => (
              <div key={m.l} className="rounded-md border border-border bg-muted/20 p-4">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{m.l}</div>
                <div className={`mt-2 text-2xl font-semibold ${m.c}`}>{m.v}</div>
              </div>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            {[
              { l: "Precision", v: "94.6%" },
              { l: "Recall", v: "99.1%" },
              { l: "F1", v: "96.8%" },
            ].map((m) => (
              <div key={m.l} className="rounded-md border border-primary/30 bg-primary/5 p-3">
                <div className="text-xs uppercase tracking-wider text-muted-foreground">{m.l}</div>
                <div className="mt-1 text-xl font-semibold text-primary">{m.v}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
