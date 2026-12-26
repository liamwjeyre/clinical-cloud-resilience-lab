# Architecture decision and assurance record

## Objectives and constraints

Preserve the fixed DICOM endpoint, modernise a vendor-dependent SQL estate without breaking clinical workflows, and rehost a legacy .NET/IIS portal initially. Minimise exposure and recovery impact, classify by sensitivity and place every copy in a permitted jurisdiction. Control the 6× referral burst, the 99.9% monthly availability target, the 74 TB archive and the €10,250 monthly cap. The three systems form a clinical dependency chain; downtime is a patient-safety concern, not merely a cost issue. The source mentions an €8,400 cancellation cost but its exact basis is not supplied and it is not used to invent savings.

## Baseline vs redesigned design

| Review area | Recorded shortcoming | Revised mechanism and target | Proof required |
|---|---|---|---|
| Security | Restricted data access not recertified; sensitive stores/replicas/backups not encrypted; external transfer boundaries absent; WAF absent; local, identity and monitoring attack surfaces | Named clinical/service roles and quarterly review; MFA and JIT admin; encryption at rest/in transit and customer-controlled keys; private endpoints; WAF; isolated management; allowlisted egress | Access exports, policy review, controlled denial tests, key and vault review, external reachability test |
| Reliability | 24h snapshots/data loss; 123.3h worst recovery; single portal instance; 200GB limit for 900GB data | 30 min incremental backup, 15 min replication lag, pre-seeded archive, 25 min portal / 30 min PACS planning RTO, independent Irish recovery, 1,200 GB DB capacity | End-to-end recovery exercise including dependencies and key access, transaction and archive reconciliation, growth review |
| Performance | Fixed hardware PACS degraded under 6× peak | Retain address but introduce vendor-approved receiver redundancy and queue; portal 2→12 per site, assumed 7× PACS capacity | Vendor-certified design; measured Monday-like full-path load, failover under peak, queue latency/backpressure |
| Cost | €9,277 in supplied review, prior tariff model unknown | Independent estimate €10,061.55 incl 10% contingency | Binding quote; verified recurring usage, full staffing, licensing, transaction and migration costs |
| Operational excellence | Business-hours response; MFA not enforced | 24/7 escalation and monitoring plus MFA, access review, defined playbooks | Duty roster, page test, training, evidence of closed alerts, SLO reporting |
| Sustainability | Already proportionate in the supplied review | Scale burst compute down after peaks; online warm archive replica, retention/lifecycle review and rightsizing | Measure utilisation, retention and energy impact; service continuity takes precedence |

The individual 24 rules in the application correspond to the reported categories (15 security, 6 reliability, 1 performance and 2 operations). They are a reconstructed checklist, not a reproduction of proprietary grading logic. The seven case constraints and six pillars are also independent. Every displayed pass requires empirical acceptance before production.

## Design decisions

**A1 — Hybrid instead of full cloud relocation.** Fixed local DICOM address forces retention of receiver. Redundant hardware/virtual address and durable queue are conditional on vendor acceptance. Preserve studies locally during connectivity interruption and reconcile verified archived copies. If the vendor does not support redundancy at that address, an explicit single point risk remains; the default reference is conditional rather than claiming guaranteed remediation.

**A2 — Two independent Irish domains.** Cloud-loss scenario uses warm pre-provisioned gateway, portal, SQL and archive copies in a separate Ireland-based failure domain, including management services/keys. Shared power, connectivity, DNS, operator, identity or provider control plane dependencies must be identified and tested. If independent Irish service and compatible replication are unavailable, do not claim region-loss continuity and do not move patient data outside Ireland.

**A3 — Separate data classes.** Patient database and imaging are restricted (identifiable health data); correspondence initially confidential, but content containing health data receives restricted handling. Place primary, replica, backup, keys and sensitive logs within Ireland. Enforce access by approved purpose, least privilege and quarterly review. Metadata, authorised remote support and processors require contractual and transfer assessment too.

**A4 — Controlled disaster recovery.** Asynchronous replication with bounded lag is a target, not guaranteed. Fence old writer and check consistency before promoting; make planned failback explicit. For routine within-domain faults, use local redundancy; for primary domain loss, route to B and validate dependencies. Vaults use immutable retention, encrypted backups and separate credentials; operationally test deletion denial and authorised application-consistent recovery. Encryption is not a substitute for limiting data egress.

**A5 — Compatibility before transformation.** Test the vendor-certified SQL versions/licensing and supported managed service characteristics; do not assume SQL Server 2019 is automatically compatible. Verify legacy Windows/IIS runtime compatibility, support and patchability, then build regression tests, reduce knowledge concentration and modernise later. No clinical cutover without clinical acceptance and rollback plan.

