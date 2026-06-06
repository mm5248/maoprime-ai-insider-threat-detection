# Microsoft Sentinel Integration

**Project:** Maoprime AI Insider Threat Detection Platform
**Document Owner:** Detection Engineering / SecOps
**Version:** 1.0
**Status:** Reference Architecture

---

## 1. Overview

This document defines how the Maoprime AI Insider Threat Detection
Platform integrates with **Microsoft Sentinel** as the SIEM/SOAR layer.
The AI risk engine (Isolation Forest) produces a per-identity risk
record (`UserPrincipalName`, `RiskScore`, `RiskLevel`,
`TopRiskReason`, etc.) which is ingested into a **custom log table**
(`InsiderThreatRisk_CL`) inside a **Log Analytics Workspace** connected
to Microsoft Sentinel. Sentinel analytics rules then correlate those
risk scores with first-party identity, productivity, and cloud
telemetry to drive detections, UEBA enrichment, workbooks, and
automated SOAR playbooks.

```
                ┌────────────────────────────┐
                │  Maoprime AI Risk Engine   │
                │  (score_users.py)          │
                └─────────────┬──────────────┘
                              │ JSON batch
                              ▼
              ┌──────────────────────────────┐
              │  Ingestion Layer             │
              │  • Log Ingestion API (DCR)   │
              │  • Azure Function (timer)    │
              │  • Logic App (HTTP trigger)  │
              │  • REST API (Data Collector) │
              └─────────────┬────────────────┘
                            ▼
            ┌─────────────────────────────────┐
            │  Log Analytics Workspace        │
            │  Table: InsiderThreatRisk_CL    │
            └─────────────┬───────────────────┘
                          ▼
        ┌──────────────────────────────────────┐
        │  Microsoft Sentinel                  │
        │  • Analytics Rules (KQL)             │
        │  • UEBA Enrichment                   │
        │  • Workbooks / Hunting               │
        │  • Automation Rules → Logic Apps     │
        └──────────────────────────────────────┘
```

---

## 2. Component Architecture

### 2.1 Log Analytics Workspace (LAW)

The Log Analytics Workspace is the storage and query substrate for all
Sentinel telemetry.

| Setting              | Recommended Value                            |
| -------------------- | -------------------------------------------- |
| SKU                  | PerGB2018                                    |
| Retention (Interactive) | 90 days                                   |
| Retention (Archive)  | 2 years (compliance / investigation lookback) |
| Region               | Same region as Sentinel + primary tenant     |
| RBAC                 | `Log Analytics Reader` for SOC analysts; `Log Analytics Contributor` for engineers; service principal scoped to `Monitoring Metrics Publisher` on the DCR for ingestion |
| Diagnostic Settings  | Send workspace audit logs to itself          |

Deploy via Azure CLI:

```bash
az monitor log-analytics workspace create \
  --resource-group rg-maoprime-sec \
  --workspace-name law-maoprime-sentinel \
  --location uksouth \
  --sku PerGB2018 \
  --retention-time 90
```

### 2.2 Microsoft Sentinel

Sentinel is enabled **on top of** the Log Analytics Workspace.

```bash
az sentinel onboard --resource-group rg-maoprime-sec \
  --workspace-name law-maoprime-sentinel
```

Sentinel components used by Maoprime:

- **Analytics Rules** — Scheduled KQL rules (see `kql/` directory).
- **Watchlists** — `MaoprimeHighRiskUsers`, `MaoprimeLeavers`.
- **Workbooks** — `Maoprime Insider Risk Overview` dashboard.
- **Automation Rules** — Trigger Logic App playbooks on incident creation.
- **UEBA** — Identity enrichment for risk context.

### 2.3 Data Connectors

| Connector              | Tables Produced                                      | Purpose                                |
| ---------------------- | ---------------------------------------------------- | -------------------------------------- |
| **Microsoft Entra ID** | `SigninLogs`, `AuditLogs`, `AADNonInteractiveUserSignInLogs`, `IdentityLogonEvents` | Identity & access activity baseline |
| **Microsoft 365**      | `OfficeActivity` (Exchange, SharePoint, OneDrive, Teams) | File access, mail, collaboration signals |
| **Microsoft Defender for Cloud Apps** | `CloudAppEvents`                      | SaaS & shadow-IT activity              |
| **Azure Activity**     | `AzureActivity`                                      | Control-plane changes (RBAC, resource modification) |
| **Microsoft Defender XDR** | `DeviceLogonEvents`, `IdentityInfo`              | Endpoint and identity correlation      |
| **Custom — Maoprime AI** | `InsiderThreatRisk_CL`                             | AI-generated insider risk scores       |

