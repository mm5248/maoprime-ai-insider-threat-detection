# Maoprime AI Insider Threat Detection Platform

> Enterprise-grade, AI-powered insider threat detection combining unsupervised machine learning, behavioural analytics, and Microsoft Sentinel SIEM/SOAR integration.

---

## Project Overview

The **Maoprime AI Insider Threat Detection Platform** is a production-ready security solution designed to identify, score, and respond to insider-risk indicators across enterprise workforces. It leverages an **Isolation Forest** anomaly detection model trained on synthetic HR and user-activity telemetry, surfaces risk-ranked identities through a real-time React dashboard, and natively integrates with **Microsoft Sentinel** for SOC orchestration, custom KQL detections, and automated SOAR playbooks.

This repository contains the complete end-to-end stack: data synthesis, model training, risk scoring, SIEM ingestion, detection engineering, automation logic, and an interactive security operations dashboard.

---

## Problem Statement

Traditional security controls focus heavily on perimeter and external threats, leaving organisations vulnerable to **insider risk** — malicious, compromised, or negligent users with legitimate access to sensitive data and systems. Key challenges include:

- **Blind spots**: Legacy DLP and access logs lack behavioural context, making it difficult to distinguish normal work patterns from early-stage data exfiltration or privilege abuse.
- **Alert fatigue**: SIEMs generate high volumes of uncorrelated alerts, overwhelming SOC analysts and increasing mean-time-to-respond (MTTR).
- **Slow response**: Manual triage and remediation workflows delay containment, widening the window of exposure.
- **Compliance pressure**: Regulations such as GDPR, DORA, and NIS2 mandate proactive monitoring and rapid incident response for privileged access and sensitive data handling.

---

## Solution

Maoprime addresses these challenges through a **three-layer architecture**:

1. **Synthetic Data & ML Risk Engine** — Generates realistic HR and activity datasets, trains an Isolation Forest model to detect behavioural anomalies, and produces per-user risk scores with explainable drivers.
2. **Microsoft Sentinel Integration** — Ingests risk records into a custom Log Analytics table (`InsiderThreatRisk_CL`), correlates them with Entra ID, M365, and Azure Activity telemetry, and triggers KQL analytics rules with MITRE ATT&CK mapping.
3. **SOAR Automation & Dashboard** — Executes tiered response playbooks (Teams alerts, watchlist updates, session revocation) and provides an executive security dashboard for real-time risk visibility.

The result is a **closed-loop detection and response pipeline** that reduces analyst workload, accelerates containment, and delivers board-level risk metrics.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                           DATA & ML LAYER                                    │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐  │
│  │ generate_    │ → │ train_model. │ → │ score_users. │ → │ risk_engine. │  │
│  │ data.py      │   │ py           │   │ py           │   │ py           │  │
│  └──────────────┘   └──────────────┘   └──────────────┘   └──────────────┘  │
└─────────────────────────────────┬───────────────────────────────────────────┘
                                  │ JSON batch (DCR)
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         INGESTION LAYER                                      │
│  • Log Ingestion API (Data Collection Rules)                                 │
│  • Azure Function (timer-triggered)                                          │
│  • Logic App (HTTP trigger, low-code)                                        │
│  • REST API (legacy Data Collector, HMAC-signed)                             │
└─────────────────────────────────┬───────────────────────────────────────────┘
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                      MICROSOFT SENTINEL LAYER                                │
│  ┌────────────────────────┐   ┌────────────────────────┐                  │
│  │ Log Analytics Workspace │   │   Custom Table          │                  │
│  │  (law-maoprime-sec)     │   │  InsiderThreatRisk_CL   │                  │
│  └────────────────────────┘   └────────────────────────┘   │                  │
│  ┌────────────────────────┐   ┌────────────────────────┐                  │
│  │ KQL Analytics Rules    │   │ UEBA / BehaviourAnalytics│                  │
│  │  • High-Risk Users     │   │  Enrichment              │                  │
│  │  • Bulk File Download  │   └────────────────────────┘                  │
│  │  • Privileged After-Hours│                                                 │
│  │  • New Country Login     │                                                 │
│  │  • Leaver Sensitive Access│                                               │
│  └────────────────────────┘   ┌────────────────────────┐                    │
│                               │ Logic App Playbooks      │                    │
│                               │  • Teams / Email alerts  │                    │
│                               │  • Watchlist updates     │                    │
│                               │  • Password reset        │                    │
│                               │  • MFA re-registration   │                    │
│                               │  • Account disablement   │                    │
│                               │    (approval gate)       │                    │
│                               └────────────────────────┘                    │
└─────────────────────────────────────────────────────────────────────────────┘
                                  │
                                  ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        DASHBOARD LAYER (React / TanStack)                   │
