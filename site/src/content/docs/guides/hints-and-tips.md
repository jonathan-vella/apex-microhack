---
title: Hints & Tips
description: Practical hints, tips, and role-specific guidance for each challenge
sidebar:
  order: 2
---

> **Coaching approach**: These hints use questions to guide your thinking.
> Useful workshop solutions come from understanding _why_, not copying _what_.

## Something Broken?

If you're stuck on an error rather than a design question, go to [Troubleshooting](../../reference/troubleshooting/) first. The Quick Diagnosis table at the top will route you to the right fix.

## Prompt Pattern

Use this shared structure before you ask any challenge agent for help:

```text
Goal:
[What artifact or decision you need right now]

Context:
[MedFresh business facts, constraints, and prior artifact path]

Decisions I need to make:
- [decision 1]
- [decision 2]

Return:
[format, artifact name, and evidence you need back]
```

This keeps prompts short while still giving the agent enough context to produce
usable workshop artifacts.

## WAF Decision Prompts

Use these when you need sharper architecture trade-offs in Challenges 1-3 or a better
defense in Challenge 5:

- **Reliability:** What fails first, and how quickly does the business need to recover?
- **Security:** What data or access path creates the highest risk if we simplify too far?
- **Cost:** What does this SKU or feature buy us that a cheaper option does not?
- **Performance:** Where will peak-season load actually land: app tier, database, storage, or network?
- **Operations:** Can the current team run this service without creating a hidden support burden?

## Diagram Choices

- For the Challenge 2-3 workflow, use Mermaid to show bounded owner delegation, independent review, human stage approvals, and return paths. A workflow arrow does not authorize deployment.
- For an optional rendered Azure architecture diagram, `apex-python-diagrams` uses `scripts/dlib.py` and produces a Python source, editable SVG, and PNG. WAF and cost charts use the skill's `scripts/diagram_io.py` helper. These rendered diagrams are distinct from the Mermaid workflow.

## Understanding Agent Output Templates

<details>
<summary>📄 How Agent Outputs Work (click to reveal)</summary>

### Templatized Agent Outputs

The agents in this microhack use **templates** to generate consistent, structured documentation.
These templates are located in `.github/skills/apex-azure-artifacts/templates/` and include:

```
.github/skills/apex-azure-artifacts/templates/
├── 01-requirements.template.md
├── 02-architecture-assessment.template.md
├── 03-des-cost-estimate.template.md
├── 04-implementation-plan.template.md
├── 06-deployment-summary.template.md
├── 07-operations-runbook.template.md
└── ... (and more)
```

### Why Templates Matter

1. **Deterministic Behavior**: Templates make agent outputs more predictable and consistent.
   The agent fills in the template structure with your specific requirements.

2. **Quality Assurance**: Templates prompt for common sections such as security and cost.
   Check the actual content and evidence; a template does not guarantee completeness.

3. **Documentation Standards**: The output follows consistent documentation
   format and content organization.

### What This Means for You

- **Expect structured output**: Agent responses follow a predictable format
- **Focus on content, not format**: The template handles structure; you focus on requirements
- **Understand the patterns**: Reviewing templates helps you understand what the agent will produce

### Exploring Templates

Browse `.github/skills/apex-azure-artifacts/templates/` to understand:

- What sections each template includes
- What information the agent needs from you to fill them in
- How your prompts influence the content (not the structure)

💡 **Key insight**: GenAI with templates is more predictable than open-ended generation.
This is intentional — infrastructure documentation needs consistency!

</details>

## Architecture Hints

### Service Selection

<details>
<summary>💡 Service Selection (click to reveal)</summary>

Before asking `APEX` (and `architect`), consider these questions:

**Understanding the Requirements:**

- What are the key capabilities MedFresh needs? (web portal, API, database, file storage, secrets, monitoring)
- How many concurrent users need to be supported at peak?
- What's the growth trajectory? (seasonal spikes, planned expansion)

**Evaluating Service Options:**