Enable connectors via the Sentinel **Data Connectors** blade or
declaratively with ARM/Bicep. All Microsoft-first-party connectors are
agentless and require **Security Administrator** or **Global Reader +
Sentinel Contributor** to enable.

### 2.4 Microsoft Entra ID Logs

Configure Entra diagnostic settings to forward:

- `SignInLogs`
- `AuditLogs`
- `NonInteractiveUserSignInLogs`
- `ServicePrincipalSignInLogs`
- `ManagedIdentitySignInLogs`
- `RiskyUsers` / `UserRiskEvents`

```bash
az monitor diagnostic-settings create \
  --name ds-entra-to-law \
  --resource /providers/Microsoft.aadiam \
  --workspace law-maoprime-sentinel \
  --logs '[{"category":"SignInLogs","enabled":true},
           {"category":"AuditLogs","enabled":true},
           {"category":"NonInteractiveUserSignInLogs","enabled":true},
           {"category":"RiskyUsers","enabled":true},
           {"category":"UserRiskEvents","enabled":true}]'
```

### 2.5 Microsoft 365 Logs

Enabled via the **Microsoft 365** data connector. Workloads ingested
into `OfficeActivity`:

- Exchange (mailbox access, mail forward rules, external send)
- SharePoint (file access, sharing, downloads)
- OneDrive (mass download, anonymous link creation)
- Teams (channel activity, external federation)

Unified Audit Log MUST be enabled in Microsoft Purview:

```powershell
Set-AdminAuditLogConfig -UnifiedAuditLogIngestionEnabled $true
```

### 2.6 Azure Activity Logs

Captures control-plane operations (role assignments, key vault access,
resource deletion). Connect via the **Azure Activity** data connector
(uses diagnostic settings — no agent).

```bash
az monitor diagnostic-settings subscription create \
  --name ds-subscription-to-law \
  --location uksouth \
  --workspace law-maoprime-sentinel \
  --logs '[{"category":"Administrative","enabled":true},
           {"category":"Security","enabled":true},
           {"category":"Policy","enabled":true}]'
```

### 2.7 User & Entity Behavior Analytics (UEBA)

Enable Sentinel UEBA to enrich identities with peer-group baselines,
investigation priority scores, and the `IdentityInfo` /
`BehaviorAnalytics` tables.

Data sources required:

- Microsoft Entra ID (Audit + Sign-in)
- Azure Activity
- Microsoft Defender for Identity
- Security Events / WindowsEvent (optional)

UEBA enrichment is consumed by Maoprime rules via the
`BehaviorAnalytics` table:

```kql
BehaviorAnalytics
| where ActivityType in ("SignIn", "ResourceAccess")
| where InvestigationPriority > 7
| join kind=inner (InsiderThreatRisk_CL
    | where RiskLevel in ("High","Critical")) on $left.UserPrincipalName == $right.UserPrincipalName_s
```

---

## 3. Custom Log Table — `InsiderThreatRisk_CL`

This is the canonical sink for Maoprime AI risk scores.

### 3.1 Schema

| Column                | Type      | Description                                              |
| --------------------- | --------- | -------------------------------------------------------- |
| `TimeGenerated`       | datetime  | Ingestion timestamp (UTC) — auto-populated by LAW        |
| `UserPrincipalName_s` | string    | Identity (UPN / email) the score applies to              |
| `Department_s`        | string    | HR department (joined from `synthetic_hr_data.csv`)      |
| `RiskScore_d`         | real      | 0–100 normalized risk score                              |
| `RiskLevel_s`         | string    | `Low` / `Medium` / `High` / `Critical`                   |
| `TopRiskReason_s`     | string    | Primary driver, e.g. `BruteForce`, `HighRiskGeo`, `LeaverDataPull` |
| `ModelVersion_s`      | string    | Semantic version of the scoring model (e.g. `if-1.3.0`)  |
| `ConfidenceScore_d`   | real      | 0–1 model confidence                                     |
| `RecommendedAction_s` | string    | SOC guidance, e.g. `RevokeSessions`, `DisableAccount`    |

> LAW appends type suffixes (`_s`, `_d`, `_b`) automatically when the
> table is created via the legacy Data Collector API. When using the
> Log Ingestion API with a DCR-based custom table, you may define
> columns without suffixes.

### 3.2 DCR-Based Custom Table (preferred)

Create the table using the Tables API (DCR-based custom log):

```bash
az monitor log-analytics workspace table create \
  --resource-group rg-maoprime-sec \
  --workspace-name law-maoprime-sentinel \
  --name InsiderThreatRisk_CL \
  --columns TimeGenerated=datetime UserPrincipalName=string \
            Department=string RiskScore=real RiskLevel=string \
            TopRiskReason=string ModelVersion=string \
            ConfidenceScore=real RecommendedAction=string \
  --retention-time 90
```

### 3.3 Data Collection Rule (DCR)