│  • Executive Security Dashboard                                             │
│  • Risk population metrics (Low → Critical)                                 │
│  • Top risky users table with SHAP-style reasons                            │
│  • Risk trend sparklines and department breakdowns                          │
│  • Incident tracking (open / closed) and SOAR action counters               │
│  • Model confidence visualisation                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## Key Features

| Feature | Description |
| --- | --- |
| **AI Risk Scoring** | Unsupervised Isolation Forest model with per-identity anomaly scores, calibrated risk levels, and confidence intervals. |
| **Explainable Drivers** | SHAP-style top-risk reasons (e.g., *bulk download after hours*, *unusual geo-location*) surfaced in dashboards and Sentinel records. |
| **Real-Time Dashboard** | React 19 / TanStack Start executive dashboard with live widgets, trend analytics, and incident tracking. |
| **Microsoft Sentinel Native** | Custom `InsiderThreatRisk_CL` table, DCR-based ingestion, and first-party connector correlation. |
| **KQL Detection Library** | Five production analytics rules with MITRE ATT&CK mapping, tuned for insider-threat TTPs. |
| **SOAR Automation** | Logic App playbooks with human-in-the-loop approval for high-impact actions such as account disablement. |
| **Synthetic Data Pipeline** | Self-contained data generation for development, demo, and model retraining without production PII exposure. |
| **Modular Python SDK** | Clean separation between data generation, training, scoring, and risk-engine logic for CI/CD integration. |

---

## Machine Learning Model

The detection engine is built on an **Isolation Forest** ensemble, selected for its strong performance on high-dimensional, unlabelled behavioural data and its computational efficiency at enterprise scale.

### Training Pipeline (`train_model.py`)

- **Input**: Synthetic HR attributes (department, tenure, role) and user activity features (login frequency, file access count, after-hours ratio, data volume, geo-diversity).
- **Preprocessing**: StandardScaler normalisation, feature engineering for temporal and volumetric ratios.
- **Model**: `sklearn.ensemble.IsolationForest` with `contamination=0.05` and `n_estimators=200`.
- **Output**: Serialised `joblib` artefact (`models/isolation_forest_v1.joblib`) plus scaler metadata.

### Scoring Pipeline (`score_users.py`)

- Loads the trained model and scaler.
- Transforms daily user feature vectors.
- Computes anomaly scores and inverts them to a 0–100 **RiskScore**.
- Produces `insider_risk_output.csv` with `UserPrincipalName`, `RiskScore`, `ConfidenceScore`, and `TopRiskReason`.

### Risk Engine (`risk_engine.py`)

Converts raw anomaly outputs into business-facing artefacts:

- **Risk Levels**: `Low` (0–25), `Medium` (26–50), `High` (51–75), `Critical` (76–100).
- **Recommended Actions**: Mapped by level — from *routine monitoring* to *immediate session revocation and SOC escalation*.
- **Batch JSON**: Formatted for direct ingestion into Sentinel via the Log Ingestion API.

---

## Microsoft Sentinel Integration

### Custom Log Table: `InsiderThreatRisk_CL`

| Column | Type | Description |
| --- | --- | --- |
| `TimeGenerated` | datetime | Ingestion timestamp |
| `UserPrincipalName_s` | string | Entra ID user identifier |
| `Department_s` | string | HR department |
| `RiskScore_d` | double | 0–100 anomaly score |
| `RiskLevel_s` | string | Low / Medium / High / Critical |
| `TopRiskReason_s` | string | Primary behavioural driver |
| `ModelVersion_s` | string | Semantic model version |
| `ConfidenceScore_d` | double | Model confidence 0.0–1.0 |
| `RecommendedAction_s` | string | SOC playbook recommendation |