- For the web portal: What Azure compute services support web hosting?
  - What are the trade-offs between App Service, Container Apps, and AKS for this workload?
  - Does the team have container expertise, or would PaaS be more appropriate?
- For the database: What data characteristics matter most?
  - Relational vs. NoSQL — what does the order/customer/inventory data structure suggest?
  - What availability SLA is required?
  - How can you optimize costs for dev/test vs. production?

- For cost optimization: What resources could share infrastructure?
  - Could web and API run on the same App Service Plan?
  - What's the cost difference between separate plans vs. deployment slots?

**Prompt the architect agent with business context:**

```
"Design Azure architecture for MedFresh: farm-to-table delivery platform
serving 500 concurrent users, with order management, inventory tracking,
and delivery scheduling. Budget: €500/month. GDPR compliant (EU region).
Small team needs managed services."
```

💡 **Coaching tip**: Services aren't "recommended" — they're _chosen_ based on requirements.
What requirements drive your service selection?

</details>

### Cost Optimization

<details>
<summary>💰 Cost Optimization (click to reveal)</summary>

**Guiding Questions:**

Before asking for cost estimates, ask yourself:

1. **Resource Sharing**: What services could share infrastructure?
   - Can web and API applications run on the same App Service Plan?
   - What's the cost impact of deployment slots vs. separate App Services?
   - Could you use serverless for intermittent workloads?

2. **Right-Sizing**: How do you match SKU to requirements?
   - What SLA do you need? (99.9% vs. 99.95% cost difference?)
   - What's the minimum tier for zone redundancy?
   - Could dev/test environments use lower SKUs or serverless?

3. **Cost Discovery**: How would you obtain source-backed retail pricing?
   - Which service, SKU, meter, region, currency, and usage does the pricing worker need?
   - How do you compare SKU costs within a service family?
   - What conversion assumption is needed to compare returned currency with the EUR budget?

**Example Prompt for the Architect:**

```
"Use the pricing worker to compare App Service plans in swedencentral:
- P1v3 (production)
- S1 (staging)
Include the returned meter, currency, usage basis, and source evidence.
What features justify the price difference? Report missing pricing rather than guessing."
```

The worker uses Azure MCP `pricing_get`, with a documented, labeled Retail Prices API fallback only when eligible. Keep the current registered, validated `COMPLETE` estimate and `03-des-cost-estimate.md`; `02-cost-estimate.json` is the initial target, but a valid versioned result can stand on its own. Retail estimates are not actual spend, which uses authenticated Azure Cost Management data.

💡 **Coaching tip**: Cost optimization isn't about picking the cheapest option —
it's about matching cost to value. What does each €10/month buy you?

**Estimated Budget Breakdown to Discuss:**

Consider these categories for your €500/month budget:

- Compute (App Service): What percentage?
- Data (SQL, Storage): What percentage?
- Networking (if any): What percentage?
- Observability (App Insights, Log Analytics): What percentage?
- Security (Key Vault): What percentage?

Where is most of your budget going? Does that align with business priorities?

</details>

### Security & Compliance

<details>
<summary>🔒 Security & Compliance (click to reveal)</summary>

**Discovery Questions:**

**GDPR Compliance:**

- How would you discover what GDPR requires for customer PII?
  - What Azure documentation or tools help identify GDPR requirements?
  - Which Azure regions qualify as "EU data residency"?
  - What logging is required for audit trails?

- What technical controls implement GDPR principles?
  - How do you ensure data stays in EU region? (service configuration?)
  - What authentication method protects customer data access?
  - How do you enable audit trails for compliance teams?

**Security Architecture:**

- What security defaults should _every_ Azure resource have?
  - HTTPS enforcement? TLS version? Public access settings?
  - How do you avoid storing secrets in code or templates?
  - What's the difference between connection strings and managed identities?

**Prompt Engineering for Security:**

Instead of asking "make it secure," try:

```
"Review my architecture for GDPR compliance. Data residency must be EU.
Customer PII includes: names, emails, delivery addresses, order history.
Identify gaps and recommend controls."
```

💡 **Coaching tip**: Security isn't a checklist — it's about understanding _what_
you're protecting and _why_. What data does MedFresh store?
What's the impact if it's compromised?

**Example Bicep Security Pattern:**

The raw `Microsoft.Storage/storageAccounts` resource below illustrates the underlying ARM security properties enforced by Azure Policy. During implementation, `codegen` composes Azure Verified Modules (AVM for Bicep or AVM-TF for Terraform) by default.

```bicep
// Storage Account - what does each setting protect against?
resource storageAccount 'Microsoft.Storage/storageAccounts@2023-01-01' = {
  properties: {
    supportsHttpsTrafficOnly: true    // Why is HTTP blocked?
    minimumTlsVersion: 'TLS1_2'       // What vulnerability does this mitigate?
    allowBlobPublicAccess: false      // When would you ever want this true?
  }
  identity: {
    type: 'SystemAssigned'            // How does this improve security?
  }
}
```

Ask yourself: What attack does each setting prevent?

</details>

### Governance Policy Errors

<details>
<summary>🔒 Governance Policy Errors (click to reveal)</summary>

**Common Policy Errors & Fixes:**

If Azure Policies are enabled, you may see deployment errors like:

| Error Message                             | Cause                            | Fix                                         |
| ----------------------------------------- | -------------------------------- | ------------------------------------------- |
| `RequestDisallowedByPolicy` (location)    | Resource outside allowed regions | Use `swedencentral` or `germanywestcentral` |
| `RequestDisallowedByPolicy` (tag)         | Missing required tag             | Add `Environment` and `Project` tags        |
| `RequestDisallowedByPolicy` (SQL auth)    | SQL password auth attempted      | Set `azureADOnlyAuthentication: true`       |
| `RequestDisallowedByPolicy` (HTTPS)       | HTTPS not enabled                | Set `supportsHttpsTrafficOnly: true`        |
| `RequestDisallowedByPolicy` (TLS)         | TLS version too low              | Set `minimumTlsVersion: 'TLS1_2'`           |
| `RequestDisallowedByPolicy` (public blob) | Public blob access enabled       | Set `allowBlobPublicAccess: false`          |

**Required Bicep Settings:**

These raw `Microsoft.Storage/storageAccounts`, `Microsoft.Sql/servers`, and `Microsoft.Web/sites` snippets illustrate the underlying ARM security properties enforced by Azure Policy. In the APEX workflow, `codegen` composes Azure Verified Modules (AVM or AVM-TF) by default rather than authoring raw resource blocks directly.

```bicep
// Storage Account - all required for policy compliance
resource storageAccount 'Microsoft.Storage/storageAccounts@2023-01-01' = {
  name: storageAccountName
  location: location
  tags: tags  // Must include Environment and Project!
  properties: {
    supportsHttpsTrafficOnly: true
    minimumTlsVersion: 'TLS1_2'
    allowBlobPublicAccess: false
  }
}

// SQL Server - Microsoft Entra ID only
resource sqlServer 'Microsoft.Sql/servers@2023-05-01-preview' = {
  name: sqlServerName
  location: location
  tags: tags
  properties: {
    azureADOnlyAuthentication: true
    administrators: {
      administratorType: 'ActiveDirectory'
      // ... Microsoft Entra admin config
    }
  }
}

// App Service - HTTPS only
resource webApp 'Microsoft.Web/sites@2023-01-01' = {
  name: appName
  location: location
  tags: tags
  properties: {
    httpsOnly: true
    siteConfig: {
      minTlsVersion: '1.2'
    }
  }
}
```

</details>

<details>
<summary>🏗️ Bicep Patterns (click to reveal)</summary>

**UniqueString Pattern:**