```json
{
  "location": "uksouth",
  "properties": {
    "streamDeclarations": {
      "Custom-InsiderThreatRisk": {
        "columns": [
          {"name": "TimeGenerated", "type": "datetime"},
          {"name": "UserPrincipalName", "type": "string"},
          {"name": "Department", "type": "string"},
          {"name": "RiskScore", "type": "real"},
          {"name": "RiskLevel", "type": "string"},
          {"name": "TopRiskReason", "type": "string"},
          {"name": "ModelVersion", "type": "string"},
          {"name": "ConfidenceScore", "type": "real"},
          {"name": "RecommendedAction", "type": "string"}
        ]
      }
    },
    "destinations": {
      "logAnalytics": [{
        "workspaceResourceId": "/subscriptions/<sub>/resourceGroups/rg-maoprime-sec/providers/Microsoft.OperationalInsights/workspaces/law-maoprime-sentinel",
        "name": "law-maoprime"
      }]
    },
    "dataFlows": [{
      "streams": ["Custom-InsiderThreatRisk"],
      "destinations": ["law-maoprime"],
      "transformKql": "source",
      "outputStream": "Custom-InsiderThreatRisk_CL"
    }]
  }
}
```

---

## 4. Ingestion Options

Four supported paths to deliver `insider_risk_output.csv` records into
`InsiderThreatRisk_CL`. Choose based on volume, latency, and
operational ownership.

### 4.1 Log Ingestion API (Recommended)

Modern, DCR-driven, AAD-authenticated endpoint. Replaces the legacy
HTTP Data Collector API.

**Pros:** AAD auth, schema validation via DCR, KQL transform on
ingest, future-proof.
**Cons:** Requires DCR + Data Collection Endpoint (DCE) provisioning.

```python
import requests, json
from azure.identity import DefaultAzureCredential

dce  = "https://maoprime-dce-xxxx.uksouth-1.ingest.monitor.azure.com"
dcr_immutable_id = "dcr-abc123..."
stream = "Custom-InsiderThreatRisk"

token = DefaultAzureCredential().get_token(
    "https://monitor.azure.com/.default").token

with open("insider_risk_output.json") as f:
    payload = json.load(f)

resp = requests.post(
    f"{dce}/dataCollectionRules/{dcr_immutable_id}/streams/{stream}?api-version=2023-01-01",
    headers={"Authorization": f"Bearer {token}",
             "Content-Type": "application/json"},
    data=json.dumps(payload))
resp.raise_for_status()
```

Required RBAC: `Monitoring Metrics Publisher` on the DCR for the
service principal performing the ingest.

### 4.2 Azure Functions (Timer-Triggered)

Schedule the scoring pipeline to run on Azure Functions and POST results
to the Log Ingestion API.

**Pros:** Fully managed, autoscale, MSI-based auth, native Application
Insights telemetry.
**Cons:** Cold-start latency; bundle size limits for ML models — pin
sklearn version and use Premium plan for >1 GB models.

```python
# function_app.py — timer trigger (every 15 min)
import azure.functions as func
from score_users import run_scoring_pipeline
from ingest_lai import send_to_law

app = func.FunctionApp()

@app.schedule(schedule="0 */15 * * * *", arg_name="t",
              run_on_startup=False, use_monitor=True)
def maoprime_scorer(t: func.TimerRequest) -> None:
    risk_records = run_scoring_pipeline()
    send_to_law(risk_records)
```

Recommended for **production** deployments owned by SecEng.

### 4.3 Logic Apps (Low-Code)

Use a Logic App with HTTP trigger or Recurrence trigger to call the
Log Ingestion API. Use this when SecOps owns the integration and wants
visual orchestration.

**Pros:** No code, built-in connectors (Storage, Service Bus, Teams),
managed identity support.
**Cons:** Slower at high volume; per-action billing.

Flow shape:

1. **Trigger:** Recurrence (every 15 min) OR HTTP from a CI pipeline
2. **Action:** Get blob from Azure Storage (`insider_risk_output.json`)
3. **Action:** Parse JSON
4. **Action:** HTTP POST → Log Ingestion API (with MSI auth)
5. **Action:** Post summary to Teams SOC channel

### 4.4 REST API (Legacy HTTP Data Collector)

Direct POST to the Azure Monitor HTTP Data Collector API. Maintained
for backward compatibility — **not recommended for new builds**
(deprecated in favor of Log Ingestion API; HMAC-SHA256 auth only).