### Ingestion Options

1. **Log Ingestion API (Recommended)** — Azure Monitor Data Collection Rules (DCR) with managed identity. Batch upload via Python `azure-monitor-ingestion` SDK.
2. **Azure Functions** — Timer-triggered function that runs `score_users.py` and posts results to the DCR endpoint on a schedule.
3. **Logic Apps** — Visual workflow for low-code shops: HTTP trigger → parse CSV → send to Log Ingestion API.
4. **REST API (Legacy)** — Direct POST to the Data Collector API with HMAC-SHA256 signature for environments without DCR support.

### Data Connectors

- **Microsoft Entra ID** — Sign-in logs, audit logs, risky user detections.
- **Microsoft 365** — Exchange, SharePoint, and Teams activity.
- **Azure Activity** — Subscription-level control-plane operations.
- **UEBA** — Baselines normal behaviour and enriches Sentinel incidents with `BehaviorAnalytics` entities.

Full deployment guidance, RBAC requirements, and validation steps are available in [`docs/sentinel-integration.md`](maoprime-ai-insider-threat-detection/docs/sentinel-integration.md).

---

## KQL Detection Rules

Five production analytics rules map insider-threat TTPs to KQL queries, each with MITRE ATT&CK technique mapping and recommended SOC response:

| Rule | MITRE ATT&CK | Purpose |
| --- | --- | --- |
| `high_risk_users.kql` | T1078 (Valid Accounts) | Alert on users scoring ≥ 75 with corroborating Sentinel entities. |
| `bulk_file_download.kql` | T1020 (Automated Exfiltration) | Detect > 500 files downloaded in a 15-minute window outside normal patterns. |
| `privileged_access_after_hours.kql` | T1078.004 (Cloud Accounts) | Flag Global/ Privileged Role access between 22:00–05:00 with UEBA anomaly. |
| `new_country_login.kql` | T1535 (Support Account Compromise) | Trigger on first-seen country login with risk score > 50 and impossible travel. |
| `leaver_sensitive_access.kql` | T1087 (Account Discovery) | Alert when departing employees access finance / legal / IP repositories post-notice. |

All queries include inline comments explaining logic, join strategy, and tuning parameters. See the [`kql/`](kql/) directory.

---

## SOAR Automation

The **Logic App Playbook** (`playbooks/PB-Maoprime-InsiderThreat-Response.json`) implements a tiered incident-response workflow triggered by Sentinel incident creation.

### Automated Actions

| Risk Level | Confidence | Auto-Actions |
| --- | --- | --- |
| **Critical** | ≥ 0.85 | Password reset, MFA session revocation, Teams + email alert, watchlist addition, investigation ticket creation. |
| **High** | ≥ 0.70 | Teams + email alert, watchlist addition, investigation ticket creation. |
| **Medium / Low** | Any | Sentinel incident comment enrichment, daily digest email. |

### Human-in-the-Loop

- **Account Disablement** requires explicit SOC manager approval via a Logic App **approval gate** before `Revoke-MgUserSession` and `Update-MgUser` are executed.
- All playbook actions are logged as Sentinel incident comments for audit and compliance traceability.

Design rationale and operational runbook: [`docs/logic-app-playbook-design.md`](maoprime-ai-insider-threat-detection/docs/logic-app-playbook-design.md).

---

## Dashboard

The **Executive Security Dashboard** is a React 19 application built on TanStack Start, Tailwind CSS, and Recharts. It consumes synthetic telemetry from the risk engine and provides:

- **Population Metrics** — Total monitored identities, active high-risk users, open incidents, mean-time-to-detect.
- **Risk Distribution** — Live counters for Low, Medium, High, and Critical risk tiers.
- **Top Risky Users Table** — Sortable list with risk score, department, primary threat indicator, and recommended SOC action.
- **Trend Analytics** — 14-day risk-score sparkline and daily incident-volume line chart.
- **Categorical Breakdowns** — Risk by department (progress bars) and most common threat indicators (frequency list).
- **Incident Tracking** — Open vs. closed incident counts and SOAR auto-action counters.
- **Model Confidence** — Donut visualisation of confidence-score distribution across the monitored population.