```bicep
// main.bicep - Generate ONCE, pass everywhere
var uniqueSuffix = uniqueString(resourceGroup().id)

// In modules, receive as parameter
param uniqueSuffix string

// Use in resource names
var kvName = 'kv-${take(projectName, 8)}-${environment}-${take(uniqueSuffix, 6)}'
```

**Naming Constraints:**

| Resource        | Max Length | Allowed Chars               |
| --------------- | ---------- | --------------------------- |
| Key Vault       | 24         | alphanumeric, hyphens       |
| Storage Account | 24         | lowercase, numbers only     |
| SQL Server      | 63         | lowercase, numbers, hyphens |

**Required Tags:**

`Environment` and `Project` are required in this workshop because `Setup-GovernancePolicies.ps1` deploys live `Deny` policies (`microhack-require-environment-tag` and `microhack-require-project-tag`) on your dedicated sandbox subscription. In APEX, live Azure Policy discovered by `governance` (`governance-constraints.json`) always defines the required tag contract; the APEX lowercase 9-tag set is the greenfield fallback when no tag policy applies at any inherited scope.

```bicep
var tags = {
  Environment: environment      // Required by microhack-require-environment-tag
  ManagedBy: 'Bicep'
  Project: projectName          // Required by microhack-require-project-tag
  Owner: owner
}
```

</details>

### Multi-Region DR

<details>
<summary>🌍 Multi-Region DR (Challenge 2 Default Brief)</summary>

**Discovery Questions:**

When designing the Challenge 2 EMEA Multi-Region Active-Passive DR offering (`RTO <= 1 hour`, `RPO <= 15 minutes`), ask:

1. **Business Impact**: What does "disaster recovery" mean for MedFresh?
   - If swedencentral goes down, what business operations must continue?
   - What's the cost of 1 hour of downtime? 4 hours? 24 hours?
   - Which data can you afford to lose? (RPO question)
2. **Technical Options**: What Azure services support multi-region?
   - Can App Services fail over automatically, or do you need Traffic Manager?
   - What's the difference between SQL geo-replication and failover groups?
   - Does storage need to be in both regions, or can you use GRS?
   - How do secrets (Key Vault) work across regions?

3. **Cost Trade-offs**: What does HA/DR cost?
   - Budget increases from €500 → €700. What does that extra €200 buy?
   - Which components are most expensive to replicate?
   - Could you do active-passive instead of active-active?

4. **Architecture Documentation**: How do you communicate the change?
   - What format best shows before/after architecture?
   - Should you document this as an ADR (Architecture Decision Record)?
   - What context do client stakeholders and maintainers need to understand _why_ you chose this approach?

**Prompt Engineering for DR:**

```
"Design Acme's EMEA multi-region disaster recovery offering:
- Primary: swedencentral
- Secondary: germanywestcentral
- RTO: <= 1 hour, RPO: <= 15 minutes
- Total two-region budget ceiling: ~€700/month
Recommend services and configuration changes.
Create ADR documenting decision."
```

💡 **Coaching tip**: DR isn't about copying everything twice —
it's about identifying what _must_ survive and what recovery time the business can accept.

</details>

### Documentation

<details>
<summary>📚 Planned-State Handover Drafts (Challenge 3)</summary>

**The Documentation Question:**

Whether the infrastructure is deployed or remains a plan, will the client's engineers understand it tomorrow?

**Discovery Questions:**

1. **Who's the audience?**
   - Operations team troubleshooting at 2 AM?
   - New developer joining the team?
   - Compliance auditor asking for DR procedures?
   - CFO asking why costs increased?

2. **What questions does documentation answer?**
   - "How do I fix it?" → Operational runbook
   - "How does it work?" → Architecture overview
   - "What does it cost?" → Cost breakdown
   - "Is it compliant?" → Security/compliance docs
   - "How do I deploy changes?" → Deployment guide

3. **What makes documentation useful?**
   - Step-by-step procedures vs. conceptual overviews?
   - Diagrams vs. text descriptions?
   - Troubleshooting decision trees?
   - Links to Azure Portal resources?