```python
import json, hmac, hashlib, base64, requests
from datetime import datetime, timezone

workspace_id = "<guid>"
shared_key   = "<base64-shared-key>"
log_type     = "InsiderThreatRisk"   # → InsiderThreatRisk_CL

body = json.dumps(records)
rfc1123_date = datetime.now(timezone.utc).strftime("%a, %d %b %Y %H:%M:%S GMT")
string_to_hash = f"POST\n{len(body)}\napplication/json\nx-ms-date:{rfc1123_date}\n/api/logs"
decoded_key = base64.b64decode(shared_key)
signature = base64.b64encode(
    hmac.new(decoded_key, string_to_hash.encode("utf-8"),
             hashlib.sha256).digest()).decode()

requests.post(
    f"https://{workspace_id}.ods.opinsights.azure.com/api/logs?api-version=2016-04-01",
    headers={
        "Content-Type": "application/json",
        "Authorization": f"SharedKey {workspace_id}:{signature}",
        "Log-Type": log_type,
        "x-ms-date": rfc1123_date
    },
    data=body).raise_for_status()
```

### 4.5 Decision Matrix

| Method                 | Auth          | Latency | Throughput | Best For                          |
| ---------------------- | ------------- | ------- | ---------- | --------------------------------- |
| Log Ingestion API      | AAD (MSI/SPN) | Low     | High       | Production, new builds            |
| Azure Functions        | AAD (MSI)     | Low     | High       | Scheduled scoring pipelines       |
| Logic Apps             | AAD (MSI)     | Medium  | Medium     | Low-code / SecOps-owned flows     |
| REST API (Data Collector) | HMAC shared key | Low | High    | Legacy compatibility only         |

---

## 5. Sentinel Consumption Patterns

### 5.1 Analytics Rule (Scheduled)

```kql
// rule: Maoprime - High / Critical Insider Risk Detected
InsiderThreatRisk_CL
| where TimeGenerated > ago(1h)
| where RiskLevel_s in ("High", "Critical")
| project TimeGenerated, UserPrincipalName_s, RiskScore_d,
          RiskLevel_s, TopRiskReason_s, RecommendedAction_s
| extend AccountCustomEntity = UserPrincipalName_s
```

Severity mapping:

- `Critical` → Sentinel `High`
- `High`     → Sentinel `Medium`
- `Medium`   → Sentinel `Low` (optional)

### 5.2 Watchlist Sync

A scheduled Logic App reads the latest Critical/High UPNs and updates
the `MaoprimeHighRiskUsers` watchlist used by the KQL rules in
`kql/high_risk_users.kql`.

### 5.3 Workbook

`Maoprime Insider Risk Overview` workbook visualizes:

- Risk distribution (Low/Med/High/Critical) over time
- Top 10 risky users (current + 7-day trend)
- Top risk reasons (TopRiskReason_s breakdown)
- Model confidence histogram
- Time-to-contain (incident lifecycle)

### 5.4 Automation (SOAR)

Sentinel **Automation Rule** triggers `PB-Contain-User` Logic App when:

- Incident severity ≥ High
- Alert provider = `Maoprime AI`
- Entity type = `Account`

Playbook actions:
1. Revoke Entra ID sessions (`Revoke-MgUserSession`)
2. Disable account (optional, gated by `RecommendedAction_s`)
3. Notify SOC Teams channel + create ServiceNow ticket
4. Append timeline comment to the Sentinel incident

---

## 6. Deployment Checklist

- [ ] Provision Resource Group `rg-maoprime-sec`
- [ ] Deploy Log Analytics Workspace `law-maoprime-sentinel`
- [ ] Enable Microsoft Sentinel on workspace
- [ ] Connect Microsoft Entra ID, Microsoft 365, Azure Activity, Defender XDR connectors
- [ ] Enable UEBA (Sentinel → Settings → Entity behavior)
- [ ] Create custom table `InsiderThreatRisk_CL` (DCR-based)
- [ ] Provision Data Collection Endpoint + Data Collection Rule
- [ ] Create ingestion service principal; grant `Monitoring Metrics Publisher` on DCR
- [ ] Deploy ingestion path (Function App **or** Logic App)
- [ ] Import KQL analytics rules from `kql/`
- [ ] Import watchlists from `sentinel/watchlists/`
- [ ] Deploy workbook from `sentinel/workbooks/`
- [ ] Deploy Logic App playbook from `logic-apps/high-risk-user-playbook.json`
- [ ] Configure automation rule binding playbook → Maoprime incidents
- [ ] Validate end-to-end: synthetic Critical record → incident → playbook fires

---

## 7. Security & Compliance

- All ingestion uses **AAD / Managed Identity** (no shared keys in new builds).
- Service principal is scoped to **DCR only** — no workspace-wide write.
- `InsiderThreatRisk_CL` is treated as **Confidential**; restrict reader RBAC to SOC + Insider Risk team.
- Model version (`ModelVersion_s`) is logged with every record for auditability and rollback.
- Retention aligned with regional employment law (default 90d hot, 2y archive).

---

**End of Document**