Route: `/executive` (linked from the main navigation under *Operations*).

---

## Testing

### Unit & Integration Tests

- **Model Validation**: Stratified hold-out validation on synthetic data; precision-recall curves for anomaly threshold tuning.
- **Data Pipeline**: Schema validation and drift detection between `generate_data.py` output and `score_users.py` input expectations.
- **Ingestion End-to-End**: Mock DCR endpoint tests verifying JSON schema compliance and batch-size limits (≤ 1 MB per request).

### Sentinel Validation

- **KQL Rule Tuning**: Execute queries against 30 days of sample data; adjust thresholds to achieve < 1 % false-positive rate for High/Critical alerts.
- **Playbook Simulation**: Trigger test incidents in Sentinel and validate Logic App execution paths, approval-gate routing, and Graph API permissions.
- **Dashboard Smoke Tests**: Verify widget rendering with live and stubbed API responses.

### Security Testing

- Secrets scanning (`detect-secrets`, `git-secrets`) on all commits.
- SAST via GitHub CodeQL for Python and TypeScript.
- Dependency vulnerability scanning (`pip-audit`, `npm audit`).

---

## Security Considerations

- **Data Privacy**: The synthetic data pipeline ensures no production PII is used for model development or demo deployments. In production, all user attributes are pseudonymised before model training.
- **Least Privilege**: Ingestion service principals are scoped to `Monitoring Metrics Publisher` on the DCR only. No workspace-wide `Contributor` access is granted.
- **Encryption**: Data at rest in Log Analytics uses Microsoft-managed keys (AES-256). Data in transit uses TLS 1.3.
- **Audit Logging**: All Sentinel analytics rule executions, playbook runs, and manual approval decisions are written to the workspace audit log with 2-year retention.
- **Model Integrity**: Training artefacts are checksum-verified (`SHA-256`) before scoring deployment to prevent supply-chain tampering.
- **RBAC Segregation**: SOC analysts hold `Log Analytics Reader`; detection engineers hold `Sentinel Contributor`; playbook service principals hold `User Administrator` (scoped) only for identity remediation actions.

---

## Future Enhancements

| Initiative | Description | Target |
| --- | --- | --- |
| **Real-Time Streaming** | Replace batch scoring with Kafka / Event Hub streaming for sub-minute detection latency. | Q3 |
| **Deep Learning Model** | Evaluate autoencoder and transformer-based sequence models for temporal behavioural patterns. | Q4 |
| **Peer Group Baselines** | Department-level and role-level Isolation Forest baselines to reduce false positives in heterogeneous populations. | Q3 |
| **Graph Analytics** | Integrate Microsoft 365 communication graph (who shares with whom) to detect collusion rings. | Q4 |
| **Multi-Tenant SaaS** | Containerise the scoring pipeline and dashboard for MSSP deployment across customer tenants. | Q1 (next year) |
| **DLP Correlation** | Correlate risk scores with Microsoft Purview DLP alert severity for unified data-protection response. | Q2 |

---

## Screenshots

> *Screenshots are generated from the executive dashboard at runtime. Navigate to the deployed preview or local dev server to capture the latest UI state.*

Key views:
- **Homepage** (`/`) — SOC command centre with live alerts, risk trends, and top risky users.
- **Executive Dashboard** (`/executive`) — Board-level risk metrics, population breakdowns, and incident tracking.
- **Analytics** (`/analytics`) — Detailed behavioural charts and model performance telemetry.

Preview URL: `https://id-preview--46b473c6-6231-4252-af89-fb6968aeaa7a.lovable.app`

---

## Author

**Maoprime Limited** — Registered in England & Wales  
Cybersecurity, IT Infrastructure & Digital Solutions  
Website: <https://www.maoprime.com>  
General enquiries: <info@maoprime.com>  
Security Operations: <soc@maoprime.com>

Built and maintained by the Maoprime Detection Engineering & SecOps Architecture team. For questions, contributions, or production deployment support, contact the team via the channels above.

---

## License

© 2026 Maoprime Limited. All rights reserved.  
This project is proprietary and confidential. Unauthorised distribution or use is strictly prohibited.