**Prompt Engineering for Documentation:**

```
"Generate operational runbook for MedFresh targeted at on-call engineers.

Context:
- Use current deployment evidence to identify actual regions and resources
- Common scenarios: high latency, connection errors, storage throttling

Include:
- Initial assessment checklist (first 60 seconds)
- Diagnostic steps for common scenarios
- Azure CLI commands for health checks
- Escalation criteria
- Gaps and planned-only status if deployment is missing, failed, or unaccepted"
```

💡 **Coaching tip**: Ask `APEX` (`as-built` specialist) for the two documents required by Challenge 3, grounded in observed results. If deployment is missing, failed, or unaccepted, request both as planned-only drafts or gap reports, not a verified as-built suite.

**Document Types to Consider:**

- Operations runbook (troubleshooting)
- Architecture documentation (system understanding)
- Cost estimate with optimization guide
- Disaster recovery procedures
- Deployment guide with rollback steps
- Security and compliance documentation

</details>

## Common Mistakes to Avoid

| Mistake                      | Solution                                            |
| ---------------------------- | --------------------------------------------------- |
| Key Vault name too long      | Use `kv-${take(name, 8)}-${env}-${take(suffix, 6)}` |
| Storage account with hyphens | Use lowercase letters and numbers only              |
| Missing uniqueSuffix         | Generate once in main.bicep, pass to all modules    |
| Hardcoded secrets            | Use Key Vault references or managed identity        |
| Over-engineering MVP         | Keep it simple — you have one day.                  |
| Forgetting deployment gates  | Review validation and preview, obtain scoped approval, or use the paper path if blocked |

## Specialist-Specific Tips

### `/apex-waf-assess` (Challenge 1: Assess)

- Always pass `action_register: true` and `visual_charts: true` for IaC-only assessments so `.xlsx` and PNG/SVG outputs are generated.
- Label retail estimates clearly; missing runtime telemetry or billing data is **unknown**, never `$0.00`.

### `requirements`, `architect`, and `design` (Challenge 2: Design)

- Keep Step 1 tied to Acme's EMEA v2 constraints (EU GDPR, `€700/month`, `RTO <= 1 hour`, `RPO <= 15 minutes`).
- Confirm USD-to-EUR conversion assumptions before approving Step 2's deterministic `apex_cost` JSON.
- Stop cleanly after Step 3 (4K `dlib.py` diagram + ADR).

### CoE Consumer Adaptation, `what-if` & Planned-State `as-built` (Challenge 3: Deliver)

- Keep imported `agent-output/university/` and `infra/bicep/university/` untouched; make all consumer edits in `infra/bicep/medfresh-consumer/`.
- Write live policy discovery only to gitignored `agent-output/university/tmp/` (or use the labeled offline static comparison fallback).
- Capture both exit status and diagnostics from `az deployment sub what-if`, including any unanalyzed nested-deployment resources.
- Explicitly request a **planned-state draft/gap scope** from `as-built` grounded in `infra/bicep/medfresh-consumer/` and `06-preview-summary.md`, and never claim Step 6 deployment completion or observed live endpoints.

### `/apex-rfi-rfp` (Challenge 4: Win)

- Run `audit_pursuit_skus_and_rates.py` on the companion JSON/pricing-bundle fixtures (`skandiamart-draft-skus.json`, `skandiamart-draft-pricing-bundle.json`), not directly on `.xlsx`.
- Run `xlsx_ast_cache.py --verify` in two steps: first on the original workbook to catch the `>255`-char footer (preserving SHA-256), then on a footer-fixed working copy to catch missing `<v>` formula caches.

---

## Still Stuck?

Ask yourself: "What question would help me discover the answer?"

If you are still blocked, raise your hand. Facilitators are there to coach, not solve.

This microhack has 5 focused blocks, designed to finish comfortably in one day with zero live Azure deployments.
Focus on mastering the APEX CoE, WAF, preview, and RFI/RFP workflows.
