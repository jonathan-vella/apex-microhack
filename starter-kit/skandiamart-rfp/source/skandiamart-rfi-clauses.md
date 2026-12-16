# SkandiaMart Enterprise Retail — Cloud & GDPR RFI Solicitation

**Issuer:** SkandiaMart Retail Group (Copenhagen, Frankfurt & Dubai — Pan-EMEA)
**Solicitation ID:** `SM-RFI-2026-042`
**Scope:** European wholesale ordering & supplier portal integration on Microsoft Azure (prepared by **Acme Cloud Practice** Bid Desk)
**Required Region:** European Union (`swedencentral` primary; single-region multi-AZ acceptable unless multi-region DR is explicitly mandated)

---

## Mandatory Clauses (Questionnaire Matrix)

| Clause ID | Category | Requirement | Mandatory? |
| --- | --- | --- | --- |
| `SM-01` | Data Residency | All customer PII, order history, and invoice files must remain strictly within EU Azure regions (`swedencentral` primary). | Yes |
| `SM-02` | Availability | Order intake API and portal must target `99.9%` monthly availability with zone-redundant compute where supported. | Yes |
| `SM-03` | Recovery | Define Recovery Time Objective (`<= 4 hours`) and Recovery Point Objective (`<= 1 hour`) for MVP; do not gold-plate active-active multi-region without explicit authorization. | Yes |
| `SM-04` | Identity & Auth | Internal operations users must authenticate via Microsoft Entra ID; password-based database credentials are prohibited. | Yes |
| `SM-05` | Encryption in Transit | All web, API, storage, and database endpoints must enforce HTTPS and TLS 1.2 or higher. | Yes |
| `SM-06` | Secrets Management | Application secrets and certificates must be stored in Azure Key Vault using RBAC authorization (no legacy Vault access policies) with soft-delete and purge protection enabled. | Yes |
| `SM-07` | Observability | Centralized workspace-based Application Insights and Log Analytics with at least 30-day retention (classic Application Insights is not acceptable). | Yes |
| `SM-08` | Caching & Performance | Specify a current, non-retiring managed caching service if caching is proposed (avoid retiring Azure Cache for Redis Basic/Standard/Premium tiers where Azure Managed Redis is the strategic path). | Yes |
| `SM-09` | Network Security | Public blob access on Storage Accounts must be disabled; explain private endpoint readiness for Phase 2. | Yes |
| `SM-10` | IaC & Governance | Infrastructure must be defined as code (Bicep/AVM) and checked against Azure Policy constraints before deployment. | Yes |
| `SM-11` | Commercial Pricing | All Azure infrastructure lines must cite public Azure Retail Prices (`Consumption` or verified `Reservation` rates — no `DevTestConsumption` rates in production bids). | Yes |
| `SM-12` | Partner Services Boundary | Unquoted partner managed services or third-party implementation lines must never be shown as `$0.00`; mark them explicitly as `"PARTNER QUOTE REQUIRED"` or `"UNRESOLVED"`. | Yes |
