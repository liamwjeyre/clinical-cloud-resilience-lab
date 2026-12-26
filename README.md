# Clinical Cloud Resilience Lab

**[Open the interactive case study](https://liamwjeyre.github.io/clinical-cloud-resilience-lab/)**

An independent, AI-assisted portfolio redesign by Liam Worthington-Eyre, based on a supplied fictional healthcare cloud architecture exercise. It demonstrates enterprise transformation planning, architectural trade-offs, security controls, recovery objectives, financial modelling, clinical dependency management and governance. It is not the original submitted assessment or an official reassessment.

## Personal project case study

[Read the full case study](https://liamwjeyre.github.io/clinical-cloud-resilience-lab/case-study.html) · [Open the interactive prototype](https://liamwjeyre.github.io/clinical-cloud-resilience-lab/)

**Transform a critical service without losing sight of its dependencies.**

- **Business problem:** The fictional healthcare exercise involves a large imaging archive, a fixed-address clinical receiver, legacy dependencies, a sixfold demand peak and a defined budget/location constraint. An architecture may meet basic stated requirements yet fall short when tested against resilience and operational assumptions.
- **Experience informing the design:** My enterprise support and operational leadership background informs my focus on service continuity, escalation, accountability and the impact that changes can have on users. My digital transformation studies and the supplied fictional cloud exercise provided the foundation for this independent redesign. It does not claim professional clinical cloud delivery, an official academic reassessment or a grade.
- **Solution decision:** I prioritised explicit failure domains, local dependency continuity, a warm recovery design, secure backups, clinical downtime procedures and transparent cost sensitivity rather than assuming a cloud migration guarantees resilience. The provider-neutral model exposes procurement and compatibility assumptions and tests how loss of a control or increased costs affects the outcome.
- **Enterprise implementation proposal:** Confirm clinical dependencies, authorised data-location constraints, contractual requirements, vendor compatibility and independently scoped recovery objectives. Validate two independent failure domains, compatible replication, equipment, backup/restore and real provider quotations; obtain appropriate clinical, technical and security reviews. Pre-seed data, rehearse rollback and downtime workflows, run representative load and fault exercises and migrate in stages only when acceptance gates are met.
- **Success measures:** Recovery objectives, Service availability, Operational assurance, Cost resilience.

**Prototype evidence (not production results):** Under the redesigned model's default assumptions, all 24 independent remediation rules, seven reconstructed constraints and six modelled pillars pass. The model estimates €10,061.55/month against a fictional €10,250 cap. These are reproducible model outputs—not an official grade, actual provider pricing, validated availability, compliance or deployment.

## Problem and design outcome

The exercise describes a fictional Irish clinical provider with a fixed-address PACS imaging receiver, a 74 TB diagnostic image archive, 900 GB patient database, and a legacy clinical portal. Referral peaks can be six times normal demand. The portal has a 99.9% monthly availability objective. Patient records must stay in Ireland under the case contract; other information is subject to separate constraints. Budget: €10,250 monthly.

The supplied review reported **7/7 requirements met**, **2/6 architectural pillars clear**, **24 findings by the reported pillar counts**, a **€9,277** estimate and a **123.3-hour** worst recovery. The supplied artefact lists security, reliability, performance and operational gaps. Its original rubric, grading formula and complete pricing engine are not available. The sealed assessment, decision log and private metadata are not redistributed.

The redesigned reference model satisfies **24/24 independent remediation rules, 7/7 reconstructed constraints and 6/6 modelled pillars** under its default assumptions. Its estimated recurring cost is **€10,061.55/month** including 10% contingency, or €188.45 under the fictional cap. These numbers are reproducible computations from our independent model, not corrections to the original sealed assessment, verified provider prices, an exam mark, actual achieved service levels, an implementation or compliance certification. The cost margin is intentionally visible; a 2% input-price increase exceeds the cap. A quote, not the model, establishes affordability.

## Design

| Domain | Proposed approach |
|---|---|
| Internet boundary | WAF and HTTPS gateway only; protect workload/management endpoints, egress restrictions and monitoring |
| Primary | Independent Irish location, zone/rack-separated portal pool (2 baseline/12 max), private SQL compatibility-tested against vendor requirements, separately controlled image and referral namespaces |
| Recovery | Separate Irish failure domain with preconfigured gateway, warm application pool, fenced single-writer SQL warm standby and pre-seeded online archive replica |
| Clinical premises | Fixed DICOM address retained using a vendor-approved resilient receiver and encrypted durable queue, redundant private circuits, local recovery and downtime procedures |
| Shared management | Named access and quarterly certification, MFA, JIT privilege, customer-controlled keys, independent backup identities, immutable encrypted in-country copies, 24/7 alerts |
| Operations | Test dependency recovery and peak load, measured SLI/Error budget, backup restoration, incident response, access and data-location evidence |

The design is **provider-neutral**. It requires two contractually verified independent Irish failure domains; it does not assert a particular public cloud offers two Irish regions or cross-provider compatible managed SQL. An approved independent colocation/private-cloud recovery service with compatible database licensing/replication is one conceptual option. A single Irish cloud region split across availability zones is not protection against loss of the entire region. Do not silently relocate patient data abroad. If the second site, compatible replication, equipment, support or viable cost cannot be procured, the regional-resilience design is not feasible and needs an approved redesign.

### Recovery objectives and service levels

- Case RPOs: PACS and patient administration ≤1 hour; portal ≤4 hours. The reported PACS RTO is ≤4 hours. For other critical systems, the redesigned case adopts ≤4 hours as a planning objective, not a quoted original requirement.
- Default illustrative lag: 15 minutes; incremental backups: 30 minutes. Portal region-loss recovery target: 25 minutes; PACS local recovery target: 30 minutes. These are assumptions for a model, not measurements. Restore from replica/backups, compare application state, reconcile transaction logs and DICOM manifests, and test fault isolation. A full-region failure is not the same as a simultaneous local and recovery-site loss.
- 99.9% over 30 days = 43.2 minutes downtime budget; 25 minutes uses approximately 58% of it. One incident plus other outages could breach the SLO. The model's availability constraint compares this one recovery scenario with the monthly budget; it cannot infer a measured monthly availability.
- Each site can scale to 12 baseline-equivalent compute instances; 2 baseline ×6 demand =12. This simple linear capacity assumption and PACS 7× assumed engineering envelope require load testing with surviving dependencies, realistic requests, circuit throughput and queue backlog. Autoscaling depends on reserved quotas and tested start times.
- 74 TB initial seed at 2 Gbit/s × 70% effective throughput takes 117.46 hours (~4.9 days) by decimal units, excluding additional change/retry delays. Pre-seed and incrementally synchronise; maintain original service until verified. A 74 TB full restore within four hours is deliberately not claimed.
- Vault recovery is not the same as standby recovery. The design anticipates encrypted, immutable, separately controlled copies in two failure domains. Full archival disaster restoration, ransomware recovery, key recovery, retention, capacity and restore times require separate testing.

See [DESIGN.md](DESIGN.md) for evidence gates, economic assumptions, roadmap and limitations.

## Run locally

No dependencies, external API calls, patient data or cloud credentials are required.

```bash
node build.js
node test.js
# Open index.html in your browser, or use a local static web server
```

Open the website and select **Scenario lab & cost**. Turn off WAF, MFA, egress, recovery site or 24/7 response; change peak, lag, recovery time, capacity or cost. The checks, scenario outcome and budget update. Export the assurance matrix CSV. The input values are conceptual, never applied to a cloud estate.

## Files

- `index.html`: standalone interface for GitHub Pages or offline use.
- `template.html`, `app.js`: responsive interface, scenario controls, CSV export.
- `model.js`: inspectable assumptions, cost calculations, check rules and five scenario evaluations.
- `build.js`: builds single-file HTML from source.
- `test.js`: deterministic validation of baseline, failure sensitivity and arithmetic.
- `DESIGN.md`: design rationale, assurance gates, financial caveats, references.
- `.gitignore`: keeps local artifacts and credentials out.

## Attribution and sources

Independent AI-assisted redesign using the scenario constraints and feedback supplied by the portfolio owner. No original assessment app, seal, grade, reviewer log or patient data is included. Regulatory sources: [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/), [NIS2 Directive](https://eur-lex.europa.eu/eli/dir/2022/2555/oj/eng), and [Commission UK GDPR adequacy renewal, 19 Dec 2025](https://commission.europa.eu/document/download/b36eedab-43b8-46eb-ac30-a8d1e6e69f51_en?filename=Renewal+UK+adequacy+GDPR.pdf). Guidance: [Microsoft Well-Architected region and zone design](https://learn.microsoft.com/en-us/azure/well-architected/design-guides/regions-availability-zones), [disaster recovery](https://learn.microsoft.com/en-us/azure/architecture/reliability/disaster-recovery) and [sovereignty](https://learn.microsoft.com/en-us/azure/reliability/concept-reliability-sovereignty). These inform concepts only; this design is not tied to Microsoft's products, and the links do not establish that the fictional design is compliant.

This repository is an educational design prototype; do not use it as clinical, legal, regulatory, financial or production deployment guidance.

## Visual assets

Project-specific vector artwork, SVG navigation icons, favicons and social preview graphics are maintained in the central [portfolio assets directory](https://github.com/liamwjeyre/liamwjeyre.github.io/tree/main/assets). The published project uses the sibling <code>../assets/</code> path on GitHub Pages; for a fully offline visual preview, place that directory alongside the cloned project folder (the application logic remains independent of the artwork).