**A6 — Limit complexity.** Use narrowly scoped serverless/event pilots with synthetic data; defer containers, analytics and edge platforms until justified. Pilot AI on synthetic non-clinical workflows; no diagnosis, treatment, clinical model performance or patient data. Clinical AI would require a distinct regulatory, privacy and clinical safety review.

## Economics and scalability

The budget engine calculates each line transparently. Known scenario unit prices from supplied artefact: medium compute €140/mo, DB storage €0.12/GB/mo, hot objects €0.021/GB/mo. Original general-purpose database €440/mo is not assumed to be enough for the redesigned HA/replication design; €850/site/month is explicitly an allowance. Two 77,000 GB archive copies include a small capacity allowance, not a measured referral volume; one hot primary and an assumed online recovery tier (€0.018/GB) with testable read latency. An assumed €0.004/GB backup tier for two independent seeded copies plus €40 for journal/version storage is a planning allowance, not a guaranteed price or sizing. Confirm change rate, retention, backup billing and archive retrieval. 26 hours/month of active site peak burst is an illustrative workload assumption. Additional peak/failover duration, data growth, network charges and procurement rates may invalidate the estimate.

The model also allocates €380 for connectivity, €500 for supplemental PACS resilience, €950 for incremental co-managed on-call response, €240 identity and keys, €220 gateway/WAF, €200 egress policy, €280 observability and €120 recovery drills. These are not quotes, a standalone 24/7 team budget, or proven costs. Existing staff and existing premises costs, licensing not included in allocations, taxes, initial migration data transfer, parallel operation and major infrastructure refresh require independent business-case treatment. 10% of recurring subtotal is reserved for contingency. A governance gate rejects the plan if credible pricing exceeds the budget. The model's assumed 10.5 of 14 operational planning units is a sensitivity proxy and cannot be equated to specific staffing hours or the original proprietary capacity formula.

### Cost sensitivity

Baseline model €10,061.55; at 1.02× input prices it is €10,262.78 and over the cap. This is intentionally a tight design envelope, not a price promise. Resolve by validating actual workload and quotes, extending the budget or changing noncritical cost assumptions *without removing required protections*. No omission of costly mandatory safeguards to make a score look better.

## Operations and regulatory evidence

- GDPR Articles 5 and 9: classify, minimise, justify legal basis and determine conditions for health-data processing. Art. 32 calls for risk-appropriate safeguards, resilience/restoration and regular testing. Article 35 DPIA when processing is likely to pose high risk. Contractual residency is not synonymous with GDPR. The UK adequacy decision renewed in December 2025 is distinct from contract permission; monitor changes and avoid UK processing in this reference design.
- GDPR Art. 33 notification obligations are assessed for personal-data breaches (where applicable, notify without undue delay and where feasible within 72 hours of awareness unless unlikely to present a risk). NIS2 Art. 21 includes risk management, continuity, backup, access and appropriate MFA; Art. 23 provides staged reporting for significant incidents including a 24h early warning, generally a 72h incident notification and final report within one month. Applicability, implementing national law, competent authority and reporting details require DPO/legal verification. Immutable backups are a design choice here, not a blanket literal statutory mandate.
- Define duty commander, deputy, clinical liaison, DPO and security leads. Collect time-stamped incident logs, impact, decisions, recovery evidence and sign-off; preserve clinical continuity. Do not use the interface to make real incident reporting decisions.
- Test quarterly access recertification and emergency role controls; configuration/patch changes through authorised approvals. Track portal request success and service latency, replication lag, queue durability, backup health, mean recovery time and error budget. Plan monthly budget review and periodic restore/load exercises.

## Validation checklist before acceptance

1. Obtain vendor compatibility, local receiver HA and redundancy evidence, procurement quotes and independent in-country location verification.
2. Run isolated and authorised WAF, egress, access, encryption, key loss and restoration tests. Test backup deletion denial and recovery from immutable copies.
3. Pre-seed and verify archive manifest, checksums, incremental delta consistency and throughput. Validate actual referral and image storage, growth and retention.
4. Rehearse regional failover, writer fencing, clinically representative read/write checks, failback, and all dependencies; record RPO/RTO measured at service boundary. Run 6× peak plus failure under peak; validate 99.9% SLO from real observations.
5. Verify duty coverage, security notification process, clinical downtime communication, DPO approval and risk ownership.
6. Reconcile all costs and staffing, approve gates and document unresolved constraints. Do not decommission legacy estate before formal sign-off.

See README for official regulatory and design references. No live tests of a cloud estate or clinical system have been performed. The source code tests check model behavior only.
