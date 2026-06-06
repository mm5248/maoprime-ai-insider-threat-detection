# Maoprime AI — Logic App Playbook Design

## Playbook Name
**PB-Maoprime-InsiderThreat-Response**

## Purpose
Automate the initial response to an insider threat incident triggered by the Maoprime AI Risk Engine within Microsoft Sentinel. The playbook enriches the incident, notifies stakeholders, escalates through watchlists, and initiates containment actions with human-in-the-loop approval.

---

## Trigger

**Connector:** Azure Sentinel  
**Event:** When a Sentinel Incident is created  
**Filter:** Incidents with the tag `MaoprimeAI` or originating from the `MaoprimeHighRiskUsers` / `MaoprimeLeavers` analytics rules.

---

## Actions

| Step | Action | Purpose |
|------|--------|---------|
| 1 | Parse Incident JSON | Extract `UserPrincipalName`, `RiskScore`, `RiskLevel`, `TopRiskReason`, and `IncidentURL`. |
| 2 | Send Teams Notification | Post adaptive card to `#security-operations` channel with user details, risk level, and quick-action buttons. |
| 3 | Send Email Alert | Notify SOC lead and HR partner with incident summary and deep-link. |
| 4 | Add Incident Comment | Append structured comment to Sentinel incident with playbook run ID and actions taken. |
| 5 | Add User to Watchlist | Upsert user into `MaoprimeHighRiskUsers` Sentinel watchlist for correlation across rules. |
| 6 | Create Investigation Ticket | Open a work item in Azure DevOps / ServiceNow with risk data, timeline, and evidence checklist. |
| 7 | **Optional** — Require Password Reset | Force password reset via Microsoft Graph API when RiskLevel = Critical. |
| 8 | **Optional** — Require MFA Re-registration | Revoke MFA sessions and require re-registration when RiskLevel = Critical. |
| 9 | **Optional** — Account Disablement | Suspend user account with **manual approval** via Logic Apps approval connector. |

---

## Decision Logic

```text
IF RiskLevel == "Critical" AND ConfidenceScore >= 0.85:
    -> Auto-trigger password reset
    -> Auto-trigger MFA re-registration
    -> Request manager approval for account disablement
ELIF RiskLevel == "High":
    -> Notify SOC lead
    -> Create investigation ticket (priority = High)
    -> Request SOC manager approval for account disablement
ELSE:
    -> Standard notification and watchlist update
```

---

## Manual Approval Gate (Account Disablement)

**Approver:** SOC Manager or HR Business Partner  
**Timeout:** 60 minutes  
**Escalation:** If no response, auto-escalate to CISO alias and create a P1 ticket.

| Approval Outcome | Action |
|------------------|--------|
| Approve | Disable user account via Microsoft Graph; add comment to incident. |
| Reject | Log rejection; add incident comment; continue monitoring. |
| Timeout | Escalate to CISO; do NOT disable account. |

---

## Error Handling

- **Teams/Email failure:** Retry 3× with exponential backoff; fallback to email-only alert.
- **Graph API failure:** Log error to incident comment; create ticket for manual remediation.
- **Approval connector failure:** Escalate via email to SOC manager; do not auto-disable.

---

## Audit & Compliance

- Every action is logged as an incident comment with UTC timestamp.
- Approval decisions are preserved in Logic Apps run history.
- Account disablement events are written to `AuditLogs` and `InsiderThreatRisk_CL`.

---

## Playbook Parameters

| Parameter | Default | Description |
|-----------|---------|-------------|
| `teamsChannelId` | — | Target Teams channel for notifications |
| `socEmail` | soc@maoprime.com | Primary SOC distribution list |
| `hrEmail` | hr-security@maoprime.com | HR partner for insider threat events |
| `watchlistAlias` | MaoprimeHighRiskUsers | Sentinel watchlist for high-risk users |
| `approvalGroup` | soc-managers@maoprime.com | Manual approvers for account disablement |
| `autoDisableConfidence` | 0.85 | Minimum confidence score for auto-triggering MFA / password reset |

---

## MITRE ATT&CK Mapping

| Technique | ID | Playbook Response |
|-----------|----|-------------------|
| Valid Accounts | T1078 | Watchlist + disablement gate |
| Account Manipulation | T1098 | MFA re-registration |
| Data Staging | T1074 | Investigation ticket with evidence checklist |
| Exfiltration Over Web Service | T1567 | Rapid notification + auto-containment |
