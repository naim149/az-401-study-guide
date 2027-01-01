# AZ-401 study guide

The complete guide to **Exam AZ-401: Designing and Implementing Microsoft Agentic DevOps Solutions** in one Markdown file.

By [Naim Saad](https://github.com/naim149) · Edition of January 1, 2027 · [Latest version, separate chapters and PDF](https://github.com/naim149/az-401-study-guide) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

> [!IMPORTANT]
> This is not an exam dump. It contains no real exam questions, answer choices or recollections of the exam. Everything here comes from Microsoft's public skills outline and public product documentation, and every scenario is an original teaching example. This project is not affiliated with or endorsed by Microsoft or GitHub.

## Contents

- [Exam map and study approach](#exam-map-and-study-approach)
- [Domain 1: Processes and communication](#domain-1-processes-and-communication)
  - [1.1 Plan build deploy operate](#11-plan-build-deploy-operate)
  - [1.2 Feedback that reaches an owner](#12-feedback-that-reaches-an-owner)
  - [1.3 Board and backlog configuration](#13-board-and-backlog-configuration)
  - [1.4 Evidence chain for a change](#14-evidence-chain-for-a-change)
  - [1.5 Measure outcomes and delivery health](#15-measure-outcomes-and-delivery-health)
  - [1.6 Validate AI-generated work queries](#16-validate-ai-generated-work-queries)
  - [1.7 Documentation as maintained project evidence](#17-documentation-as-maintained-project-evidence)
  - [1.8 Bound an agent task](#18-bound-an-agent-task)
  - [1.9 MCP configuration and least privilege](#19-mcp-configuration-and-least-privilege)
  - [1.10 Event integration and tool execution](#110-event-integration-and-tool-execution)
  - [1.11 Cross-system work and repository context](#111-cross-system-work-and-repository-context)
  - [Domain 1 self-check](#domain-1-self-check)
- [Domain 2: Source control](#domain-2-source-control)
  - [2.1 Branch strategies and worktrees](#21-branch-strategies-and-worktrees)
  - [2.2 Enforce review before integration](#22-enforce-review-before-integration)
  - [2.3 Merge history and bypass controls](#23-merge-history-and-bypass-controls)
  - [2.4 Treat Copilot changes as governed changes](#24-treat-copilot-changes-as-governed-changes)
  - [2.5 Match access to responsibility](#25-match-access-to-responsibility)
  - [2.6 Tags identify release commits](#26-tags-identify-release-commits)
  - [2.7 Trace checks to the reviewed commit](#27-trace-checks-to-the-reviewed-commit)
  - [2.8 Local hooks and server enforcement](#28-local-hooks-and-server-enforcement)
  - [2.9 Migrate source and collaboration deliberately](#29-migrate-source-and-collaboration-deliberately)
  - [2.10 Recover work without confusing history operations](#210-recover-work-without-confusing-history-operations)
  - [Domain 2 self-check](#domain-2-self-check)
- [Domain 3: Build and release pipelines](#domain-3-build-and-release-pipelines)
  - [3.1 Packages and immutable releases](#31-packages-and-immutable-releases)
  - [3.2 Testing and evidence gates](#32-testing-and-evidence-gates)
  - [3.3 Execution platforms and private networks](#33-execution-platforms-and-private-networks)
  - [3.4 Triggers and job graphs](#34-triggers-and-job-graphs)
  - [3.5 Reuse and protected environments](#35-reuse-and-protected-environments)
  - [3.6 GitHub Agentic Workflows](#36-github-agentic-workflows)
  - [3.7 Progressive deployment and recovery](#37-progressive-deployment-and-recovery)
  - [3.8 Application artifacts and database changes](#38-application-artifacts-and-database-changes)
  - [3.9 Infrastructure and machine configuration](#39-infrastructure-and-machine-configuration)
  - [3.10 Pipeline health optimization and retention](#310-pipeline-health-optimization-and-retention)
  - [Domain 3 self-check](#domain-3-self-check)
- [Domain 4: Security and compliance](#domain-4-security-and-compliance)
  - [4.1 Identity selection and lifetime](#41-identity-selection-and-lifetime)
  - [4.2 GitHub authentication](#42-github-authentication)
  - [4.3 Secretless federation](#43-secretless-federation)
  - [4.4 Service connections and personal access tokens](#44-service-connections-and-personal-access-tokens)
  - [4.5 Permissions and feature access](#45-permissions-and-feature-access)
  - [4.6 Projects and teams](#46-projects-and-teams)
  - [4.7 Key Vault integration](#47-key-vault-integration)
  - [4.8 Secret key and certificate lifecycle](#48-secret-key-and-certificate-lifecycle)
  - [4.9 Secure files and scoped secrets](#49-secure-files-and-scoped-secrets)
  - [4.10 Leak prevention and untrusted inputs](#410-leak-prevention-and-untrusted-inputs)
  - [4.11 Scanning strategy and remediation](#411-scanning-strategy-and-remediation)
  - [4.12 Advanced Security setup and evidence](#412-advanced-security-setup-and-evidence)
  - [4.13 Defender for Cloud connections](#413-defender-for-cloud-connections)
  - [Domain 4 self-check](#domain-4-self-check)
- [Domain 5: Instrumentation and AI operations](#domain-5-instrumentation-and-ai-operations)
  - [5.1 Flow dashboards and recovery evidence](#51-flow-dashboards-and-recovery-evidence)
  - [5.2 Connect monitoring to engineering work](#52-connect-monitoring-to-engineering-work)
  - [5.3 GitHub insights and chart scope](#53-github-insights-and-chart-scope)
  - [5.4 Pipeline events and notification routing](#54-pipeline-events-and-notification-routing)
  - [5.5 Observability Agent setup and controlled autonomy](#55-observability-agent-setup-and-controlled-autonomy)
  - [5.6 SRE Agent identities roles and setup](#56-sre-agent-identities-roles-and-setup)
  - [5.7 SRE incident response and action verification](#57-sre-incident-response-and-action-verification)
  - [5.8 Infrastructure signal interpretation](#58-infrastructure-signal-interpretation)
  - [5.9 Application telemetry and performance diagnosis](#59-application-telemetry-and-performance-diagnosis)
  - [5.10 Trace correlation and dependency causality](#510-trace-correlation-and-dependency-causality)
  - [5.11 Copilot session logs and telemetry collection](#511-copilot-session-logs-and-telemetry-collection)
  - [5.12 Natural-language analysis and KQL verification](#512-natural-language-analysis-and-kql-verification)
  - [Domain 5 self-check](#domain-5-self-check)
- [Artifact Reading Labs](#artifact-reading-labs)
  - [Lab 1: the green deployment with missing test evidence](#lab-1-the-green-deployment-with-missing-test-evidence)
  - [Lab 2: successful login and denied secret read](#lab-2-successful-login-and-denied-secret-read)
  - [Lab 3: a plausible incident explanation needs evidence](#lab-3-a-plausible-incident-explanation-needs-evidence)
- [High-yield reference tables](#high-yield-reference-tables)
- [Complete self-check](#complete-self-check)
- [Skills checklist](#skills-checklist)
- [Dates and recent changes](#dates-and-recent-changes)
- [Sources](#sources)

## Exam map and study approach

AZ-401 combines DevOps engineering with bounded AI assistance. Learn both Azure DevOps and GitHub, then connect their work tracking, repositories, automation, identities and telemetry. YAML, Git, Bicep and KQL are practical reading skills, not merely vocabulary.

| Area | Weight | Study emphasis |
| --- | --- | --- |
| Processes and communication | 15–20% | Traceability, metrics, documentation, MCP and agent constraints |
| Source control | 10–15% | Branching, policies, Git recovery and migration |
| Build and release | 35–40% | Tests, packages, job graphs, deployment and agentic workflows |
| Security and compliance | 15–20% | Identity, federation, secrets and scanning |
| Instrumentation | 15–20% | Telemetry, investigations, remediation and KQL |

Use a three-pass study cycle. First explain the business requirement and product boundary without syntax. Next read or build a small artifact that implements the decision. Finally explain a plausible near miss: a nearby setting, tool or permission that would fail to satisfy the requirement. Understanding those distinctions transfers better than memorizing a single screen.

Treat AI as part of an engineering control loop. Give it scoped context and tools, require evidence, review changes and enforce acceptance through the platform. A generated claim is not a passing test; successful authentication is not authorization; an investigation is not remediation; deployment completion is not recovered service health.

The examples are original teaching exercises. Adapt placeholder resource names, install the appropriate tools, and use a disposable environment for cloud operations. Snippets marked as fragments illustrate a contract and need surrounding project configuration. The example syntax has been checked, but the examples have not been deployed to a live Azure, Azure DevOps or GitHub environment.

### A practical four-week route

| Week | Main work | Evidence to produce |
| --- | --- | --- |
| 1 | Work tracking, agent constraints, Git and policies | Linked change, reviewed PR and recovery rehearsal |
| 2 | Tests, packages, YAML and protected environments | CI evidence and a reproducible deployment artifact |
| 3 | Federation, secret handling and security scanning | Narrow identity, protected connection and inspected findings |
| 4 | Telemetry, AI investigations and recovery | Correlated trace, KQL result and reviewed mitigation plan |

Allocate extra practice to pipelines because of their weight, while revisiting identity and instrumentation during every deployment exercise. Adjust the schedule to your starting experience. Use current official docs when a feature is preview, renamed, plan-dependent or described with a scope-specific default.

### What to memorize and what to reason through

Memorize the exact boundaries that make artifacts readable: `needs` versus `dependsOn`, compile-time versus runtime Azure expressions, `id-token: write`, the distinction between `GITHUB_TOKEN` and an installed GitHub App, and the difference between a source instruction file and a platform-enforced restriction. Learn key file locations, task inputs and evidence surfaces through examples.

Reason through workload context: why a runner needs private access, whether a schema change allows rollback, how an error budget changes rollout pace, what a telemetry sample can actually prove, and whether an agent can safely carry out a requested action. Product-specific limits and rolling release details should be checked in current documentation rather than treated as timeless constants.

---

## Domain 1: Processes and communication

**Exam weight: 15–20%**

The central skill in this domain is making work visible and verifiable across people, repositories and services. AI assistance can gather evidence and prepare changes faster, but it does not define success, grant permissions or replace an accountable reviewer. Start with a business outcome, identify the evidence needed to judge it, and then choose the right workflow and integration.

### 1.1 Plan build deploy operate

A delivery flow connects an outcome to an observable running service. During planning, translate the outcome into prioritized work, acceptance criteria and dependencies. During build, implement and validate a specific change. During deployment, promote an identified artifact through the intended environments. During operation, compare real behavior with the original goal and feed defects or improvements into planning.

Azure Boards supports different planning horizons. A product backlog contains a team's delivery work; a portfolio backlog groups work under features and epics; a sprint backlog scopes an iteration. These views help coordinate work, but a board state is not an environment state. A completed task does not prove that its artifact reached production.

#### Worked example: follow an outcome through delivery

A fictional checkout service needs fewer failed payments.

```text
Outcome: reduce customer-visible payment failures
Plan: acceptance criteria and dependency ownership
Build: reviewed change + tests + identified artifact
Deploy: environment approval + release record
Operate: failure rate + recovery evidence + follow-up work
```

**What to notice:** Every transition has evidence, not just a label.

**Interpretation:** A release that passes tests but worsens customer failures has not achieved the business outcome.

**Near miss:** Counting closed tasks can reward activity while hiding an unreliable service.

<details>
<summary><b>Mini drill:</b> Where should a failure found after release go?</summary>

Into an owned incident or defect, linked to the release, with learning returned to the backlog.

</details>

### 1.2 Feedback that reaches an owner

A useful feedback cycle has a signal, a recipient, a response and a way to check whether the response worked. Configure subscriptions around responsibilities: a developer may need review requests, a release owner needs failed release runs, and an operations team needs actionable service alerts.

Azure DevOps compares an event with subscriptions of that type. Filters decide whether the event matches; delivery settings decide where the notification goes. Personal subscriptions serve individual needs. Team, project and organization subscriptions support shared delivery. Avoid routing every successful operation to an urgent incident channel.

A service hook sends an event to an external consumer. It is useful when another system should react to a work-item or build event, without polling continuously. Normally, managing these subscriptions requires `Edit subscriptions` and `View subscriptions` permissions, which project administrators have by default. A subscription cannot create access to a resource its owner cannot access.

Choose a webhook for an event-driven handoff and a managed notification for ordinary updates. Neither mechanism guarantees resolution: the receiving workflow still needs an owner, correlation data and a response path. Test a representative failed event and verify receipt before depending on the integration.

### 1.3 Board and backlog configuration

Each Azure Boards team owns its backlog configuration. Area paths determine which work belongs to the team. Iteration paths define its sprint schedule and capacity context. Backlog levels determine whether portfolio and delivery views are available, while bug behavior determines whether bugs appear alongside requirements or as tasks.

| Symptom | First check | Reason |
| --- | --- | --- |
| An accessible item is absent from a backlog | Team area and iteration settings | Access and membership of a view are separate |
| Bugs appear differently for two teams | Each team's bug behavior | Teams can treat bugs as requirements or tasks |
| High-priority work is listed low | Backlog rank | Priority fields and displayed ordering are distinct |
| A query cannot be shared | Access level and query-folder permission | Both must permit saving |

Dragging work reorders the backlog. Agile and CMMI use the hidden `Stack Rank` field; Scrum uses `Backlog Priority`. Portfolio hierarchy explains how work contributes to larger initiatives; a flat query simply returns matching items.

Open managed queries through **Boards > Queries**. Saving a shared query requires at least Basic access plus `Contribute` permission on its folder. Basic access alone does not grant that permission. When troubleshooting, separate a data problem from a view configuration problem before modifying the work item.

### 1.4 Evidence chain for a change

Traceability lets a reviewer move from a requirement or defect to the implementation, its verification and the release that contains it. Preserve links to the relevant work item, pull request, commit, build and test result. Copying an identifier into an arbitrary text field may be readable to a person without creating the expected product link.

After Azure Boards is connected to GitHub, `AB#318` in a commit message or a pull-request or issue description can link a fictional work item. The same mention in a pull-request title or comment does not create the equivalent work-item link. Inspect the work item's **Development** area to confirm the association.

A link establishes a relationship, not correctness. Open the linked pull request, verify the relevant checks, and compare the source commit with the artifact and deployment evidence. This also prevents a green result from an earlier change being mistaken for validation of the current change.

A useful self-check is: “Can another person reconstruct what changed, why it changed, what verified it, and where it ran?” If any step depends only on a chat recollection, the evidence chain needs improvement.

### 1.5 Measure outcomes and delivery health

A metric needs a defined population, time window, baseline, target and owner. “Improve reliability” becomes actionable when it identifies which customer operation, what counts as failure and how much improvement is required. Do not assume that more code, more completed work or more test execution implies better outcomes.

| Need | Useful measure | Interpretation boundary |
| --- | --- | --- |
| Understand customer waiting | Lead time | Includes waiting before work starts |
| Understand active delivery flow | Cycle time and WIP | Requires consistent workflow-state mapping |
| Evaluate deployment health | Frequency and change failure rate | Speed should be considered with quality |
| Evaluate incident response | Recovery duration | Define the incident and recovery boundary |
| Reduce security exposure | Remediation age by severity | Counts alone can hide old serious risks |

In Azure Boards, lead time runs from item creation to the Completed state category. Cycle time starts at the first In Progress or Resolved state and ends at completion; reactivated items use final completion. A widening cumulative-flow band indicates accumulating work in a state and deserves investigation.

For a goal to reduce failed purchases, compare deployment frequency, failure rate and recovery duration together. A lower failure count caused by fewer customers is not the same improvement as a lower failure rate. Code coverage and velocity can inform engineering decisions, but neither directly measures customer value.

### 1.6 Validate AI-generated work queries

AI assistance can convert a natural-language request into a query, but the generated predicate still needs inspection. Check the project, work-item type, state names, time boundary and grouping of conditions. Validate a sample of returned records before turning the result into a dashboard or decision.

#### Worked example: inspect a work-item query

A team wants recently changed active bugs in its fictional Orders project.

```sql
SELECT [System.Id], [System.Title]
FROM WorkItems
WHERE [System.TeamProject] = 'Orders'
  AND [System.WorkItemType] = 'Bug'
  AND [System.State] = 'Active'
  AND [System.ChangedDate] >= @Today - 7
ORDER BY [System.ChangedDate] DESC
```

**What to notice:** `ChangedDate` asks when the record changed, not when a defect first appeared.

**Interpretation:** This returns a current filtered set; it does not calculate historical cycle time.

**Near miss:** Replacing WIQL with a plausible KQL expression mixes Azure Boards work queries with telemetry queries.

<details>
<summary><b>Mini drill:</b> How would you check state names?</summary>

Inspect the selected project's process and a known work item before assuming every process uses Active.

</details>

WIQL supports `SELECT`, `FROM WorkItems` or `workItemLinks`, `WHERE`, `ORDER BY` and historical `ASOF` queries. The Query By Wiql REST operation returns IDs even if the selection names other fields; retrieve full records by ID afterward.

For current remote Azure DevOps MCP, `wit_query` with `action: get_results` runs a saved query. Running ad hoc WIQL through `wit_query_by_wiql` needs the Insiders toolset, enabled with the `X-MCP-Insiders: true` header. Inspect available tools instead of assuming every client exposes that operation.

### 1.7 Documentation as maintained project evidence

Use a README for purpose, setup, support and contribution entry points. Use longer reference documentation or a wiki for details that would obscure the quick start. In Azure DevOps, publishing code as a wiki selects a repository, branch and folder, allowing documentation to follow source changes.

AI can draft these surfaces from repository content, but the review must verify commands, compatibility and scope. Run the README's setup in a clean environment. Compare a generated changelog with the intended tag range. Confirm that a process diagram describes the actual pipeline.

| Surface | Implementation discriminator | Review focus |
| --- | --- | --- |
| Release notes | `.github/release.yml` | Categories and exclusions match intended release content |
| Ownership | `CODEOWNERS` | Required owners have explicit write access |
| Diagram | Fenced `mermaid` block | Nodes and transitions match the real process |
| License | Repository license file | Accountable maintainer approves terms and changes |

GitHub release-note generation can group merged changes with `changelog.categories` and exclude labels or authors through `changelog.exclude`. Review the result before publication; generated notes can omit an operationally important migration.

GitHub looks for CODEOWNERS in `.github/`, then the root, then `docs/`, using the first file found. The last matching pattern wins. Requiring code-owner approval is a separate protection setting; merely creating the file does not enforce review. Protect the ownership and agent-configuration files themselves.

Keep the selected license with the project. AI assistance can explain or format existing licensing information, but it should not invent a replacement license decision. GitHub's current Copilot automation experience can draft recurring release notes; that remains a draft requiring content review.

### 1.8 Bound an agent task

An agent iterates through reasoning, tool use and validation. A useful task specifies its objective, permitted changes, completion evidence, retry boundary and escalation condition. “Fix everything” does not give the same control as “diagnose this failed check, propose a minimal change, and stop if the required dependency cannot be accessed.”

Distinguish customization mechanisms. Repository-wide instructions use `.github/copilot-instructions.md`; path-specific instructions use `.github/instructions/*.instructions.md`. Skills package a relevant workflow in `.github/skills/<name>/SKILL.md`, with supporting resources when useful. Custom agent profiles under `.github/agents/` define specialist roles and available tools.

#### Worked example: a bounded diagnostic skill

Store a reusable procedure for reading release evidence.

```markdown
---
name: inspect-release
description: Examine a named release and report its verification evidence.
---
1. Read the specified change, test result and deployment record.
2. Compare their source commit and artifact identity.
3. Report missing or conflicting evidence.
4. Stop if the required record is inaccessible; do not infer success.
5. Request review before proposing any remote state change.
```

**What to notice:** The skill supplies a procedure.

**Interpretation:** A read-only custom agent and scoped credentials enforce the intended access boundary.

**Near miss:** These instructions alone do not technically remove write access.

<details>
<summary><b>Mini drill:</b> What prevents accidental deployment?</summary>

Exclude deployment tools and credentials; do not rely solely on a sentence asking the agent to be careful.

</details>

Approvals decide whether actions proceed. Sandboxing restricts supported terminal file-system and network access. A worktree isolates edits, not privileges. Treat repository files and tool responses as possible sources of prompt injection, restrict tools to the task, and inspect the final diff and evidence.

### 1.9 MCP configuration and least privilege

MCP connects an assistant to tools and current external context. A successful connection does not grant additional Azure DevOps or GitHub rights. Authentication, resource permissions, organization policy and tool availability all still matter.

Azure DevOps recommends its hosted remote MCP server when the client supports its Entra authentication. It uses streamable HTTP and requires an Entra-backed organization; standalone Microsoft-account organizations are not supported on that remote route. The local alternative requires Node.js 20.0 or newer, runs through `npx` and uses `stdio`.

#### Worked example: inspect-only project access

This is a VS Code `.vscode/mcp.json` file. Replace `YOUR-ORG` with your Azure DevOps organization name.

```json
{
  "servers": {
    "ado-inspect": {
      "type": "http",
      "url": "https://mcp.dev.azure.com/YOUR-ORG",
      "headers": {
        "X-MCP-Toolsets": "repos,wit",
        "X-MCP-Readonly": "true"
      }
    }
  },
  "inputs": []
}
```

**What to notice:** Toolsets narrow the catalog, while read-only filtering removes mutations.

**Interpretation:** A researcher can retrieve repository and work-item context without exposing their write operations.

**Near miss:** These filters do not grant a user access to a private project.

<details>
<summary><b>Mini drill:</b> How do you validate setup?</summary>

Sign in, list available tools, read a permitted work item, and verify write operations are absent.

</details>

The documented Azure DevOps toolset values are `repos`, `advsec`, `wit`, `pipelines`, `wiki`, `work`, `testplan` and `elm`, with `all` as the default. `elm` relates to preview migration tooling. Do not combine `X-MCP-Toolsets` with `X-MCP-Tools`; the latter selects individual operations.

GitHub's remote MCP server can use OAuth; organizational MCP policy and feature entitlements still apply. Do not copy a client schema blindly: VS Code uses `servers`, whereas GitHub repository MCP settings use `mcpServers` and can specify a `tools` allowlist. Select the documented read-only endpoint for a read-only GitHub configuration.

### 1.10 Event integration and tool execution

Choose the mechanism that matches the need. A webhook pushes an event to a listener; MCP lets an assistant query or act on current external context; a skill describes a reusable procedure. These mechanisms can cooperate, but none substitutes for the others.

Configure Azure DevOps webhooks through **Project settings > Service hooks**: select an event, set filters, provide an HTTPS endpoint and test delivery. Keep a correlation identifier so the receiving workflow can associate its investigation with the correct build or work item.

For example, a pipeline-failed event can start an investigation workflow. A diagnostic skill then asks read-only MCP tools for the relevant logs and prepares a report for the release owner. The listener must actually invoke that workflow; creating a skill does not subscribe it to events.

Observe the complete handoff: event delivered, investigation started, evidence retrieved, result received. A successful webhook delivery alone proves only the first step. A missing permission should produce a visible incomplete investigation, not an invented diagnosis.

### 1.11 Cross-system work and repository context

An assistant working across Boards and GitHub needs authenticated access to both systems. Read the work item's acceptance criteria and repository context before proposing a change. Confirm organization, project, repository and stable identifiers; similarly named resources can belong to different scopes.

Configuring both MCP servers does not install or authorize the Azure Boards GitHub app. Native integration still governs automatic `AB#` linking. An MCP-assisted workflow might read work item 318, locate its intended PR, propose an authorized description update, and then read back the work item's Development links to verify the association.

Read-only ADO access excludes mutations such as `wit_work_item_link_write`. Expose a needed write tool only for a workflow authorized to use it. Avoid widening all tool access simply because one link must change.

### Domain 1 self-check

Explain why lead time differs from cycle time; why Basic access does not alone allow saving shared queries; why a skill does not enforce permissions; and why two configured MCP servers do not automatically establish native Boards integration. A strong explanation identifies the relevant boundary—measurement, access, behavior guidance or product integration—and names the evidence needed to verify it.

---

## Domain 2: Source control

**Exam weight: 10–15%**

Source control supports safe parallel work, reproducible releases and accountable review. The main decision is usually not which command exists, but which operation preserves the intended history and which control actually enforces a requirement. Apply the same evidence standard to changes written by people and agents.

### 2.1 Branch strategies and worktrees

Trunk-based development integrates small changes frequently into the main line. Short-lived feature branches can provide review isolation without turning into long-running forks of development. Feature flags let incomplete behavior remain unavailable to users while related code is integrated.

Release branches maintain a supported version separately from ongoing development. Every hotfix needs an explicit propagation plan so another supported version does not retain the same defect. GitHub flow is a lightweight branch, commit, review and merge workflow. Gitflow names a more structured release-oriented workflow family; its extra branches are useful only when stabilization and parallel maintenance justify their coordination cost. Branch names are conventions, not a universal product requirement.

#### Worked example: separate a hotfix checkout

An unfinished feature must remain intact while a fictional login defect is repaired.

```bash
git worktree add -b hotfix/login ../login-hotfix main
git worktree list
```

**What to notice:** This creates a new checkout and branch without switching the original working directory.

**Interpretation:** Worktrees share repository object storage, while working files and indexes are separate.

**Near miss:** A worktree is not a second independent repository or a security sandbox.

<details>
<summary><b>Mini drill:</b> Why might checking out the same branch in another worktree fail?</summary>

Git normally prevents the same branch being checked out in two worktrees simultaneously.

</details>

Review the hotfix, validate it, and deliberately apply it to other affected release lines. The extra checkout reduces interruption; it does not decide which versions need the correction.

### 2.2 Enforce review before integration

A pull request is a review mechanism; a required policy makes the review an integration condition. In Azure Repos, required branch policies direct changes through PR completion. Configure minimum reviewers, linked work items, comment resolution, build validation, external status checks and required reviewer inclusion according to the risk.

Policy editing requires Project Administrators membership or repository `Edit policies` permission. Do not give broad policy-editing access merely to let someone contribute a fix.

GitHub can require approvals, code-owner review, successful checks and resolved conversations. Make required job names unambiguous across workflows so the intended status can be identified. Decide what happens to an approval after new changes arrive: stale approval dismissal or approval of the latest reviewable push keeps an old review from silently covering new code.

| Requirement | Enforcing control | Weak substitute |
| --- | --- | --- |
| Reviewed change | Required approving reviews | Merely requesting a reviewer |
| Passing integration build | Required build/status check | A comment saying tests passed |
| Owned sensitive files | Required code-owner review | CODEOWNERS without enforcement |

After a reviewed PR receives a security-sensitive commit, inspect the fresh checks and qualifying approval. The merge box or policy evaluation is the evidence of eligibility; a conversation message is not.

### 2.3 Merge history and bypass controls

Separate history shape from review quality. A signed commit proves a signature relationship; it does not make the graph linear. A squash merge changes history shape; it does not prove independent review.

Azure Repos allows its supported merge strategies by default. **Limit merge types** can constrain PR completion. Basic merge creates a merge commit; squash condenses the source changes into one new target commit; rebase and fast-forward replays source commits without a merge commit; rebase with merge commit replays commits and adds a merge commit.

#### Worked example: linear history with real review

A repository requires two independent reviewers and no merge commits.

```text
History requirement -> allow a compatible squash or rebase merge
Review requirement  -> require two qualifying approvals
Quality requirement -> require the intended successful checks
Bypass review       -> inspect every exempt role or actor
```

**What to notice:** Each requirement needs its own control.

**Interpretation:** Linear history cannot stand in for approvals.

**Near miss:** A default merge button choice can be changed unless enforcement constrains it.

<details>
<summary><b>Mini drill:</b> Would requiring signed commits satisfy the history requirement?</summary>

No; a signed merge commit still creates nonlinear history.

</details>

GitHub branch protection disables force pushes and deletion by default. Admins and bypass roles are normally exempt unless protection applies to them explicitly. Only one branch protection rule applies at a time, while multiple rulesets can apply together. Inspect applicable rules and bypass grants before concluding that a required condition is enforced for every actor.

### 2.4 Treat Copilot changes as governed changes

Copilot-produced changes should pass the same relevant review and validation boundaries. The cloud agent can push only to one branch: the PR branch it was mentioned on, or a new `copilot/` branch. It cannot mark its own PR ready for review, approve it or merge it, and the person who asked Copilot for the PR cannot count as its approver. Workflows on its pushes wait for someone with write access to approve the run, unless that is configured otherwise. It is subject to repository branch protections and rulesets.

Protect agent instructions, skill definitions, custom-agent profiles and MCP configuration with ownership review. These files influence future tool use and behavior, so a change to them can matter beyond the immediate application diff. Protect `CODEOWNERS` itself as well.

Some restrictions, such as specific author requirements, can prevent the agent from working. Diagnose the particular conflict before granting a bypass; an unrestricted bypass can invalidate the intended gate. Also, do not treat Copilot content exclusions as a security boundary. GitHub documents them as a guardrail for the tools it controls: third-party MCP servers and clients may not respect them, and indirect file access may not be detected.

GitHub made a connected Copilot cloud experience generally available on paid plans from October 28, 2026. A cloud task can start on github.com, GitHub Mobile, the CLI, VS Code, Slack or Teams, and runs in a cloud sandbox by default. Product names and screens are still settling, so reason from the parts that do not change: identity, permissions, required checks and human review.

A useful scenario is a PR that changes both application code and `.github/copilot-instructions.md`. Review the application result and the future behavioral change separately; one passing build cannot judge whether the revised agent instructions are appropriate.

### 2.5 Match access to responsibility

Azure Repos individual repositories inherit permissions from the project-level **All Repositories** entry, and branches inherit a subset of repository permissions. Inspect effective access and group membership before making changes.

`Not set` does not grant or deny access by itself. `Allow` grants a permission unless an applicable Deny overrides it. `Deny` generally overrides grants obtained through other group membership. An overly broad group denial can therefore affect users who also belong to a permitted group.

Azure Repos distinguishes `Contribute`, `Create branch`, `Create tag`, `Edit policies`, `Manage permissions`, `Force push` and policy-bypass permissions. Current Azure DevOps Services no longer gives branch creators `Edit policies` automatically.

| GitHub role | Typical responsibility | Important limit |
| --- | --- | --- |
| Read or Triage | Observe or organize collaboration | Triage does not grant code push access |
| Write | Contribute code | Sensitive administration remains separate |
| Maintain or Admin | Manage a repository or its sensitive settings | Maintain is not equivalent to unrestricted Admin |

For example, a support team organizing issues can use Triage rather than Write. Developers can push with Write without receiving authority to remove protections. Remember that an access level or product subscription and a repository permission answer different questions: entitlement is not authorization to modify every resource.

### 2.6 Tags identify release commits

A branch moves as development progresses; a release tag should identify a specific tested commit. Creating a tag does not compile, publish or deploy anything. Match the tag's target commit with the artifact's source identity before treating it as release evidence.

`git tag NAME` creates a lightweight reference. `git tag -a NAME -m MESSAGE` creates an annotated tag object. `git tag -s` signs a tag, while `git tag -v` verifies it. Annotation and signing are separate properties.

For a lab release, create an annotated `v2.4.0` tag on the intended commit, inspect it with `git show` and compare the target with the build record. A signature is useful provenance evidence, but still does not establish that the software is correct.

Use GitHub tag rulesets to constrain creation, updates and deletion of release tags. Moving a published release tag can undermine reproducibility and surprise consumers using the previous target. Treat a correction as a release-management decision with an explicit record, not an invisible pointer adjustment.

### 2.7 Trace checks to the reviewed commit

A complete review connects the work item or issue to the PR and connects test or quality evidence to the current reviewed commit. A passing badge can be stale, can belong to another branch, or can represent an optional check.

Azure Repos work-item linking and build validation are distinct policies. The first establishes the work relationship; the second evaluates the build. GitHub similarly distinguishes required checks from comments or uploaded reports.

A coverage report can show which code was exercised. It does not prove the assertions were useful, and uploading a report does not automatically enforce a required threshold. If a threshold is a release condition, configure an appropriate check and require its success.

When inspecting a PR, follow the evidence in order: intended work, current change, corresponding build/run, test and quality result, then candidate artifact. Ask which commit produced each result. If the evidence cannot answer that question, an attractive percentage or green icon is not enough.

### 2.8 Local hooks and server enforcement

Git hooks provide fast feedback at defined Git operations. By default Git looks in `$GIT_DIR/hooks`; `core.hooksPath` can point elsewhere. On platforms that require executable permission, a nonexecutable hook is ignored. A shared hook file can live in the repository, but the configuration that activates it must be established for each clone.

#### Worked example: reject a failing local check

A fictional repository has an existing lint command.

```bash
git config core.hooksPath .githooks
```

The `.githooks/pre-commit` file contains:

```bash
#!/bin/sh
npm run lint
```

**What to notice:** Its exit status determines whether the commit continues.

**Interpretation:** A nonzero pre-commit result aborts the commit.

**Near miss:** Developers can bypass pre-commit with `--no-verify`, so it is not the central enforcement boundary.

<details>
<summary><b>Mini drill:</b> Where should a mandatory lint requirement also run?</summary>

In CI, with its result required before merge.

</details>

`commit-msg` receives the proposed message file and can validate it; `pre-push` validates before a push. These are different moments and serve different goals. Do not confuse Git hooks with agent hooks: a Git hook reacts to a Git operation, while an agent hook can react to an agent tool event. Neither name implies the other event system.

### 2.9 Migrate source and collaboration deliberately

First decide what must move. Git source and references are only part of a repository's working context. Pull requests, work-item links, permissions, protections and pipeline connections can require different handling.

GitHub Enterprise Importer supports Azure DevOps Cloud to GitHub Enterprise Cloud. Azure DevOps Server needs a supported intermediate migration or a source-and-history-only route. Supported repository data includes Git history, PRs, PR user history, work-item links and PR attachments. Repository branch policies are migrated too, except user-scoped and cross-repository policies. Git LFS objects must be pushed separately afterward, and repository permissions need to be set up again because the access models differ.

A practical migration sequence is:

- Inventory repositories and decide the target organization and batches.
- Arrange the documented source and destination credentials and an owner or granted migrator role.
- Generate and inspect the migration script; run a trial.
- Compare branches, tags, history, PRs and links.
- Set up teams and permissions, check the migrated branch policies and fill the gaps; verify build and Boards connections.
- Inspect trial logs and schedule cutover. Freeze source writes before the final migration, then verify the destination before opening it for normal writes.

GitHub Enterprise Importer does not perform a delta migration. Changes made after the captured source state do not automatically appear in the migrated repository. Use a deliberate write freeze for the final migration or an explicitly reconciled change process; do not assume a second import incrementally synchronizes an already active destination.

```powershell
gh ado2gh inventory-report --ado-org SOURCE_ORG
gh ado2gh generate-script --ado-org SOURCE_ORG `
  --github-org TARGET_ORG --output migration.ps1
```

The generated script is PowerShell. The `--all` option can include extra tasks such as pipeline rewiring, teams and Boards integration; inspect the generated operations before execution. A successful repository import does not automatically convert every Azure Pipeline to GitHub Actions.

A mirror clone and push can transfer Git references but do not preserve the full PR collaboration history or reconstruct access settings. Choose that narrower route only when its scope satisfies the requirement.

### 2.10 Recover work without confusing history operations

Select a recovery operation by what should change: history, the index or the working files.

| Operation | Effect | Appropriate use |
| --- | --- | --- |
| `git revert` | Adds an inverse commit | Undo a shared change while retaining history |
| `git restore --source=REV -- PATH` | Restores selected file content | Recover a file without moving a branch |
| `git reset --soft` | Moves HEAD, retaining index and files | Rework local commits |
| `git reset --mixed` | Also resets the index | Keep file edits but unstage them |
| `git reset --hard` | Also replaces working content | Only when loss of local changes is intended |

With restore, `--staged` selects the index; without it, the default destination is the working tree. A hard reset can destroy local work. It is not a substitute for reviewing which content should be retained.

#### Worked example: rescue a lost commit

In a disposable lab, an accidental reset made a useful commit unreachable from the current branch.

```bash
git reflog
git worktree add -b rescue/feature ../feature-rescue <verified-sha>
```

**What to notice:** Reflog records local reference movements, which can reveal the lost commit. Verify its identity before creating the rescue checkout.

**Interpretation:** The new branch preserves a reference so the work can be inspected.

**Near miss:** Reflog is local history, not proof that every collaborator or remote retains the same record.

<details>
<summary><b>Mini drill:</b> If the bad commit was already shared, what is usually clearer for undoing its effect?</summary>

A reviewed revert commit.

</details>

Removing a file today does not remove older committed copies. For an exposed credential, revoke or rotate it first. If history cleanup is necessary, coordinate the rewrite, changed commit identities and affected clones. Old clones or forks can retain or reintroduce content. Neither a revert nor `.gitignore` erases prior revisions.

### Domain 2 self-check

Explain why a worktree is not a sandbox, why CODEOWNERS needs enforcement, why a migration needs permission verification, and why revert is not secret erasure. Then choose between restore, reset and revert for a file recovery, a local commit repair and an already-shared defect. State which data each operation preserves before using it.

---

## Domain 3: Build and release pipelines

**Exam weight: 35–40%**

This domain carries 35–40% of the blueprint. Learn to trace a change from a source revision through tests, package creation, approvals, deployment, observation and recovery. AI assistance can propose or repair automation, but the execution platform still determines what runs, under which identity, against which resources, and with which evidence.

Use one running design throughout this chapter: a checkout service, an internal client library, an Azure SQL database and separate test/production environments. The examples illustrate syntax and decisions. Commands that deploy require a disposable environment, an authenticated identity and suitable permissions; the examples have not been executed against a cloud subscription.

### 3.1 Packages and immutable releases

A package registry is the distribution contract for dependencies. A pipeline artifact is evidence or output from a particular run. Your application might restore a versioned client library from Azure Artifacts, build a binary, publish that binary as a pipeline artifact, and later deploy those same bytes. These are different operations even when every file is a ZIP archive.

Azure Artifacts combines private feeds, views and upstream sources. GitHub Packages keeps supported registries close to GitHub repositories and automation; registry permissions may be inherited from the repository or granular, depending on the registry. Its documented formats include npm, RubyGems, Maven/Gradle, NuGet and container registries. Verify the particular registry's authentication and permission model before assuming all package formats behave alike.

| Requirement | Useful mechanism | Reason |
| --- | --- | --- |
| Consume a shared library | Package registry/feed | Versioned dependency contract |
| Download a run's test report | Pipeline artifact | Evidence tied to that execution |
| Speed up dependency restore | Dependency cache | Reusable acceleration, rebuildable |
| Distribute a container | Container registry | Image identity and pull controls |

In Azure Artifacts, the default views are `@local`, `@prerelease` and `@release`. Publish to the base feed; the version appears in `@local`. Promote a validated version into a release view so consumers can choose a qualified subset. Promotion does not rebuild the package. Views are read-only consumption surfaces, and package demotion is unsupported. Renaming a suggested view does not change these responsibilities.

Upstream resolution has a defined order: directly published versions, versions already saved from an upstream, then configured upstream sources in their listed order. Saving a newly consumed upstream version needs Feed and Upstream Reader (Collaborator) or higher. A simple Feed Reader can consume versions already available without necessarily being able to save a new upstream dependency. Grant the pipeline's actual build identity the appropriate role; a human's feed membership is not its identity.

For compatibility, SemVer uses `MAJOR.MINOR.PATCH`: breaking API change, compatible addition, compatible fix. `2.4.0-rc.1` is a prerelease of `2.4.0`; `+build.82` is metadata and does not change version precedence. A declared public API makes those promises meaningful. CalVer encodes release time, for example a documented year/month scheme, and needs a separate compatibility/support policy.

Azure Artifacts packages are immutable. A deleted version number remains reserved. Publish a new version to correct a bad package instead of trying to replace its contents invisibly.

#### Worked example: promote the tested library

**Scenario:** A library build produces version `3.2.0-rc.2`. The team needs a validated prerelease for partner testing.

**Artifact/workflow:**

- Build from a recorded commit and publish the prerelease once.
- Restore that exact version into the integration test application.
- Retain the test evidence and promote the version to the intended view.
- Record the package identity, commit and pipeline run together.

**What to notice:** Promotion changes discoverability or qualification, not the bytes. The version is still a prerelease; putting it in a view does not change its semantic version string.

**Interpretation:** Use views to communicate validation stage and version numbers to communicate the package's release/compatibility identity. These two axes can be combined.

**Near miss:** Rebuilding after successful testing produces an artifact that those tests did not actually examine. Deleting and republishing the same version also conflicts with immutability.

<details>
<summary><b>Mini drill:</b> A public method loses a required parameter without a compatible overload. Which SemVer component changes?</summary>

The major component, because existing callers can break.

</details>

For pipeline identity, set an explicit Azure top-level `name` when a readable run label is useful:

```yaml
name: checkout_$(Date:yyyyMMdd).$(Rev:r)
```

This property belongs at pipeline level, not inside a stage or template. `$(Rev:r)` advances when the other naming components remain unchanged and resets when they change. A run label is not a dependency compatibility promise. Preserve the commit and immutable artifact identity even when using human-friendly names.

### 3.2 Testing and evidence gates

Start with the failure you want to detect. Unit tests isolate local logic; integration tests exercise boundaries such as database or service contracts; load tests expose behavior under concurrency and sustained traffic. Local checks provide fast feedback but do not replace centrally enforced validation. Tests with weak assertions can execute every line and still miss incorrect behavior.

Keep execution, publication and enforcement separate. A test runner executes tests. `PublishTestResults@2` publishes existing reports. A failing runner exit code or configured task failure establishes a gate. A production environment approval independently controls promotion. Publishing a report successfully does not mean the report contains only successful tests.

| Evidence | What it establishes | What it does not establish |
| --- | --- | --- |
| Unit test outcomes | Assertions for tested cases | Production capacity |
| Coverage report | Executed code paths | Assertion quality |
| Load-test metrics | Behavior under that load | Every production failure mode |
| Deployment health check | Observed target health | Correct authorization design |

`PublishTestResults@2` accepts JUnit, NUnit, VSTest, XUnit and CTest. Match `testResultsFormat` and `testResultsFiles` to the actual runner. The failure switches `failTaskOnFailedTests`, `failTaskOnFailureToPublishResults` and `failTaskOnMissingResultsFile` default to false; select deliberately. Missing evidence should fail when the report is required.

#### Worked example: failed tests must remain visible

**Scenario:** The repository's `test:ci` script executes tests and emits JUnit XML under `reports/`. The build must preserve that evidence even if the script fails.

```yaml
steps:
- script: npm ci
  displayName: Restore locked dependencies
- script: npm run test:ci
  displayName: Execute tests and generate JUnit
- task: PublishTestResults@2
  condition: succeededOrFailed()
  inputs:
    testResultsFormat: JUnit
    testResultsFiles: 'reports/*.xml'
    failTaskOnFailedTests: true
    failTaskOnMissingResultsFile: true
    failTaskOnFailureToPublishResults: true
```

**What to notice:** The script is a project prerequisite, not a built-in npm command. The publisher runs after success or failure, but not cancellation. Its glob points to the script's actual report directory.

**Interpretation:** Inspect the pipeline's Tests view, failed test details and run logs. Then fix the cause. An agent can retrieve the failure evidence, suggest a patch and repeat the test; the result still comes from the test runner.

**Near miss:** `continueOnError` or an equivalent success-masking setting can turn a mandatory gate into an informational check. Repeatedly retrying until green can hide flaky behavior.

<details>
<summary><b>Mini drill:</b> Tests executed, but the report directory changed. Why set <code>failTaskOnMissingResultsFile</code>?</summary>

Otherwise a report-publishing task can succeed while the expected evidence is absent.

</details>

Coverage publication is a separate task:

```yaml
- task: UseDotNet@2
  inputs:
    packageType: sdk
    version: '10.x'
- task: PublishCodeCoverageResults@2
  inputs:
    summaryFileLocation: '$(Build.SourcesDirectory)/reports/coverage.xml'
    pathToSources: '$(Build.SourcesDirectory)/src'
    failIfCoverageEmpty: true
```

The test tool must produce the coverage file first. The v2 publisher documents a Use .NET prerequisite; install a task-supported SDK before publishing even for non-.NET coverage. The example uses .NET 10 because .NET 8 and .NET 9 both reached end of support on November 10, 2026. `summaryFileLocation` selects the report; `pathToSources` helps map source files when reports omit absolute paths. `failIfCoverageEmpty` detects missing coverage, not coverage below a desired percentage. Enforce a team threshold through the supported coverage policy or test tooling. Review overall and changed-code coverage separately. The documented Azure Pipelines PR coverage experience is for Azure Repos; do not assume identical UI for every repository provider. Folder/file/source drilldowns help locate unexercised code.

An original Azure Load Testing configuration fragment can express two client-side quality limits:

```yaml
version: v0.1
testId: checkout-capacity
testType: JMX
testPlan: checkout.jmx
engineInstances: 1
failureCriteria:
  - avg(response_time_ms) > 600
  - percentage(error) > 2
```

These numbers are illustrative service targets, not Microsoft-recommended universal thresholds. A pipeline needs authentication to the load-testing resource, checked-in test inputs, and an invocation. Confirm test status and individual criteria in run logs. Fail criteria decide acceptability; automatic stop criteria limit an already unhealthy run. The current documentation distinguishes server-side criteria configured in the service from client-side criteria supported through CI configuration.

The required `testType` selector is `JMX` for JMeter, `Locust` for a Locust script, or `URL` for a requests JSON file. Match `testPlan` to that type; a plausible filename does not replace the explicit selector.

For AI-assisted gates, provide the requirement, repository layout, test framework, expected report format and permitted edits. Ask the assistant to explain how failure propagates. Restrict diagnostic MCP access to appropriate toolsets and read-only operations when no write is needed. The remote Azure DevOps MCP server supports `X-MCP-Readonly` and pipeline/testplan toolsets. Its pipeline status/log tools can provide evidence; naming a tool in a prompt does not authorize it to approve deployment.

Use this loop: obtain evidence, propose the smallest change, review the diff, run validation, inspect new evidence, then let platform policy decide promotion. Protect checks owned by environment/resource administrators from edits by a pipeline contributor. This keeps an agent-generated YAML patch from redefining its own acceptance rule.

### 3.3 Execution platforms and private networks

Repository hosting and pipeline execution are separate choices. A GitHub repository can use Azure Pipelines. Select the execution platform using governance, existing delivery assets, available integrations and team operations. Select its runner/agent infrastructure using the required network path, tools, isolation, cost and maintenance model.

An Azure Pipelines agent runs one job at a time. More installed agents do not automatically buy more concurrent jobs. The pool supplies workers; parallel-job entitlement and service limits bound schedulable concurrency. Before scaling machines, distinguish a queue caused by no matching worker from a queue caused by concurrency limits.

| Infrastructure | Best fit | Responsibility |
| --- | --- | --- |
| Microsoft-hosted Azure agents | Standard toolchains | Microsoft maintains images |
| GitHub-hosted Azure agents | Supported pay-as-you-go option | Check current availability/billing |
| Self-hosted agents | Custom tools or network access | You patch, isolate and clean |
| Managed DevOps Pools | Managed pool customization | Configure capacity/network design |
| VM Scale Sets agents | Existing autoscaled VM approach | Manage more infrastructure |

The newer GitHub-hosted infrastructure option for Azure Pipelines appears in current Azure agent documentation; do not confuse it with choosing GitHub Actions as the pipeline service. Avoid memorizing a static free-minute allowance or a hosted-image inventory: these change independently of the exam blueprint.

For GitHub self-hosted runners, `runs-on` labels and groups constrain routing. A machine that is online but lacks a required label cannot take the job. Docker container actions and service containers require Linux and Docker. Private dependencies require a reachable route and correct DNS/firewall configuration, not merely a runner label saying “private.”

#### Worked example: diagnose a queued private build

**Scenario:** A job targets `[self-hosted, linux, internal-api]` and stays queued.

**Workflow:**

- Verify an online idle runner matches every requested label and any group constraint.
- Check organization/repository access to that runner group and concurrency capacity.
- Check outbound access to the platform and runner service health.
- Once scheduled, test DNS, routing and authentication to the private dependency.

**What to notice:** Scheduling and runtime connectivity are different failure stages. Database credentials cannot fix an unmatched runner label.

**Interpretation:** Use queue state before reading application logs. If execution begins but package restore fails, investigate the network/credential path rather than adding more runners.

**Near miss:** Attaching a privileged persistent runner to untrusted pull-request code creates a trust boundary problem. Clean execution state and isolate workloads with different trust levels.

<details>
<summary><b>Mini drill:</b> Ten agents are idle but only one job runs concurrently. What would you do?</summary>

Check the platform's parallel-job entitlement and scheduling limits before provisioning an eleventh machine.

</details>

For Azure Linux self-hosting, the implementation sequence is: select supported agent/OS, install prerequisites, obtain narrow registration authorization, download/extract the package, run its configuration, register it to the pool, install/start its service under an appropriate account, then verify a small job. The current Services guidance uses the 4.x agent family. Registration identity, service operating-system identity and deployment cloud identity are distinct. A PAT that registers an agent does not grant an Azure resource role.

### 3.4 Triggers and job graphs

Read a pipeline as a graph. Events decide whether to create a run. Dependencies decide when a job becomes eligible. Conditions decide whether an eligible step/job/stage executes. Runner selection decides where it executes. Identity decides which external operations it can perform.

| Intent | Azure Pipelines | GitHub Actions |
| --- | --- | --- |
| Push trigger | `trigger` | `on: push` |
| Job dependency | `dependsOn` | `needs` |
| Worker selection | `pool` | `runs-on` |
| Conditional execution | `condition` | `if` |
| Reusable structure | `template` / `extends` | `workflow_call` |

In Azure Repos, implement PR validation through the target branch's build-validation policy. A YAML `pr` block is used for supported other repository providers, including GitHub; it is not the Azure Repos PR control. For GitHub-backed Azure Pipelines, authorize the Azure Pipelines integration for the intended repository and verify event delivery and status checks. If a commit is visible but CI does not start, inspect integration authorization, subscriptions, trigger filters and YAML path.

For GitHub Actions, `pull_request` branch filters match the target/base branch. If branch and path filters are both configured, both must match. Path filtering can make a required workflow absent, leaving a required check waiting; design required checks so mergeable changes receive an outcome. A workflow processing a trusted base context must not blindly execute untrusted pull-request content with secrets.

#### Worked example: a two-job GitHub CI graph

**Scenario:** The project has `npm test` and `npm run build` scripts. Build should run only after tests pass.

```yaml
name: checkout-ci
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
permissions:
  contents: read
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: npm ci
      - run: npm test
  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-artifact@v7
        with:
          name: checkout-build
          path: dist/
          retention-days: 14
```

**What to notice:** Jobs have independent workspaces, so checkout and dependency restoration occur in each. `needs: test` establishes the edge. `contents: read` is enough for this example's repository checkout, while artifact upload is handled through the platform's artifact mechanism.

**Interpretation:** If tests fail, build does not run under the normal dependency condition. If a later deployment job needs these files, download the artifact; do not assume a prior job's local directory survives into it. The project should pin its intended runtime/toolchain. Action major versions shown are readable examples verified in current docs; production policy may require a workflow lockfile or reviewed full commit SHAs.

**Near miss:** Moving `build` below `test` in a file does not create a dependency. Adding `needs` does.

<details>
<summary><b>Mini drill:</b> Build also needs security scanning. What would you do?</summary>

Declare `needs: [test, security]` and ensure neither required job masks failures.

</details>

Azure YAML has three commonly confused evaluation forms: `${{ }}` for compile-time expressions with parameters/static variables, `$[ ]` for runtime expressions, and `$(name)` for variable macro substitution. A value produced during a job is not available to decide an earlier compile-time expansion. Use output variables and declared dependency context for cross-job data.

An Azure production condition commonly combines success with the intended branch:

```yaml
dependsOn: Build
condition: and(succeeded(), eq(variables['Build.SourceBranch'],
  'refs/heads/main'))
```

A custom condition replaces the default. Include success explicitly when required. `succeededOrFailed()` retains diagnostics after a failure but not cancellation; `always()` can run after cancellation too. Neither should accidentally authorize a production deployment after its tests failed.

When asking Copilot to author YAML, specify the platform, repository provider, trust boundary, runtime, triggers, outputs and failure behavior. Compare its proposal with the relevant schema. AI assistance does not make Azure `pool` valid inside a GitHub job or turn GitHub `needs` into an Azure key.

### 3.5 Reuse and protected environments

Reuse structure and configuration deliberately. Azure include templates insert common content; `extends` templates define an allowed structure. Parameters let callers choose approved variation. Variable groups share values across pipelines, and secret variables are protected resources requiring appropriate authorization. Nonsecret variable access does not inherit the same secret-resource checks.

Task groups are a Classic pipeline feature. Use YAML templates for YAML pipelines. A variable group is not a substitute for a task template: values and execution structure are separate concerns.

A GitHub reusable workflow lives directly in `.github/workflows` and declares `on: workflow_call`. The caller invokes it with job-level `uses`, not as a normal step. Define typed inputs and explicit secrets. An environment belongs on the called workflow's deployment job. The calling job cannot set `environment` itself, and the caller must still pass secrets by name or with `secrets: inherit`. A secret the caller forgets arrives as an empty string, so mark it `required: true` under `on.workflow_call.secrets` to make the run fail instead.

#### Worked example: parameterized Azure steps

**Scenario:** Several services need the same test-and-report sequence, but scripts differ.

```yaml
# templates/check.yml
parameters:
- name: testCommand
  type: string
  default: npm test
steps:
- script: ${{ parameters.testCommand }}

# azure-pipelines.yml (steps fragment)
steps:
- template: templates/check.yml
  parameters:
    testCommand: npm run test:ci
```

**What to notice:** This illustrates inclusion and compile-time substitution. It intentionally permits a command string and is therefore not a security boundary by itself. A governance template should constrain allowable operations and be protected against unauthorized changes.

**Interpretation:** Use inclusion for maintained reuse and an appropriately constrained `extends` contract when enforcing structure. Protect the template source and use required-template checks where applicable.

**Near miss:** A template that accepts any arbitrary script cannot truthfully promise that callers run only approved tasks.

<details>
<summary><b>Mini drill:</b> Which mechanism shares a connection string, and which shares three test steps?</summary>

A protected configuration/secret source shares values; a template shares the steps.

</details>

Azure environment/resource owners configure approvals and checks outside the pipeline YAML. Checks can protect environments, service connections, repositories, variable groups, secure files and agent pools. Before a stage consumes its resources, applicable checks must succeed. A contributor editing YAML does not thereby own the resource's approval policy.

The categories execute in this order:

- Static checks: branch control, required template and evaluate artifact.
- Pre-check approvals.
- Dynamic checks: approval, Azure Function, REST API, business hours and Azure Monitor alert queries.
- Post-check approvals.
- Exclusive lock.

Use an exclusive lock to control concurrent access to a protected deployment target. `lockBehavior: runLatest`, the default, lets only the latest waiting run proceed; `sequential` preserves serial execution of waiting runs. These are rollout decisions, not substitute test gates. A rejected approval or unsuccessful check prevents the protected stage from proceeding. Service connections cannot be selected through a variable in this check model; use the supported literal/template design.

### 3.6 GitHub Agentic Workflows

A conventional workflow executes explicit steps. An agentic workflow gives an AI engine bounded tools and a natural-language task inside GitHub Actions. Use it for context-dependent work such as diagnosing failures or preparing maintenance proposals, while keeping deterministic tests and permissions as independent controls.

The authoring file is Markdown in `.github/workflows` with YAML frontmatter. The CLI compiles it into a corresponding `.lock.yml`. Commit both. Review the generated jobs, permissions, triggers, tool access and output handlers. Frontmatter/configuration changes require compilation; current compiler documentation distinguishes the instruction body loaded at runtime, so also review instruction-only changes rather than treating the compiled file as the whole policy.

#### Worked example: bounded triage report

**Scenario:** An organization repository wants a daily report about open operational issues. Its Copilot billing policy permits organization-billed CLI requests.

```markdown
---
on:
  workflow_dispatch:
permissions:
  contents: read
  issues: read
  copilot-requests: write
engine: copilot
tools:
  github:
    toolsets: [issues]
safe-outputs:
  create-issue:
    max: 1
timeout-minutes: 15
---
Review open operational issues and summarize recurring failure themes.
Create at most one report issue. Cite the issues supporting each finding.
Do not claim that a failure is repaired without passing test evidence.
```

This is the whole Markdown workflow file: YAML frontmatter, then the instructions. Configure the trigger schedule separately when a scheduled run is desired; this example uses manual dispatch for controlled evaluation.

```bash
gh extension install github/gh-aw
gh aw compile
```

**What to notice:** `permissions`, the engine's authentication, toolsets, safe outputs and timeout are distinct controls. The default agent path is read-only; the bounded write is processed by a separate safe-output job. `max: 1` limits this output type; it does not constrain arbitrary custom jobs that an author separately adds.

**Interpretation:** First inspect the compiled workflow, then run it on a test repository and review the actual output. Keep evidence-based acceptance criteria. A report issue is a proposal for engineering work, not proof that the service has recovered.

**Near miss:** Granting direct repository write privileges and merely writing “do not change code” in instructions removes the useful separation between reasoning and bounded output.

<details>
<summary><b>Mini drill:</b> An organization-billed run cannot access Copilot. What would you do?</summary>

Check the organization's Copilot policy and `copilot-requests: write`, not Azure RBAC. For personal repositories or other engines, use the documented engine authentication, such as `COPILOT_GITHUB_TOKEN` where applicable.

</details>

Security controls include tool restrictions, sandbox/network boundaries, scoped identities and output handling. Safe-output sanitization is defense in depth, not a guarantee that generated prose or patches are correct. Review any custom tool or job because it may have independent credentials. Never expose credentials to the agent through a broad workflow `env` block merely for convenience.

**Version caveat:** `gh-aw` changes quickly. Keep the compiler version with the workflow and review the generated file when you upgrade. Releases from 0.83.3 up to, but not including, 0.85.4 were retired after a security advisory, so use 0.85.4 or later. The example is an original authoring pattern and has not been run in your account.

### 3.7 Progressive deployment and recovery

Deployment changes running software or infrastructure. Release exposes behavior to users. A feature can be deployed behind a disabled flag and released later. Separate these decisions to reduce the size and reversibility of each change.

| Pattern | Main decision | Tradeoff |
| --- | --- | --- |
| Blue-green | Switch between complete environments | Spare capacity and state compatibility |
| Canary | Expand exposure after observed health | Representative traffic and observation time |
| Ring | Roll through defined cohorts | Cohort selection and access control |
| Rolling | Replace instances in batches | Mixed versions must interoperate |
| Feature flag | Toggle/target runtime behavior | Flag debt and refresh behavior |
| A/B experiment | Compare outcome variants | Valid measurement and assignment |

Progressive exposure combines small changes, health checks and explicit stop criteria. A canary checks operational safety for limited exposure; an A/B experiment evaluates outcomes across variants. Both may route traffic, but a business conversion result does not replace reliability checks.

Azure deployment jobs support `runOnce`, `rolling` and `canary`. Their lifecycle hooks are `preDeploy`, `deploy`, `routeTraffic`, `postRouteTraffic` and `on` success/failure handlers. `rolling` uses `maxParallel`; canary uses `increments` and iterates through exposure steps. The built-in rolling strategy described for deployment jobs targets VM resources; do not assume it is the same mechanism as an orchestrator's container rollout.

#### Worked example: stage a web application safely

**Scenario:** An App Service application has staging and production slots in a supported plan, with a shared database.

**Workflow:**

- Apply a reviewed additive database change if the new application requires it.
- Deploy the already-tested artifact into staging.
- Verify configuration, warm-up, health endpoints and representative transactions.
- Inspect swap settings and swap staging into production.
- Observe error rate, latency and business health before widening exposure.
- If recovery is needed, decide whether swapping back is safe for the current schema/data.

**What to notice:** Deployment slots are separate live applications. During swap preparation, target settings are applied to the source where appropriate; production remains the target. Managed identities, custom domains, scaling and VNet integration are examples of settings that do not move with application content. App settings/connection strings can be marked slot-specific. Review the exact swap list and overrides instead of assuming every setting swaps.

**Interpretation:** Slots reduce cutover disruption and preserve a route back to old application content. They do not roll back a shared database, and long-running processes need fault-tolerant behavior when instances recycle. The documented slot capability requires a supported Standard, Premium or Isolated plan.

**Near miss:** A warmed process that returns an HTTP response is not sufficient proof of a successful checkout transaction. Add meaningful application health checks.

<details>
<summary><b>Mini drill:</b> A schema migration dropped a column used by the previous version. Why can a swap-back fail?</summary>

The old application still expects data/schema that no longer exists.

</details>

Implement feature flags through the supported application library and App Configuration. The Feature manager controls enabled state, audiences and conditions. Targeting can include/exclude users/groups and percentages. Flags are represented as key-values with the `.appconfig.featureflag/` prefix. In .NET, documented built-in filters include `PercentageFilter`, `TimeWindowFilter`, `ContextualTargetingFilter` and `TargetingFilter`; choose based on random percentage, time or stable audience context, and test the application's refresh behavior.

Dependency deployment order is a graph too. Infrastructure readiness precedes consumers; a compatible schema expansion can precede application adoption; destructive contraction waits until old consumers are retired. Encode order using `dependsOn` or `needs` and verify readiness with an appropriate probe. A command returning success does not establish that a downstream service is ready to serve traffic.

For load-balanced instances, configure a meaningful health probe, with the right protocol, port and application path. Azure Load Balancer supports TCP, HTTP and HTTPS probes according to SKU. Failed probes stop new inbound connections to the unhealthy backend; they do not automatically terminate existing flows or block outbound traffic. During a rolling replacement, make an instance unavailable for new work, allow suitable draining, replace it, and restore routing only after readiness checks pass. Application Gateway's connection-draining setting preserves existing connections to deregistering backends for a configured interval. Probe health, application readiness and draining are related controls with different jobs. A successful TCP connection proves less about application dependencies than an application-aware readiness endpoint.

For an urgent hotfix, identify the deployed baseline, keep the change small, run essential tests, retain independent approval, deploy through an expedited but documented path and reconcile the fix into ongoing development. Record the incident/change relationship. Recovery choices include rollback, a forward fix, traffic reversal or flag disablement; choose according to current state and compatibility. Stop expansion when health degrades, even when every deployment command has succeeded.

### 3.8 Application artifacts and database changes

Choose the artifact that matches the runtime, then preserve its identity. A container deployment should identify the intended image digest; a binary release should use the tested package; a script should be versioned and reviewed with its inputs. Authentication, validation and recovery remain necessary in every case.

An Azure deployment job records deployment history against an environment/resource. It does not automatically clone the source repository. Include `checkout: self` if deployment scripts are needed, or explicitly download the required artifact. Do not accidentally deploy a new build created during deployment instead of the verified output.

```yaml
jobs:
- deployment: DeployCheckout
  environment: checkout-test
  pool:
    vmImage: ubuntu-latest
  strategy:
    runOnce:
      deploy:
        steps:
        - checkout: self
        - download: current
          artifact: checkout-build
        - script: ./scripts/deploy-tested-build.sh
```

This is a structure example: the environment, published artifact and project script must exist, and the script must receive an appropriately scoped runtime identity. Its presence in YAML does not configure a cloud service connection automatically.

The script must eventually call a concrete deployment operation. These independent Bash fragments illustrate three artifact-to-target contracts; select one for the target instead of running all three against an unspecified environment:

```bash
# Existing App Service app; app.zip is the tested deployable package.
az webapp deploy --resource-group rg-checkout-lab \
  --name checkout-lab --src-path app.zip --type zip

# Existing Container App; IMAGE_REF contains the approved image digest.
az containerapp update --resource-group rg-checkout-lab \
  --name checkout-lab --image "$IMAGE_REF"

# Installed SqlPackage; SQL_CONNECTION uses an approved identity method.
SqlPackage /Action:Publish /SourceFile:checkout.dacpac \
  /TargetConnectionString:"$SQL_CONNECTION"
```

Before the first operation, authenticate the CLI and verify target permissions and deployment endpoint access. Before the second, configure registry pull authorization and set `IMAGE_REF` to the actual immutable registry/image reference. Before the third, supply the target connection and appropriate database permissions through the deployment identity; do not echo connection material. `--src-path` selects a local package, `--image` selects a registry artifact, and `/SourceFile` selects a schema artifact. Follow each operation with the relevant deployment-status and application/database validation. A nonzero tool exit must propagate into the pipeline failure result.

SQL projects can build a `.dacpac` containing the database model. `SqlPackage Publish` applies a source DACPAC to a target database. `Extract` creates a DACPAC from a database. `Import` and `Export` use BACPAC packages for portability. Understand the operation before selecting a task: a schema deployment is different from copying a whole data-bearing database.

#### Worked example: compatibility before speed

**Scenario:** The new checkout service writes an optional `DeliveryNote` field.

**Artifact/workflow:** First add a nullable column, deploy application code that tolerates its absence during transition where required, then verify new and old instances against the shared schema. Remove legacy behavior only after the rollback window and old consumers are gone. This is an original compatibility design, not an automatic behavior supplied by a DACPAC.

**What to notice:** The reviewed schema plan, application version and recovery point are separate artifacts. Examine generated deployment operations for destructive changes and test them against representative nonproduction data.

**Interpretation:** A backward-compatible expansion allows a rolling application deployment and a more practical rollback. Retain backups/recovery procedures appropriate to the data service.

**Near miss:** Rerunning an old application deployment cannot reconstruct data that a destructive migration already removed.

<details>
<summary><b>Mini drill:</b> Which SqlPackage operation applies the schema from a DACPAC, and which creates a DACPAC from a database?</summary>

`Publish` applies it. `Extract` creates one.

</details>

### 3.9 Infrastructure and machine configuration

Infrastructure as code records desired infrastructure in reviewable files and deploys through repeatable automation. Bicep is a declarative language for Azure Resource Manager. It supports modules, parameters and resource dependencies without requiring you to hand-maintain the equivalent ARM JSON. Prefer a small reusable module and environment-specific parameters to duplicated unreviewed portal changes.

Provisioning a VM and configuring its guest operating system are different layers. Bicep can establish the resource. Machine Configuration can audit or enforce OS/application/environment settings on supported Azure and Arc machines. Azure Policy can assign configurations at scale; a policy definition is not itself the configuration assignment or the observed compliance result.

#### Worked example: inspect infrastructure before deployment

**Scenario:** A reviewed Bicep module changes a resource in a disposable resource group.

```bash
az bicep build --file main.bicep
az deployment group what-if --resource-group rg-checkout-lab \
  --template-file main.bicep --parameters storageName=staz401example123
```

Supply a valid unique storage name and an existing lab resource group. This preview requires authentication and permissions; it is not an offline no-permission check. The Bicep source might start with:

```bicep
param location string = resourceGroup().location
param storageName string

resource store 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: storageName
  location: location
  kind: 'StorageV2'
  sku: {
    name: 'Standard_LRS'
  }
}
```

**What to notice:** The resource API version is explicit. `what-if` predicts changes without applying them, but by default it needs the same authorization as the deployment itself. Recent Azure CLI and PowerShell versions add a `ProviderNoRbac` validation level that checks only read access. Review the target scope and resource changes rather than approving based only on command success.

**Interpretation:** Compile, validate/preview, review, approve, deploy and inspect actual state. Treat the preview as evidence with limitations: unresolved values, nested links and concurrent changes can affect what it can predict. Do not confuse it with a full integration test.

**Near miss:** A VM resource can be deployed successfully while its guest remains misconfigured. A provisioning template's existence does not prove ongoing compliance.

<details>
<summary><b>Mini drill:</b> Drift must be corrected after someone changes an OS setting. Which Machine Configuration mode fits?</summary>

Apply and Autocorrect, with the correct assignment and permissions.

</details>

| Machine Configuration mode | Behavior | Use case |
| --- | --- | --- |
| Audit | Observes machine state | Assess before enforcement |
| Apply and Monitor | Applies then reports changes | Controlled initial configuration |
| Apply and Autocorrect | Applies and corrects drift | Maintain enforced baseline |

Inspect Guest assignments for per-setting results and policy compliance details for the linked evaluation. The current service lists a limit of 50 guest assignments per machine and distinguishes supported machine/OS types. Since November 2026, configurations that rely on PowerShell no longer run on some older Linux distributions with new agent versions; check the current support table before deploying a baseline. The guide teaches the decision and workflow rather than attempting to freeze an entire operating-system support matrix.

### 3.10 Pipeline health optimization and retention

Improve the measured bottleneck. Queue time suggests capacity/routing issues; long dependency restore suggests networking or caching; test duration suggests sharding or test design; deployment wait can be an intentional approval. Shortening a necessary observation window may reduce elapsed time while increasing production risk.

Azure pipeline Analytics exposes pass-rate and duration trends. Drill into failure trends, top failing tasks and their runs; use the test-failures report for unstable tests. Filter by a consistent branch and time interval when comparing changes. A latest green run can conceal a worsening trend or repeated retries.

| Symptom | Investigate first | Useful intervention |
| --- | --- | --- |
| Long queue, short execution | Matching workers and job limits | Adjust capacity/scheduling |
| Repeated dependency downloads | Cache keys and restore timing | Cache by lockfile/toolchain |
| One slow test shard | Test distribution and dependencies | Rebalance independent work |
| Intermittent test failure | Timing, isolation, external services | Repair cause; track ownership |
| High cost despite fast runs | Total job minutes and idle capacity | Reduce wasteful fan-out |

Use a dependency cache only for files that a job can regenerate or download if absent. Use artifacts to retain outputs, transfer between jobs or preserve evidence. Cache contents are untrusted and must not contain secrets. Branch/event rules affect cache access; review trust boundaries before sharing caches with untrusted runs.

For fan-out, matrix tests can reduce wall time while increasing total compute. Apply appropriate concurrency limits and cancellation policy. Cancel obsolete CI work when it is safe to do so, but do not assume canceling an active production deployment leaves the system consistent. Measure reliability and cost alongside latency.

#### Worked example: preserve a rollback window

**Scenario:** Production needs a month's rollback evidence, but ordinary pull-request reports are useful for only a week. These are illustrative business requirements.

**Artifact/workflow:** Configure project-level Azure pipeline retention for ordinary runs; retain/protect release runs and their artifacts as required; set a separate feed retention policy for disposable package candidates. In GitHub artifact upload, `retention-days` may shorten retention but cannot exceed the governing repository/organization/enterprise limit.

**What to notice:** Run retention, package retention and cache eviction are different controls. Azure pipeline retention is configured in project settings, not as a per-pipeline rule; a retention lease can keep an individual run longer. A package promoted to a view is exempt from feed retention. Azure Artifacts deletes an eligible unpromoted version only when both its version-count and recent-download criteria apply.

**Interpretation:** Retain the deployed artifact, source identity, test/approval evidence and recovery instructions as one usable release record. Ensure the recovery procedure can still retrieve every required dependency.

**Near miss:** A surviving Git tag cannot recreate an expired binary if the build depended on unavailable mutable inputs. A cache is not durable release storage.

<details>
<summary><b>Mini drill:</b> A package was accidentally deleted yesterday. What would you do?</summary>

Azure Artifacts ordinarily retains deleted versions in its Recycle Bin for 30 days, allowing recovery before permanent deletion. The version number remains reserved even after permanent removal.

</details>

### Domain 3 self-check

Explain these without relying on a memorized diagram:

- Why are a package, an artifact and a cache different? They serve dependency distribution, run-output retention and regenerable acceleration.
- Where does Azure Repos PR validation live? In the target branch's build-validation policy.
- Why publish failed test results? They are evidence needed to diagnose failure; publication must not erase the failure outcome.
- Who owns an environment approval? The protected resource owner controls the check separately from YAML authoring.
- What does `needs` or `dependsOn` add? A dependency edge; file order alone is insufficient.
- Which files implement an agentic workflow? Markdown/frontmatter source and its compiled `.lock.yml`, with separate tool/output controls.
- Why can a rollback fail? External state or incompatible schema may have changed after deployment.
- What proves a pipeline optimization worked? Comparable cost, duration and reliability measurements, not just one faster execution.

---

## Domain 4: Security and compliance

**Exam weight: 15–20%**

Security decisions begin with four separate questions: who is acting, how that identity authenticates, which operations it may perform, and which execution context may use it. A pipeline can authenticate successfully yet lack permission to read a secret. A user can have an administrator role yet lack a product access level. An AI assistant can propose valid YAML that exposes credentials to untrusted code. Diagnose the boundary that failed before adding privileges.

This domain accounts for 15–20% of AZ-401. Study the controls as a connected delivery system: identity, permissions, protected resources, secret handling, scanning, and evidence. Dated changes that affect this domain are collected in [Dates and recent changes](#dates-and-recent-changes).

### 4.1 Identity selection and lifetime

An Entra application registration defines an application; its service principal represents that application in a particular tenant. Use the correct identifier for the operation: the application/client ID identifies the application during authentication, while a service-principal object ID identifies the tenant object when assigning access.

A managed identity is a special service principal whose credentials Azure maintains. It does not have the application object associated with an ordinary app registration. This removes application-managed credential rotation, but permissions still need deliberate assignment.

| Requirement | Suitable identity | Reason to choose it |
| --- | --- | --- |
| Identity belongs to one Azure resource | System-assigned managed identity | Creation and deletion follow that resource |
| Identity must survive resource replacement | User-assigned managed identity | Independent lifecycle; may attach to multiple resources |
| Portable application or external automation | Service principal | Can use federation, a certificate, or a client secret |

Prefer managed identity for a supported Azure-hosted workload. Prefer federation for an external workload when its identity provider and the target platform support it. Certificate and secret authentication remain alternatives when federation is unavailable; they add credential storage and renewal responsibilities.

Consider a deployment that replaces a web application. Deleting its system-assigned identity also removes that identity; the new application receives a different principal. A separately managed user-assigned identity can preserve the principal, but the replacement application must still attach it. Neither identity automatically receives Contributor access.

For an identity calling Azure DevOps, also verify the organization's Entra tenant association, identity membership, access level, and DevOps permissions. Azure resource RBAC and Azure DevOps authorization solve different access problems.

### 4.2 GitHub authentication

Select credentials by the automation's scope and lifetime. `GITHUB_TOKEN` is a GitHub App installation access token created for each workflow job and limited to the repository containing that workflow. It is available through `github.token`; its lifetime is bounded by job and runner rules, so avoid assuming every token lives for exactly 24 hours.

| Automation need | Credential | Boundary to retain |
| --- | --- | --- |
| Operate inside the workflow repository | `GITHUB_TOKEN` | Explicit workflow/job permissions |
| Durable service across approved repositories | GitHub App installation token | App permissions and installation repository selection |
| Short personal script or API experiment | Fine-grained PAT where supported | User access, selected repositories, expiry |

A GitHub App begins without selected permissions. Configure only the repository, organization, or other permissions the integration requires. For an app acting on behalf of a user, the user's access further limits what the app can do. Installation credentials support an organizational integration that can continue when its original installer leaves. A PAT remains associated with its owner.

A release job that only reads source needs `contents: read`; writing issues requires the appropriate issue permission. Raising a repository token's permission level does not give it unrestricted access to other repositories.

Current event behavior matters when automation creates more work. `workflow_dispatch` and `repository_dispatch` can start runs when triggered with `GITHUB_TOKEN`. The `pull_request` activities `opened`, `synchronize`, and `reopened` can create runs requiring approval. A token-authenticated push does not trigger another push workflow. Diagnose this event rule before replacing a token with a broader PAT.

### 4.3 Secretless federation

Workload identity federation exchanges a trusted external assertion for an Azure access token. Configure the identity, its federated trust, and its target permissions separately. The trust checks the assertion's issuer, subject, and audience; Azure RBAC determines what the resulting identity can do.

For GitHub Actions, create the federated credential on an Entra application or user-assigned managed identity. Restrict the trusted context to the intended repository and branch or environment. The Azure Login action uses `client-id`, `tenant-id`, and `subscription-id`; these identifiers select the identity and subscription. They are not an Azure password. The Azure exchange audience is `api://AzureADTokenExchange`.

#### Worked example: a production identity exchange

**Scenario:** A deployment should authenticate only from the production environment without a stored client secret. Configure the environment's reviewers and deployment restrictions before using this original workflow fragment:

```yaml
name: Inspect production identity
on:
  workflow_dispatch:
permissions:
  contents: read
  id-token: write
jobs:
  verify:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: azure/login@v3
        with:
          client-id: ${{ secrets.AZURE_CLIENT_ID }}
          tenant-id: ${{ secrets.AZURE_TENANT_ID }}
          subscription-id: ${{ secrets.AZURE_SUBSCRIPTION_ID }}
      - run: az account show --query name --output tsv
```

**What to notice:** `id-token: write` allows the job to request an OIDC assertion. The production environment changes the trusted job context. For controlled production consumption, fix the action to a reviewed commit with a workflow lockfile or a full commit SHA, and maintain its updates.

**Interpretation:** Entra accepts the assertion only when its claims match the configured credential. A successful login proves authentication; a later deployment or secret read still needs authorization.

**Near miss:** `id-token: write` grants no Azure resource write access. Setting it cannot repair a missing Key Vault data role.

<details>
<summary><b>Mini drill:</b> Login succeeds but deployment receives an authorization error. What would you do?</summary>

Check the target scope and Azure role assignment before changing the federation subject.

</details>

Do not copy a memorized subject into every credential. GitHub repositories created, renamed, or transferred after July 15, 2026 use an immutable default subject containing owner and repository IDs. Earlier repositories retain the old format unless opting in. A branch form is:

```text
repo:OWNER@OWNER-ID/REPO@REPO-ID:ref:refs/heads/BRANCH
```

Environment-based jobs use the environment context. Match the actual emitted subject, including its identity format. This immutable-subject rollout does not apply to GitHub Enterprise Server.

For Azure Pipelines, use an Azure Resource Manager service connection with workload identity federation and an app registration or managed identity. Applicable public-cloud, single-tenant connections now use the Entra issuer by default; the older Azure DevOps issuer retires July 1, 2027. Use the values supplied by the current service-connection setup flow rather than a historical issuer template.

### 4.4 Service connections and personal access tokens

Create an Azure Pipelines connection in **Project settings > Service connections**. Its name is the value used by task inputs such as `azureSubscription`; that input does not ask for a subscription GUID. Authorize each consuming pipeline, review **Usage history**, and use **Approvals and checks** to govern access to the resource.

#### Worked example: verification succeeds, execution fails

**Scenario:** An administrator verifies a connection called `production-arm`. A newly created YAML pipeline cannot use it.

```yaml
- task: AzureKeyVault@2
  inputs:
    azureSubscription: production-arm
    KeyVaultName: release-vault
    SecretsFilter: package-token
```

**What to notice:** The external credential can be valid while this particular pipeline lacks permission to use the connection.

**Interpretation:** Inspect pipeline authorization, protected-resource checks, and connection state. Expand Azure privileges only if evidence identifies a target authorization problem.

**Near miss:** Granting every pipeline access or granting subscription Owner hides the actual missing boundary and expands exposure.

<details>
<summary><b>Mini drill:</b> A rarely used pipeline fails after months of inactivity. What would you do?</summary>

Check whether its connection was disabled and inspect the audit event before recreating credentials.

</details>

Azure Pipelines may disable a connection unused for 100 days. Administrators can enable it after confirming its purpose; this is possible inactivity handling, not a universal credential lifetime.

An Azure DevOps PAT is a user credential and cannot exceed its owner's access. Use Entra authentication for supported automation. Where a tool requires a PAT, select one organization, minimum scopes, and a short lifetime. PAT-based self-hosted agent registration uses **Agent Pools (Read & manage)**; that registration credential does not authorize deployment to Azure. Existing global PATs stop working January 27, 2027, so designs should use organization-scoped tokens or Entra authentication.

### 4.5 Permissions and feature access

Azure DevOps access levels control feature availability; permissions control actions. An administrator group cannot compensate for a missing feature entitlement, and paying for a feature does not grant every operation.

| Azure DevOps control | Purpose | Typical selection |
| --- | --- | --- |
| Access level | Available product features | Basic, Basic + Test Plans, Stakeholder |
| Security group | Common permission assignments | Readers, Contributors, Project Administrators |
| Object permission or role | Access to a particular resource | Repository, pipeline, connection, or team scope |

Basic + Test Plans includes Test Plans capabilities. Stakeholder provides limited feature access. Inspect organization/collection, project, and object permissions when a user cannot perform an action. Team administrator is a role for managing the team's tools, not general administration of the organization.

GitHub organization repository roles have different boundaries. **Read** supports viewing and discussion; **Triage** supports managing issues and pull requests without pushing code; **Write** supports code contribution; **Maintain** supports repository management without all sensitive actions; **Admin** manages access and sensitive settings. Organization owners and base permissions also affect effective access.

For a support analyst who manages issue queues, Triage is a better starting point than Write. For a tester who needs full Azure Test Plans, examine both access level and permissions. Current Azure DevOps documentation restricts public projects from February 2027 and starts converting inactive ones to private in March 2027; do not build new access assumptions around older public-project exceptions.

### 4.6 Projects and teams

An Azure DevOps project groups work, repositories, pipelines, and related services. Creation requires Project Collection Administrators membership or the collection-level **Create new projects** permission. Choose the source-control type and work-item process deliberately.

A project starts with a default team. Additional teams receive configurable boards and backlogs, sprint planning and capacity, dashboards and alerts, and favorites. Project Administrators create teams. Team administrators or Project Administrators maintain members and team settings. In **Project settings > Teams**, create the team, assign an administrator, and configure its area and iteration paths.

For example, two delivery teams may share one project but use different areas and sprint selections. Check each team's backlog after configuration: a membership list alone does not establish the intended work view. Azure DevOps teams are separate from Microsoft Teams collaboration channels.

GitHub Projects uses project-specific **Read**, **Write**, and **Admin** roles. An organization project's base role can also be **No access**. Admin includes collaborator management. Configure access in the project's **Settings > Manage access** and visibility separately.

A project grants access to the planning surface, not to all repositories represented on it. Making a GitHub project public does not expose private-repository items to viewers without repository access. When a stakeholder sees an inaccessible item, check repository permissions before making the entire project more permissive.

### 4.7 Key Vault integration

Key Vault centralizes sensitive values, but a pipeline still needs both data access and network reachability. In RBAC mode, **Key Vault Secrets User** permits reading secret contents. In access-policy mode, the integration needs secret **Get** and **List**. Subscription Reader or Key Vault Contributor alone does not establish secret-reading permission.

| Integration | What it selects | Important behavior |
| --- | --- | --- |
| `AzureKeyVault@2` | Vault and secret names | Creates variables for fetched values |
| Linked variable group | Selected Key Vault secret names | Reads current values at runtime |
| GitHub OIDC plus Azure CLI | Authenticated secret request | Mask retrieved values before later use |

#### Worked example: a narrowly exposed package token

**Scenario:** Only the publishing step needs a package credential. The agent can reach the vault, and `release-arm` has secret-read authorization.

```yaml
- task: AzureKeyVault@2
  inputs:
    azureSubscription: release-arm
    KeyVaultName: release-vault
    SecretsFilter: package-token
    RunAsPreJob: false
- bash: ./publish-package.sh
  env:
    PACKAGE_TOKEN: $(package-token)
```

**What to notice:** `SecretsFilter` selects one name instead of its default `*`. `RunAsPreJob` defaults to `false`; making it `true` exposes fetched values throughout the job.

**Interpretation:** The publishing program receives an environment variable. The example does not print or publish the credential.

**Near miss:** A successful vault lookup followed by uploading a file containing the value is still a leak, even if console masking works.

<details>
<summary><b>Mini drill:</b> A linked variable group sees a rotated value but misses a newly created secret. What would you do?</summary>

Existing values refresh automatically; update the group's selected name mapping.

</details>

A linked variable group maps **secrets**, not key or certificate objects. For GitHub, authenticate with OIDC, retrieve through `az keyvault secret show --query value -o tsv`, register the value with `::add-mask::`, and pass it only to the necessary process. Masking must precede later diagnostics.

Private-vault troubleshooting must identify the caller. Azure DevOps variable-group setup and a task running on a self-hosted agent follow different network paths. Current variable-group documentation restricts RBAC-backed private-endpoint integration; a direct agent task can use the agent's permitted network path. Do not assume that allowing the agent also permits the service's lookup.

### 4.8 Secret key and certificate lifecycle

Choose the object type by its job. A **key** supports cryptographic operations. A **secret** holds a sensitive value, such as a password. A **certificate** adds certificate lifecycle management and renewal support, with related key and secret objects. Managed HSM supports HSM-backed keys; it is not a general substitute for a vault containing secrets and certificates.

A versioned reference selects one object version. A reference without the version retrieves the latest version. Pin a version when a consumer requires a known signing or release configuration; use a versionless reference where the consumer is designed to adopt rotation. Test rollover rather than assuming every application refreshes immediately.

| Role or protection | What it provides | What it does not imply |
| --- | --- | --- |
| Key Vault Contributor | Resource management | Reading stored secret values |
| Key Vault Reader | Metadata visibility | Access to sensitive contents |
| Key Vault Secrets User | Secret-content access | General vault administration |

Starting with API version **2026-02-01**, newly created vaults default to RBAC. Existing vaults keep the model they already use, so check a vault before applying instructions for either one. Management API versions before 2026-02-01 retire on February 27, 2027.

New vaults have soft-delete enabled. The retention interval is set at creation, from 7 to 90 days, with 90 days as the default; enabled soft-delete cannot be disabled. Purge protection is a separate optional control that prevents early permanent deletion during retention. Recovering a deleted vault does not recreate its deleted RBAC assignments or Event Grid subscriptions. Recovery planning must include those integrations.

### 4.9 Secure files and scoped secrets

Use Azure Pipelines **Library** secure files for sensitive deployment files and restrict their protected-resource permissions and consuming pipelines. `DownloadSecureFile@1` downloads one file and exposes its path through the named task's `secureFilePath` output.

#### Worked example: handling a signing file

**Scenario:** A signing operation needs a protected file already uploaded to the library.

```yaml
- task: DownloadSecureFile@1
  name: signingKey
  inputs:
    secureFile: signing-key.pem
- bash: ./sign-release.sh "$SIGNING_FILE"
  env:
    SIGNING_FILE: $(signingKey.secureFilePath)
```

**What to notice:** `secureFile` selects the uploaded library item. The task reference name identifies the output path. Download occurs at the beginning of the stage, regardless of this task's apparent position in its job.

**Interpretation:** The downloaded location is removed when the job succeeds, fails, or is canceled.

**Near miss:** Cleanup does not remove copies that a script placed in an artifact or another directory. Base64 encoding does not encrypt a file.

<details>
<summary><b>Mini drill:</b> A later stage expects the earlier file path to remain. What would you do?</summary>

Authorize and download the file for the stage that actually needs it instead of treating the temporary path as durable storage.

</details>

GitHub secrets may belong to a repository, environment, or organization. Organization policies can limit receiving repositories; protected production environments provide a useful deployment boundary. Repository secrets require appropriate write access, environment secrets require the documented owner/admin access, and organization secrets require an organization owner.

Ordinary fork-triggered workflows do not receive these secrets; their constrained `GITHUB_TOKEN` is the exception. Reusable workflows do not receive secrets automatically. Dependabot event behavior also needs explicit attention. Organization secrets are unavailable to private repositories on GitHub Free. A missing secret therefore may indicate scope, event, or plan behavior rather than a spelling mistake.

### 4.10 Leak prevention and untrusted inputs

Keep secrets out of plaintext YAML, arguments visible in process listings, logs, artifacts, and caches. Use federation where possible and environment-variable mapping where a secret remains necessary. Log redaction is a backup: transformed values, partial values, and structured JSON/XML/YAML secret blobs can undermine masking. Store individual sensitive values and inspect failure-path logs as well as successful runs.

An agent-generated workflow deserves the same review as handwritten code. PR titles, issue bodies, branch names, and downloaded workflow artifacts can contain attacker-controlled text. A value that is harmless as data becomes dangerous when inserted directly into a shell program.

```yaml
- name: Inspect title as data
  env:
    PR_TITLE: ${{ github.event.pull_request.title }}
  run: |
    if [ -z "$PR_TITLE" ]; then
      exit 1
    fi
```

Here the shell program is fixed and the title arrives as a quoted variable. Do not replace this with direct expression interpolation inside the command body. Choose safe action/API inputs for data and validate inputs according to their purpose.

Fix the exact code each action runs. GitHub's strongest option is a workflow lockfile, `.github/workflows/actions.lock`, generated with the `gh actions-lock` extension: workflows keep readable tags while running the recorded commits, including transitive dependencies. Without a lockfile, pin third-party actions to verified full commit SHAs. Either way, keep the pins updated; a pin shows that code has not changed, not that it is safe. Give each job only its necessary token permissions.

`pull_request_target` runs with the base repository's trusted context. Fetching and executing a fork's code within that context can expose credentials. Keep unprivileged PR testing separate from trusted deployment or triage. The same risk exists when a privileged workflow executes an artifact produced by untrusted code. Current built-in protections reduce some risks but do not make arbitrary fork-code execution safe.

### 4.11 Scanning strategy and remediation

Different scanners answer different questions. Establish the control, its evidence, the person responsible for fixing findings, and the release condition.

| Concern | Control | Interpretation |
| --- | --- | --- |
| Unsafe application code | Code scanning, including CodeQL | Source-level weakness, such as injection |
| Vulnerable dependency version | Dependency scanning or Dependabot alerts | Known vulnerability in a package graph |
| Risk added by a package change | Dependency review | Changes introduced by a pull request |
| Exposed credential | Secret scanning and push protection | Existing exposure or a newly prevented push |

Unit tests can pass while generated code introduces an injection weakness or vulnerable dependency. Require the relevant security checks in the PR policy, assign remediation ownership, and set response targets based on severity, exploitability, and business impact. Record and periodically reconsider approved exceptions.

When a credential is exposed, revoke or rotate it and investigate its use. Removing it from the current file or dismissing the alert does not invalidate it. For code or dependency fixes, review the change and rerun appropriate checks. Copilot Autofix proposes a change; it does not establish correctness merely by generating a PR.

GitHub CodeQL default setup chooses supported languages, queries, and events. Advanced setup provides an editable workflow for specialized build or query needs. Switching to default setup can override the advanced configuration and prevent its CodeQL uploads. Check the selected mode before interpreting absent results. Also avoid treating secret detection as package-license compliance or treating source scanning as proof of runtime, container, and IaC security.

### 4.12 Advanced Security setup and evidence

The current product family distinguishes **GitHub Secret Protection** from **GitHub Code Security**, including their Azure DevOps offerings. Secret Protection includes credential detection and push protection. Code Security includes code and dependency capabilities. Microsoft's public AZ-401 outline still uses the older GitHub Advanced Security names for this family. Eligibility depends on repository visibility, platform, and purchased features.

In Azure DevOps, enable the product at organization, project, or repository scope. Repository setup appears under **Project settings > Repos > Repositories**. Bulk enabling existing repositories is separate from configuring future repository protection. Azure Repos historical secret scanning starts when Secret Protection is enabled; push protection applies to subsequent pushes.

Current Azure Repos CodeQL **default setup** scans its default branch without a custom build. **Advanced setup** allows custom builds, other branches, and selected pools. Default setup does not support Go or Swift; those need advanced setup.

#### Worked example: compiled-code and dependency analysis

**Scenario:** A C# service needs a custom build and scanning on release branches. The repository's Code Security product is enabled and the agent has the required SDK and CodeQL tooling.

```yaml
steps:
- task: AdvancedSecurity-Codeql-Init@1
  inputs:
    languages: csharp
    querysuite: security-extended
    buildtype: Manual
- script: dotnet restore Store.sln
- script: dotnet build Store.sln --no-restore
- task: AdvancedSecurity-Dependency-Scanning@1
- task: AdvancedSecurity-Codeql-Analyze@1
```

**What to notice:** Initialization precedes the build it must observe. Dependency analysis follows restore/build so resolved versions are available. Analysis finalizes the CodeQL database and runs queries.

**Interpretation:** `buildtype` accepts `Manual` or `None`; choose a mode supported for the selected language and desired build coverage. `languages` accepts identifiers such as `csharp`; `javascript` covers JavaScript/TypeScript and `java` covers Java/Kotlin. The task reference is the authority for exact input values.

**Near miss:** Adding tasks without enabling the repository product is insufficient. A scan on the default branch does not demonstrate analysis of every release branch. A successful scan does not itself create a required merge policy. To block merges in Azure Repos, add a status-check policy for `AdvancedSecurity/NewHighAndCritical` or `AdvancedSecurity/AllHighAndCritical`.

<details>
<summary><b>Mini drill:</b> A custom build runs before initialization. What would you do?</summary>

Move initialization before the build, rerun the scan, and confirm results for the intended repository and branch.

</details>

Inspect **Repos > Advanced Security** and the relevant alert category, branch, severity, and scan configuration. Check self-hosted agent tooling/network access and Marketplace task restrictions if tasks cannot execute. Dependency scanning can give incomplete results when packages were never restored; multi-repository pipelines also require attention to where results are published.

On GitHub, use repository **Settings > Advanced Security** to configure features, then inspect security alerts. Public-repository capabilities and private-repository licensing differ. Configure required checks or rules separately from the scanner. Enabling a product is the start of enforcement design, not the finish.

### 4.13 Defender for Cloud connections

Defender for Cloud connects repository and delivery context to security posture. In **Environment settings > Add environment**, select GitHub or Azure DevOps, choose the connector's subscription, resource group and region, authorize platform access, select discovery scope, and create the connection.

GitHub onboarding needs the appropriate Azure connector-creation permission and GitHub organization ownership. Azure DevOps requires Project Collection Administrator access, **Basic** or **Basic + Test Plans**, and third-party application access through OAuth enabled. Scope Security Reader to the connector or resource group for analysts who only review findings.

#### Worked example: an empty connected inventory

**Scenario:** The Azure DevOps connector exists but a security analyst cannot see the expected resources. Use this investigation sequence:

```text
Verify tenant and organization selection
  -> confirm authorizing account still has access
  -> check administrator role AND Basic access level
  -> check third-party OAuth policy and discovery scope
  -> inspect Inventory and DevOps security after discovery
```

**What to notice:** Administrator membership and feature access are separate prerequisites. Discovery can take up to eight hours.

**Interpretation:** Azure DevOps operations are attributed to the identity that authorized the connector. If that identity loses access, operations stop until authorization is repaired. Use an identity with a maintained lifecycle and review its audit activity.

**Near miss:** Installing a connector does not configure every repository scanner or enforce PR merge gates. Stakeholder plus administrator membership is insufficient onboarding access.

<details>
<summary><b>Mini drill:</b> Inventory appears but a scanning recommendation remains. What would you do?</summary>

Configure the relevant repository or pipeline scanning capability and inspect its resulting evidence.

</details>

Verify current platform, region, and cloud prerequisites when planning a connector. Support summaries and individual onboarding pages can describe plan availability at different levels; avoid assuming that every GitHub or Azure DevOps deployment supports the same features.

### Domain 4 self-check

- Can you separate authentication, authorization, pipeline resource permission, and feature access? Diagnose each independently before increasing privileges.
- Can you choose a system-assigned identity, user-assigned identity, service principal, GitHub App, or PAT? Base the choice on hosting, lifecycle, scope, and supported trust.
- Can you explain an OIDC failure? Compare issuer, actual subject, audience, identity selection, and then target RBAC; `id-token: write` only enables assertion retrieval.
- Can you rotate a secret without exposing it? Check consumer version behavior, mappings, runtime delivery, logs, artifacts, and recovery dependencies.
- Can you read the CodeQL task order? Initialization precedes the observed build, dependency analysis follows restoration, and final analysis publishes findings.
- Can you explain why a connector or scanner is insufficient alone? Discovery, analysis, remediation ownership, and enforced merge conditions are distinct controls.

---

## Domain 5: Instrumentation and AI operations

**Exam weight: 15–20%**

Instrumentation turns delivery and runtime events into evidence. Start with the question you need to answer: where work waits, whether a release harmed users, which dependency failed, or whether an agent's proposed repair is justified. Then choose the signal, collection method, scope, and analysis surface. An AI assistant can help correlate evidence, but it cannot recover telemetry that was never collected or grant itself access to an inaccessible workspace.

This domain accounts for 15–20% of the blueprint. Pay particular attention to the different operating models of Azure Copilot Observability Agent and Azure SRE Agent.

### 5.1 Flow dashboards and recovery evidence

A useful dashboard makes a decision easier. A delivery manager needs waiting time and throughput; an incident commander needs restoration evidence. Define the population, start event, end event, and time window before choosing a chart.

| Need | Suitable evidence | Interpretation |
| --- | --- | --- |
| Customer waiting time | Lead Time widget | Creation to final completion |
| Time spent after work starts | Cycle Time widget | First active/resolved state to final completion |
| Work accumulating in a stage | Cumulative flow diagram | Growing state band suggests a bottleneck |
| Service restoration speed | Incident and health timestamps | Measure an agreed restoration interval |

Configure the Azure Boards widget's team, backlog or work-item type, field filters, and rolling period or start date. Its scatter points represent completed items. Use the moving average and standard-deviation band to distinguish a broad change from a few unusually slow items. Work-item states must be updated as work progresses; stale states make precise-looking charts misleading.

#### Worked example: separate waiting from recovery

**Scenario:** A team wants to know whether work reaches customers faster and incidents recover sooner.

**Artifact:** A story is created Monday, starts Wednesday, and completes Friday. Separately, a service disruption begins at 10:00 and verified healthy traffic resumes at 10:20; its follow-up bug closes the next day.

**What to notice:** Lead time includes the story's initial wait. Cycle time begins when work starts. The chosen incident-restoration interval is twenty minutes.

**Interpretation:** These measurements describe different outcomes. A cumulative-flow band can show accumulating work but does not supply discrete per-item lead/cycle values.

**Near miss:** Using the bug's closure time as the restoration time changes the meaning of the metric. Reactivated items can also extend lead and cycle time through final completion.

<details>
<summary><b>Mini drill:</b> If the story waits until Thursday before starting, which metric exposes that additional queue time?</summary>

Lead time does; inspect cycle time separately to understand execution.

</details>

### 5.2 Connect monitoring to engineering work

Close the feedback loop by preserving enough operational context for someone to reproduce and investigate a problem. Application Insights can create Azure DevOps work items or GitHub issues from transaction evidence. Configure **Work Items** on the Application Insights resource, create a template, and use **Create work item** from a selected end-to-end transaction. Complete creation in the target system's browser tab.

The template is an Azure Monitor Workbook, represented by `Microsoft.Insights/workbooks`. It can carry KQL results and transaction context. Creating or editing it requires `Microsoft.Insights/workbooks/write`, available through roles such as Workbook Contributor or Monitoring Contributor. The resulting issue still requires the appropriate GitHub or Azure DevOps permission.

| Integration | Purpose | Verification |
| --- | --- | --- |
| Work-item template | Preserve telemetry with engineering work | Open the created item and follow its context |
| Logs query API | Retrieve workspace data in automation | Run a known query with the caller's identity |
| Alert action group | Notify or invoke response automation | Test the saved group and inspect delivery |

Azure Monitor Logs queries target a Log Analytics workspace. `az monitor log-analytics query` is one automation interface; repository access alone does not authorize the caller to query logs.

Action groups can invoke Logic Apps, Functions, or webhooks. Check the receiving schema: a raw alert payload might need transformation before a collaboration endpoint accepts it. For example, use a Logic App to turn an alert into the message format expected by the team channel. Creating an issue, delivering a notification, and blocking promotion are separate configured behaviors.

### 5.3 GitHub insights and chart scope

Project Insights charts describe items in the selected GitHub project. Choose filters, chart type, and displayed fields deliberately. A current chart can show today's allocation by assignee; a historical chart uses **Time** on its X-axis to show changes over time. The default **Burn up** chart helps visualize progress.

Historical states distinguish Open, Completed, Closed pull requests, and Not planned. An issue closed as not planned does not represent completed delivery. Archived and deleted items are not tracked by Insights, and charts are available to people who can view the project.

For a capacity discussion, first confirm that the project contains the relevant work. Create a current chart grouped by assignee, then inspect historical progress with the same filters. A snapshot cannot explain an earlier backlog surge, while a historical chart cannot reveal work that never entered the project. Keep this work-tracking view separate from application performance telemetry.

### 5.4 Pipeline events and notification routing

Default notifications are useful personal feedback, but a team needs explicit ownership of operational events. Azure DevOps default subscriptions target people associated with an event. Its build-completed subscription notifies the user who queued the build or for whom it was queued.

Supported subscription templates include build completion or failure, build-agent status changes, release approvals, deployment completion, and pending manual intervention. Select the event, relevant pipeline/project filters, and intended recipients. Test with a harmless event and verify delivery, including the case where the normal engineer is unavailable.

GitHub Actions email or web notifications can report completion of workflows a user triggered, or only failed runs. Scheduled workflows have additional recipient rules: notifications initially go to the creator; editing the cron syntax transfers them to that editor; re-enabling a disabled schedule makes the person who re-enabled it the recipient.

Consider a nightly workflow maintained by a departing engineer. Reviewing repository ownership alone will not establish who receives its scheduled notifications. Inspect the relevant schedule changes and notification settings, then configure the team's intended channel or integration. An event notification tells someone what occurred; deployment checks and approvals enforce whether work can proceed.

### 5.5 Observability Agent setup and controlled autonomy

Azure Copilot Observability Agent helps explore telemetry and investigate incidents in Azure Monitor. Its on-demand chat and deep-investigation experience can be used without provisioning an agent resource. It uses the signed-in user's data access; chat starts in the context of the launching resource. Save an investigation as an issue when its findings must survive the session and support collaboration.

The separately provisioned `Microsoft.Monitor/observabilityAgents` resource supplies a durable scope, managed identity, configuration, and custom instructions for autonomous operations. On-demand chat and investigation work without that resource. The resource and its autonomous operations are in public preview.

| Requirement | On-demand experience | Autonomous resource |
| --- | --- | --- |
| Identity | Signed-in user | System- or user-assigned managed identity |
| Preparation | Existing data access | Provision and authorize the resource |
| Persistent instructions | Session context | Resource custom instructions |
| Background work | User initiates investigation | Correlation, issues, investigation |

The portal procedure requires Monitoring Contributor on the deployment resource group and an Azure Monitor workspace in the same region as the agent. This workspace is the issue destination; it is a different resource concept from a Log Analytics workspace used to query logs.

The creation procedure specifies **Issue Contributor** for the identity on the issue workspace and **Monitoring Reader** on subscriptions containing relevant alerts, application resources, and infrastructure. It also documents subscription-level Monitoring Contributor as a broader grant. Follow the task-specific permission requirements and verify the identity's access at the actual scopes.

#### Worked example: reduce an alert storm

**Scenario:** Several alerts describe one checkout incident. The team wants correlated issues prepared for an operator.

**Artifact:** Create an Observability Agent resource in the issue workspace's region. Select its identity. In **Operations**, select the same-subscription Application Insights resource and supply concise correlation instructions describing service dependencies. **Allow the agent to run autonomously** and **Investigation** are initially enabled; clear Investigation when humans must initiate deep investigations. Automatic investigation has been billable since July 1, 2026.

**What to notice:** Portal scope is one Application Insights resource. The preview API allows up to ten; the subscription cap is five agent resources. Provision through the portal or ARM/Bicep rather than assuming native CLI/Terraform support.

**Interpretation:** The agent correlates signals, creates issues, and can investigate them. Its autonomous operations do not automatically restart services or otherwise change the environment.

**Near miss:** Treating an issue's creation as a completed mitigation. Review the issue's evidence, affected scope, and recommended next step.

<details>
<summary><b>Mini drill:</b> Does an operator need this resource for one ad-hoc telemetry conversation?</summary>

No. The resource enables durable configuration and autonomous work.

</details>

### 5.6 SRE Agent identities roles and setup

Azure SRE Agent can combine source code, telemetry, runbooks, incident context, and authorized actions. Deploy it with Owner, or Contributor plus User Access Administrator, on the deployment scope. Adding other Azure scopes requires active Owner or User Access Administrator there; activate eligible PIM assignments before setup.

The creator receives SRE Agent Administrator. Provisioning enables system-assigned and user-assigned identities: the user-assigned managed identity handles connector authentication and Azure RBAC, while the system-assigned identity supports agent infrastructure. Connect the service repository and a telemetry source such as Application Insights, Log Analytics, or Azure Data Explorer. Direct Azure resource access is optional; add it when investigations need resource configuration or actions.

Separate three authorization questions. Human SRE Agent roles determine what people can do with the agent. Azure RBAC on its identity determines what resources the agent can access. Run modes determine approval behavior for supported actions.

| Human role | Main capability | Important boundary |
| --- | --- | --- |
| SRE Agent Reader | View evidence and incidents | Cannot chat or request actions |
| SRE Agent Standard User | Chat, diagnose, request actions | Cannot approve actions |
| SRE Agent Author | Build custom agents and response plans | Cannot chat or approve by itself |
| SRE Agent Administrator | Approve and administer | Use for approval and configuration ownership |

An engineer who both authors plans and uses the supported portal repository/knowledge workflows may need Standard User plus Author. Azure Owner or Contributor does not automatically substitute for the agent's data-plane roles. Some ARM extension-resource operations differ from their portal equivalents, so investigate a 403 against the actual operation and role.

For managed Azure resources, start with **Reader** access for diagnostics; **Privileged** adds applicable operational write roles. After configuration, ask the agent which resources it can see and query a known recent event. Confirm the returned scope against the intended service.

If its managed identity lacks permission, on-behalf-of authorization can temporarily use an approving user's access. This requires an SRE Agent Administrator with a work or school Microsoft Entra account. A personal Microsoft account cannot authorize OBO. Selecting an autonomous run mode never supplies missing RBAC permissions.

### 5.7 SRE incident response and action verification

Connect an incident source and build a response plan with filters, a response agent, and a deliberately selected autonomy level. Preview historical matches to confirm that its filters capture the intended incidents. Supply the runbooks, repositories, telemetry, and resource context that the investigation needs.

In **Review**, an Administrator approves Azure infrastructure write operations. In **Autonomous**, permitted actions proceed without waiting. Review approval buttons do not cover every external activity: email, Teams messages, and external queries can follow the plan's instructions without the same button. Use Hooks or Tool Access Policies where those tool calls require additional controls.

Defaults differ by scope. The agent-level default is Review, but new response plans and scheduled tasks default to Autonomous, and the plan's own setting wins. Select the mode explicitly and inspect the saved plan.

Azure Monitor response plans also offer reinvestigation cooldown. Its documented default is enabled at three hours, with a one-to-twenty-four-hour range. Alert recurrences inside the window reuse or reopen investigation context instead of repeatedly starting new threads.

#### Worked example: verify a proposed recovery

**Scenario:** A staging alert reports elevated HTTP failures after a configuration rollout.

**Artifact:** A response plan matches the staging service and alert severity, selects Review, and uses the service's runbook. The agent proposes reverting the changed configuration, with links to the deployment and failed-dependency evidence.

**What to notice:** The incident match, resource scope, causal hypothesis, proposed change, and recovery check are separate evidence items.

**Interpretation:** Compare the hypothesis with telemetry and recent changes. An Administrator can approve the justified write; afterward, recheck failures, latency, and representative transactions.

**Near miss:** A successful tool call or closed alert establishes neither restored user service nor a correct root cause. Record the observed post-action result.

<details>
<summary><b>Mini drill:</b> Would switching a Reader-only agent to Autonomous authorize the revert?</summary>

No. Approval policy and resource authorization are independent; missing write access still requires resolution.

</details>

### 5.8 Infrastructure signal interpretation

Start infrastructure investigation with a consistent incident window and a healthy comparison period. VM host metrics expose CPU, disk, and network behavior. Available memory and other guest operating-system details require a configured guest collection path. A missing memory series can be a collection problem rather than plentiful memory.

| Signal family | Useful investigation | Avoid this inference |
| --- | --- | --- |
| CPU | Sustained load and affected instances | Low CPU proves the service is healthy |
| Memory | Available memory and process pressure | Missing data means zero use |
| Disk | Throughput, latency, queues, specific disks | Capacity alone describes I/O performance |
| Network | Traffic scope and dependency behavior | Host and guest charts measure identical traffic |

VM insights provides processor, memory, disk, and network views. Drill into the affected machine or disk, and correlate Activity log entries for starts, stops, or configuration changes. Where process/dependency collection is enabled, use it to narrow the application involved.

Host and guest network charts can differ legitimately. VM insights guest traffic includes TCP/IP traffic such as inter-virtual-network traffic that the VM overview's billed-network view does not represent in the same way. Confirm the measurement boundary before declaring one chart wrong.

Ask an AI investigator to state which observations support its diagnosis and which signals are missing. A slow batch job with modest CPU might be waiting for storage or a dependency. Current VM deployments can use newer OpenTelemetry guest metrics, so check the collection path and table/metric schema before assuming a `Perf` query applies.

### 5.9 Application telemetry and performance diagnosis

Application Insights is Azure Monitor's application performance monitoring capability. Use supported OpenTelemetry instrumentation for current applications. Choose the analysis surface by the question rather than opening every chart.

| Surface | Best question | Next step |
| --- | --- | --- |
| Failures | Which operations or dependencies fail? | Inspect a representative exception/transaction |
| Performance | Which operations are slow? | Compare volume and duration distributions |
| Search | What happened in one telemetry item? | Open its correlated context |
| Transaction diagnostics | Where did this request spend time? | Follow its dependency chain |
| Live metrics / Availability | What is happening now / is the endpoint reachable? | Compare real traffic with probe evidence |

Workspace `AppRequests` records include `TimeGenerated`, `Name`, `Success`, `DurationMs`, `AppRoleName`, `OperationId`, `ParentId`, and `ItemCount`. Duration is in milliseconds. `ItemCount` records how many telemetry items a stored sampled row represents.

For a post-release investigation, compare failure fraction, request volume, and the latency distribution over equivalent windows. A mean can conceal a slow tail; p95 estimates help characterize that tail. A simple `count()` of stored rows does not automatically recover total request volume after sampling. Use the data's sampling semantics when reporting totals, and label sample-based calculations accurately.

Before accepting an agent's claim that a release caused slower checkout, confirm the service/operation filter, time alignment, units, and dependency timings. An application can be slow while host CPU is normal. Conversely, a low-traffic period can make a percentage unstable, so include its denominator. Keep the chosen measurement and the operational conclusion connected.

### 5.10 Trace correlation and dependency causality

Application map summarizes application topology, component health, and dependencies. Select a component to investigate failures, performance, or transaction details. Cloud role names distinguish service components; role instances help determine whether one replica or an entire service is affected. OpenTelemetry applications set the corresponding resource attributes.

For a single operation, correlation identifiers explain causality. In the Application Insights model, `operation_Id` connects the logical distributed operation, each request/dependency `id` identifies its own span, and `operation_parentId` identifies its immediate parent. Workspace query tables use counterparts such as `OperationId`, `Id`, and `ParentId`; preserve the casing of the selected schema.

#### Worked example: follow the slow dependency

**Scenario:** Checkout takes nearly one second. The web tier itself performs little computation.

**Artifact:** This invented trace illustrates parent relationships; it is not a query result from a live system.

```text
OperationId = checkout-trace
R1  checkout request       ParentId = external       980 ms
D1  inventory dependency  ParentId = R1             900 ms
R2  inventory request     ParentId = D1             870 ms
```

**What to notice:** The downstream request's parent is the caller's dependency span. The shared operation identifier ties the whole chain together.

**Interpretation:** Investigate the inventory path and its child dependencies. The parent request's duration alone does not assign the delay to checkout code.

**Near miss:** Matching timestamps without correlation IDs can join unrelated requests. Missing propagation, instrumentation, or sampling can leave an incomplete chain; do not invent the missing span.

<details>
<summary><b>Mini drill:</b> Does <code>OperationId</code> uniquely identify every span?</summary>

No. It identifies the shared logical operation; `Id` and `ParentId` describe individual spans and their relationships.

</details>

### 5.11 Copilot session logs and telemetry collection

Choose the evidence surface that matches the agent client. GitHub's agents panel opens cloud-session progress and logs, including tool use, validation, duration, and token usage. Agent-authored commits link back to their session evidence. Stopping a cloud session ends its Actions run while preserving already pushed commits; archiving is not deletion. Repository access governs cloud-session visibility.

For Copilot CLI diagnostics, `--log-dir` selects the output directory, defaulting to `~/.copilot/logs/`. `--log-level` accepts `none`, `error`, `warning`, `info`, `debug`, `all`, or `default`. Local debug output and cloud-session evidence serve different investigations.

#### Worked example: collect local agent telemetry

**Scenario:** A team wants tool-duration evidence for a VS Code agent interaction without exporting prompt contents.

**Artifact:** These VS Code settings select local JSON-lines output. Replace the path with a suitable writable location.

```json
{
  "github.copilot.chat.otel.enabled": true,
  "github.copilot.chat.otel.exporterType": "file",
  "github.copilot.chat.otel.outfile": "<diagnostic-file-path>",
  "github.copilot.chat.otel.captureContent": false
}
```

**What to notice:** OTel export is off by default. Available exporter types include `otlp-http`, `otlp-grpc`, `console`, and `file`. Content capture and identity capture are separate opt-ins.

**Interpretation:** Produce one interaction, then inspect emitted traces and tool timings. Apply deliberate access and retention rules to the destination.

**Near miss:** An Application Insights connection string is not an OTLP endpoint. To send this telemetry there, configure an OpenTelemetry Collector with an Azure Monitor exporter.

<details>
<summary><b>Mini drill:</b> Does enabling OTel necessarily export prompts?</summary>

No. Content collection has its own setting; enabling export also does not configure a backend's retention policy.

</details>

Client and harness behavior changes quickly. Record the client version when reproducing a lab.

### 5.12 Natural-language analysis and KQL verification

Natural language is a convenient way to state an investigative question. Specify service, time interval, comparison, and desired output. Then inspect the generated KQL and results. Log Analytics queries Azure Monitor Logs; the chosen resource/workspace scope, table availability, and identity permissions still apply. Log Analytics Reader is one role that provides query access.

The pipe operator (|) passes a tabular result to the next operator. Use `where` for filters, `project` for selected columns, `extend` for calculated fields, `summarize` for aggregation, and `bin` for time buckets. `take` selects an arbitrary limited sample; use `top` or `sort` when order matters. Never average unrelated performance counters together merely because they share a numeric column.

#### Worked example: inspect the denominator

**Scenario:** Before querying real telemetry, practice distinguishing stored rows from represented request counts.

**Artifact A: self-contained toy data.** This query defines its own table and needs no instrumented application. Run it in an authorized KQL environment.

```kusto
datatable(Name:string, Success:bool, ItemCount:long)
[
    "checkout", true, 8,
    "checkout", false, 2,
    "catalog", true, 5
]
| summarize Samples=count(), Requests=sum(ItemCount),
    FailedRequests=sumif(ItemCount, Success == false) by Name
```

**What to notice:** Checkout has two stored rows representing ten requests, including two failures. `sumif` sums the expression only where its predicate is true.

**Interpretation:** Counting rows and summing represented requests answer different questions. Use an appropriate denominator before reporting a failure fraction.

**Artifact B: instrumented-workspace query.** This example requires populated `AppRequests` data and permission to query its workspace. Its output intentionally counts stored failed sample rows.

```kusto
AppRequests
| where TimeGenerated > ago(30m)
| where Success == false
| summarize FailedSamples=count() by Name, bin(TimeGenerated, 5m)
| sort by TimeGenerated asc
```

**Near miss:** An empty result can reflect the wrong scope, an incorrect time window, permissions, or absent collection. It is insufficient evidence that no failures occurred.

<details>
<summary><b>Mini drill:</b> Ask an assistant for the newest failed request records. Why should it avoid <code>take 10</code> alone?</summary>

That operator does not guarantee the newest rows; an explicit ordering is required.

</details>

### Domain 5 self-check

- Explain an increasing lead time with stable cycle time. Investigate queueing before work begins; confirm the work-item population and transition accuracy before drawing a process conclusion.
- Choose between a project chart and Application Insights. The chart describes tracked work; Application Insights describes runtime behavior. A delivery conclusion often needs both.
- Explain why autonomous Observability issues do not imply remediation. That feature prepares correlated investigation context; environmental changes remain a separate decision and action.
- Separate the three SRE controls. Human role governs use of the agent, resource RBAC governs reachable operations, and run mode governs applicable approvals.
- Diagnose an empty memory graph. Confirm guest collection and schema before treating absence as a healthy value.
- Trace a request across services. Use the shared operation identifier plus individual span and parent identifiers, then inspect timings and missing evidence.
- Distinguish session logs, CLI logs, and OTel. They expose different client evidence and need their own collection, visibility, and retention choices.
- Challenge an AI-generated failure percentage. Check resource scope, time bounds, sampling weights, and denominator, then inspect representative records that support the explanation.

---

## Artifact Reading Labs

These cumulative labs connect multiple domains. State the expected behavior before reading the interpretation. They are original scenarios built from product documentation.

### Lab 1: the green deployment with missing test evidence

**Scenario:** An Azure pipeline executes tests but a developer renamed their output directory. The production stage depends on Build. The test publisher has the following inputs:

```yaml
- task: PublishTestResults@2
  inputs:
    testResultsFormat: JUnit
    testResultsFiles: 'old-results/*.xml'
    failTaskOnMissingResultsFile: false
```

**What to notice:** Publication searches a path, not the entire repository's conceptual test results. The missing-results setting permits missing evidence. The platform cannot infer that a different file was intended.

**Interpretation:** Correct the report path, make missing mandatory evidence fail, retain a failing test runner's result, and inspect a run containing intentional test failure. Keep the deployment environment's independent approval/checks. Ask an assistant to diagnose the mismatch from the actual logs and diff, not from a screenshot of a green summary alone.

**Near miss:** Adding more tests does not fix a publication path. Adding `always()` to a deployment condition could make the risk worse by allowing deployment after failure.

<details>
<summary><b>Mini drill:</b> Which evidence proves the fix?</summary>

A run where a deliberately failing test is visible in the report and prevents the required success path, followed by a normal passing run with the correct report count.

</details>

### Lab 2: successful login and denied secret read

**Scenario:** A GitHub deployment job exchanges an OIDC assertion successfully. It then receives a permission error while reading a Key Vault secret. The job has `contents: read` and `id-token: write`.

**Artifact/workflow:** Inspect the identity selected by Azure Login, the actual vault authorization model, the identity's scoped data-plane role/access policy, and the network path to the vault. Keep the federated issuer/subject/audience separate from the resource authorization evidence.

**What to notice:** Token exchange establishes who is calling. The vault separately decides whether that principal can read the secret. An identity identifier or subscription role is not automatically the right secret data permission.

**Interpretation:** Grant the minimum required secret-read capability to the correct principal at an appropriate scope and verify the network path. If login already succeeds, replacing federation with a client secret does not repair missing data access.

**Near miss:** `id-token: write` enables assertion retrieval; it grants neither Azure Contributor nor Key Vault secret access. Giving subscription Owner is an unnecessarily broad response to a narrowly diagnosed failure.

<details>
<summary><b>Mini drill:</b> The secret exists but the request times out instead of returning a permission error. What would you do?</summary>

Check DNS, firewall/private access and runner reachability before treating it as the same RBAC problem.

</details>

### Lab 3: a plausible incident explanation needs evidence

**Scenario:** A canary has a higher request failure rate than the stable cohort. An agent suggests scaling instances after seeing high response latency.

| Evidence | Observation | Next interpretation |
| --- | --- | --- |
| Request telemetry | Canary failures rose after release | Compare cohorts and time windows |
| Dependency spans | Database duration increased | Inspect database-side constraints |
| Infrastructure metrics | CPU remains low | CPU capacity alone is a weak explanation |
| Deployment history | A database configuration changed | Correlate change and dependency behavior |

**What to notice:** A plausible narrative is a hypothesis. Preserve operation correlation, service/cohort identity, timestamps and query scope. Low CPU does not rule out network, locks, I/O or dependency limits.

**Interpretation:** Stop further exposure, inspect the failing transaction and dependency evidence, and select a reviewed mitigation. Distinguish the Observability Agent's investigation from an SRE Agent's permitted actions. Recheck both technical telemetry and user-visible health after any change.

**Near miss:** A completed deployment job or a closed incident ticket does not prove recovered service. Scaling can raise cost without fixing the dependent bottleneck.

<details>
<summary><b>Mini drill:</b> Which evidence justifies resuming rollout?</summary>

A defined observation interval showing the affected cohort meets the service's acceptance criteria, with the suspected dependency regression addressed and no new failure pattern.

</details>

---

## High-yield reference tables

### Read the control boundary first

| Boundary | Key question | Evidence |
| --- | --- | --- |
| Work intent | What requirement/change is this? | Work item, issue and acceptance criteria |
| Source policy | Who may merge what? | Branch/ruleset settings and required checks |
| Execution | Which code runs on which worker? | Trigger, graph, runner and run logs |
| Authentication | Which principal is calling? | Token claims and selected identity |
| Authorization | What may that principal do? | Repository/resource roles and scopes |
| Promotion | Who permits target access? | Protected environment checks |
| Observation | What did users actually experience? | Metrics, logs, traces and incident evidence |

### Similar terms with different consequences

| Pair | First meaning | Second meaning |
| --- | --- | --- |
| Agent instructions / permissions | Desired behavior | Enforced capability boundary |
| CI / deployment approval | Validate a change | Permit protected target use |
| Coverage / test quality | Paths executed | Assertions find meaningful failures |
| Artifact / cache | Retained output | Regenerable optimization |
| Deployment / release | Change installed | Behavior exposed |
| Investigation / remediation | Diagnose and explain | Change the system |
| Lead time / cycle time | Creation-to-completion | Start-of-work-to-completion |

---

## Complete self-check

For each domain, produce a short explanation and a piece of evidence:

- Processes: trace an incident to a work item, PR and release. Write a bounded agent task with allowed tools, stop conditions and required evidence. Explain how you verify an AI-generated query.
- Source control: select a branch strategy, protect the target, rehearse `revert` and `reflog` recovery in a disposable repository, and explain what a migration does not automatically preserve.
- Pipelines: draw the dependency graph, identify trigger semantics, run a failed-test exercise, preserve the tested artifact, and explain a rollback that is unsafe because of database state.
- Security: separate token issuance, resource roles and pipeline authorization; choose a secretless path; identify which scanner detects code, dependency and secret risks.
- Instrumentation: select the correct telemetry scope, read a distributed transaction, distinguish agent permissions from mode, and define what proves mitigation worked.

If an explanation depends entirely on a product name, revisit its worked example. Readiness means being able to select the control, explain the nearby wrong choice and identify the evidence that the control worked.

---

## Skills checklist

This page follows the public [AZ-401 skills outline](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-401), which Microsoft last updated on October 13, 2026. The wording is shortened, so read the official outline too. Fork the repository to tick the boxes in your own copy.

### 1. Processes and communication (15–20%)

**Flow of work**

- [ ] Structure the plan, build, deploy and operate phases ([1.1](#11-plan-build-deploy-operate))
- [ ] Feedback cycles and notifications ([1.2](#12-feedback-that-reaches-an-owner))
- [ ] Work tracking in Azure Boards ([1.3](#13-board-and-backlog-configuration))
- [ ] Traceability across repositories, bugs and quality ([1.4](#14-evidence-chain-for-a-change))

**Success metrics**

- [ ] Turn business goals into metrics for each delivery phase ([1.5](#15-measure-outcomes-and-delivery-health))
- [ ] Write metric queries with AI assistance, then verify them ([1.6](#16-validate-ai-generated-work-queries))

**Collaboration and communication**

- [ ] Project documentation: wikis, readmes, change logs, releases, licenses, code owners, diagrams ([1.7](#17-documentation-as-maintained-project-evidence))
- [ ] Requirements and restrictions for agents, skills and loops ([1.8](#18-bound-an-agent-task))
- [ ] Azure DevOps and GitHub MCP servers ([1.9](#19-mcp-configuration-and-least-privilege))
- [ ] Integrations with webhooks, MCP servers and skills ([1.10](#110-event-integration-and-tool-execution))
- [ ] Connect Azure Boards and GitHub repositories using MCP ([1.11](#111-cross-system-work-and-repository-context))

### 2. Source control (10–15%)

**Branching strategies**

- [ ] Trunk-based, feature, release, worktree, Gitflow and GitHub flow ([2.1](#21-branch-strategies-and-worktrees))
- [ ] Pull request workflows with branch policies and protection rules ([2.2](#22-enforce-review-before-integration))
- [ ] Merge restrictions ([2.3](#23-merge-history-and-bypass-controls))
- [ ] Branch rules for GitHub Copilot ([2.4](#24-treat-copilot-changes-as-governed-changes))

**Repositories**

- [ ] Repository permissions ([2.5](#25-match-access-to-responsibility))
- [ ] Tags ([2.6](#26-tags-identify-release-commits))
- [ ] Code quality, coverage and links to work items ([2.7](#27-trace-checks-to-the-reviewed-commit))
- [ ] Git hooks ([2.8](#28-local-hooks-and-server-enforcement))
- [ ] Migration from Azure DevOps to GitHub ([2.9](#29-migrate-source-and-collaboration-deliberately))
- [ ] Recovering or removing data with Git ([2.10](#210-recover-work-without-confusing-history-operations))

### 3. Build and release pipelines (35–40%)

**Packages**

- [ ] Azure Artifacts or GitHub Packages ([3.1](#31-packages-and-immutable-releases))
- [ ] Feeds, views and upstream sources ([3.1](#31-packages-and-immutable-releases))
- [ ] SemVer and CalVer ([3.1](#31-packages-and-immutable-releases))
- [ ] Versioning pipeline artifacts ([3.1](#31-packages-and-immutable-releases))

**Testing**

- [ ] Quality and release gates, including Copilot and MCP assistance ([3.2](#32-testing-and-evidence-gates), [3.5](#35-reuse-and-protected-environments))
- [ ] Local, unit, integration and load tests ([3.2](#32-testing-and-evidence-gates))
- [ ] Test tasks, agents and results ([3.2](#32-testing-and-evidence-gates))
- [ ] Code coverage ([3.2](#32-testing-and-evidence-gates))

**Pipelines and workflows**

- [ ] Azure Pipelines or GitHub Actions ([3.3](#33-execution-platforms-and-private-networks))
- [ ] Agent and runner infrastructure ([3.3](#33-execution-platforms-and-private-networks))
- [ ] Azure Pipelines with GitHub repositories ([3.4](#34-triggers-and-job-graphs))
- [ ] YAML pipelines written with Copilot ([3.4](#34-triggers-and-job-graphs))
- [ ] Triggers ([3.4](#34-triggers-and-job-graphs))
- [ ] Parallel jobs and multi-stage order ([3.4](#34-triggers-and-job-graphs))
- [ ] Templates, task groups, variables and variable groups ([3.5](#35-reuse-and-protected-environments))
- [ ] Checks and approvals on environments ([3.5](#35-reuse-and-protected-environments))
- [ ] GitHub Agentic Workflows ([3.6](#36-github-agentic-workflows))

**Deployments**

- [ ] Blue-green, canary, ring, progressive exposure, feature flags and A/B testing ([3.7](#37-progressive-deployment-and-recovery))
- [ ] Ordered dependency deployments ([3.7](#37-progressive-deployment-and-recovery))
- [ ] Low downtime: load balancing, slot swaps and rolling deployment ([3.7](#37-progressive-deployment-and-recovery))
- [ ] Hotfix path ([3.7](#37-progressive-deployment-and-recovery))
- [ ] Resiliency and recovery ([3.7](#37-progressive-deployment-and-recovery))
- [ ] Containers, binaries, scripts and database tasks ([3.8](#38-application-artifacts-and-database-changes))

**Infrastructure as code**

- [ ] IaC and configuration management strategy ([3.9](#39-infrastructure-and-machine-configuration))
- [ ] Configuration of application infrastructure ([3.9](#39-infrastructure-and-machine-configuration))

**Maintenance**

- [ ] Failure rate, duration and flaky tests ([3.10](#310-pipeline-health-optimization-and-retention))
- [ ] Cost, time, performance and reliability ([3.10](#310-pipeline-health-optimization-and-retention))
- [ ] Retention of artifacts and dependencies ([3.10](#310-pipeline-health-optimization-and-retention))

### 4. Security and compliance (15–20%)

**Authentication and authorization**

- [ ] Service principals or managed identities ([4.1](#41-identity-selection-and-lifetime))
- [ ] GitHub Apps, `GITHUB_TOKEN` and PATs ([4.2](#42-github-authentication))
- [ ] Secretless authentication from pipelines and workflows ([4.3](#43-secretless-federation))
- [ ] Azure DevOps service connections and PATs ([4.4](#44-service-connections-and-personal-access-tokens))
- [ ] Permissions and access levels ([4.5](#45-permissions-and-feature-access))
- [ ] Projects and teams ([4.6](#46-projects-and-teams))

**Sensitive information**

- [ ] Key Vault in Azure Pipelines and GitHub Actions ([4.7](#47-key-vault-integration))
- [ ] Secrets, keys and certificates ([4.8](#48-secret-key-and-certificate-lifecycle))
- [ ] Secure files and GitHub secrets ([4.9](#49-secure-files-and-scoped-secrets))
- [ ] Preventing leaks ([4.10](#410-leak-prevention-and-untrusted-inputs))

**Scanning**

- [ ] Security, vulnerability and compliance scanning strategy ([4.11](#411-scanning-strategy-and-remediation))
- [ ] Dependency, code and secret scanning on both platforms ([4.12](#412-advanced-security-setup-and-evidence))
- [ ] Defender for Cloud DevOps security ([4.13](#413-defender-for-cloud-connections))

### 5. Instrumentation (15–20%)

**Monitoring Azure DevOps and GitHub**

- [ ] Dashboards for flow, cycle time, lead time and recovery time ([5.1](#51-flow-dashboards-and-recovery-evidence))
- [ ] Azure Monitor and Log Analytics integration ([5.2](#52-connect-monitoring-to-engineering-work))
- [ ] GitHub insights and charts ([5.3](#53-github-insights-and-chart-scope))
- [ ] Alerts for Azure Pipelines and GitHub Actions events ([5.4](#54-pipeline-events-and-notification-routing))

**Monitoring Azure workloads with AI agents**

- [ ] Azure Copilot Observability Agent ([5.5](#55-observability-agent-setup-and-controlled-autonomy))
- [ ] Azure SRE Agent deployment and configuration ([5.6](#56-sre-agent-identities-roles-and-setup))
- [ ] Investigating and resolving SRE Agent issues ([5.7](#57-sre-incident-response-and-action-verification))

**Analyzing metrics**

- [ ] CPU, memory, disk and network ([5.8](#58-infrastructure-signal-interpretation))
- [ ] Application performance from telemetry ([5.9](#59-application-telemetry-and-performance-diagnosis))
- [ ] Distributed tracing with Application Insights ([5.10](#510-trace-correlation-and-dependency-causality))
- [ ] GitHub Copilot agent logs ([5.11](#511-copilot-session-logs-and-telemetry-collection))
- [ ] Natural-language and KQL queries ([5.12](#512-natural-language-analysis-and-kql-verification))

---

## Dates and recent changes

Much AZ-400 material, and some early AZ-401 material, predates these changes. Everything below was checked against the linked official page on January 1, 2027. Some pages were read from copies saved in the preceding weeks, so confirm a date before you plan around it.

### Coming up

| Date | What happens | Why it matters for AZ-401 |
| --- | --- | --- |
| January 27, 2027 | [Azure DevOps global PATs stop working](https://devblogs.microsoft.com/devops/reduce-pat-usage-in-azure-devops-2026-refresh/) | Choose Microsoft Entra authentication, or a PAT scoped to one organization. One section of the [PAT documentation](https://learn.microsoft.com/en-us/azure/devops/organizations/accounts/use-personal-access-tokens-to-authenticate?view=azure-devops) still says December 1, 2026. |
| February 1, 2027 | [AZ-400 and DevOps Engineer Expert retire](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams) | AZ-401 leads to a separate certification. |
| February 2027 | [Azure DevOps public projects are restricted](https://learn.microsoft.com/en-us/azure/devops/organizations/projects/public-projects-retirement) | Inactive public projects start converting to private in March 2027. |
| February 27, 2027 | [Key Vault management API versions before 2026-02-01 retire](https://learn.microsoft.com/en-us/azure/key-vault/general/access-control-default) | New vaults created with the current API default to Azure RBAC. |
| July 1, 2027 | [The Azure DevOps issuer for workload identity federation retires](https://learn.microsoft.com/en-us/azure/devops/pipelines/release/configure-workload-identity?view=azure-devops) | New eligible service connections already use the Microsoft Entra issuer. |

### Already changed

| Since | What changed | Covered in |
| --- | --- | --- |
| July 1, 2026 | [Automatic deep investigation by the Observability Agent is billable](https://learn.microsoft.com/en-us/azure/azure-monitor/aiops/observability-agent-resource) | [5.5](#55-observability-agent-setup-and-controlled-autonomy) |
| July 15, 2026 | [GitHub OIDC subjects include owner and repository IDs](https://docs.github.com/en/actions/reference/security/oidc) for new, renamed and transferred repositories | [4.3](#43-secretless-federation) |
| October 28, 2026 | [GitHub Actions workflow lockfiles are generally available](https://blog.github.com/changelog/2026-10-28-github-actions-workflow-lockfiles-are-generally-available/) | [4.10](#410-leak-prevention-and-untrusted-inputs) |
| October 28, 2026 | [Copilot cloud sessions work across GitHub, the CLI, VS Code and chat apps](https://blog.github.com/changelog/2026-10-28-work-from-anywhere-with-a-new-connected-copilot-cloud-experience/) | [2.4](#24-treat-copilot-changes-as-governed-changes) |
| November 2026 | [Machine Configuration drops PowerShell support on some older Linux versions](https://learn.microsoft.com/en-us/azure/governance/machine-configuration/overview) | [3.9](#39-infrastructure-and-machine-configuration) |
| November 10, 2026 | [.NET 8 and .NET 9 reached end of support](https://devblogs.microsoft.com/dotnet/dotnet-8-9-end-of-support/) | [3.2](#32-testing-and-evidence-gates) |

---

## Sources

These are the official pages used to recheck the facts most likely to change. They are a starting point, not a citation for every sentence. When this guide and a linked page disagree, trust the page and please [open an issue](https://github.com/naim149/az-401-study-guide/issues).

### The exam

- [AZ-401 study guide and skills outline](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-401)
- [Agentic DevOps Engineer Expert certification](https://learn.microsoft.com/en-us/credentials/certifications/agentic-devops-engineer-expert/)
- [Retired and retiring exams](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams)

### Domain 1

- [Lead time and cycle time](https://learn.microsoft.com/en-us/azure/devops/report/dashboards/cycle-time-and-lead-time?view=azure-devops)
- [WIQL syntax](https://learn.microsoft.com/en-us/azure/devops/boards/queries/wiql-syntax?view=azure-devops)
- [Link GitHub commits and pull requests to work items](https://learn.microsoft.com/en-us/azure/devops/boards/github/link-to-from-github?view=azure-devops)
- [Azure DevOps remote MCP server](https://learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server?view=azure-devops)
- [Copilot customization cheat sheet](https://docs.github.com/en/copilot/reference/customization-cheat-sheet)
- [About code owners](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)

### Domain 2

- [Azure Repos branch policies](https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies?view=azure-devops)
- [Azure Repos repository settings](https://learn.microsoft.com/en-us/azure/devops/repos/git/repository-settings?view=azure-devops)
- [GitHub rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/about-rulesets)
- [Copilot cloud agent](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent)
- [Cloud agent risks and mitigations](https://docs.github.com/en/copilot/concepts/agents/cloud-agent/risks-and-mitigations)
- [Copilot content exclusion](https://docs.github.com/en/copilot/concepts/context/content-exclusion)
- [About migrations from Azure DevOps](https://docs.github.com/en/migrations/using-github-enterprise-importer/migrating-from-azure-devops-to-github-enterprise-cloud/about-migrations-from-azure-devops-to-github-enterprise-cloud)
- [Migrate repositories from Azure DevOps](https://docs.github.com/en/migrations/ado/migrate-your-repositories-from-azure-devops-to-github)

### Domain 3

- [Azure Artifacts views](https://learn.microsoft.com/en-us/azure/devops/artifacts/concepts/views?view=azure-devops)
- [Upstream sources](https://learn.microsoft.com/en-us/azure/devops/artifacts/concepts/upstream-sources?view=azure-devops)
- [Delete and recover packages](https://learn.microsoft.com/en-us/azure/devops/artifacts/how-to/delete-and-recover-packages?view=azure-devops)
- [Publish Test Results task](https://learn.microsoft.com/en-us/azure/devops/pipelines/tasks/reference/publish-test-results-v2?view=azure-pipelines)
- [Publish Code Coverage Results task](https://learn.microsoft.com/en-us/azure/devops/pipelines/tasks/reference/publish-code-coverage-results-v2?view=azure-pipelines)
- [Azure Load Testing YAML](https://learn.microsoft.com/en-us/azure/load-testing/reference-test-config-yaml)
- [Azure Pipelines agents](https://learn.microsoft.com/en-us/azure/devops/pipelines/agents/agents?view=azure-devops)
- [Approvals and checks](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/approvals?view=azure-devops)
- [Deployment jobs](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/deployment-jobs?view=azure-devops)
- [Reuse workflows](https://docs.github.com/en/actions/how-tos/reuse-automations/reuse-workflows)
- [Agentic Workflows: permissions](https://github.github.com/gh-aw/reference/permissions/)
- [Agentic Workflows: authentication](https://github.github.com/gh-aw/reference/auth/)
- [Agentic Workflows: safe outputs](https://github.github.com/gh-aw/reference/safe-outputs/)
- [Agentic Workflows: compilation](https://github.github.com/gh-aw/reference/compilation-process/)
- [App Service deployment slots](https://learn.microsoft.com/en-us/azure/app-service/deploy-staging-slots)
- [Feature management in App Configuration](https://learn.microsoft.com/en-us/azure/azure-app-configuration/concept-feature-management)
- [Bicep what-if](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-what-if)
- [Machine Configuration](https://learn.microsoft.com/en-us/azure/governance/machine-configuration/overview)
- [Pipeline retention](https://learn.microsoft.com/en-us/azure/devops/pipelines/policies/retention?view=azure-devops)
- [Dependency caching](https://docs.github.com/en/actions/concepts/workflows-and-actions/dependency-caching)

### Domain 4

- [GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token)
- [GitHub OIDC reference](https://docs.github.com/en/actions/reference/security/oidc)
- [OIDC in Azure](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-azure)
- [Secure use of GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use)
- [Workload identity service connections](https://learn.microsoft.com/en-us/azure/devops/pipelines/release/configure-workload-identity?view=azure-devops)
- [Service connections](https://learn.microsoft.com/en-us/azure/devops/pipelines/library/service-endpoints?view=azure-devops)
- [Personal access tokens](https://learn.microsoft.com/en-us/azure/devops/organizations/accounts/use-personal-access-tokens-to-authenticate?view=azure-devops)
- [Azure Key Vault task](https://learn.microsoft.com/en-us/azure/devops/pipelines/tasks/reference/azure-key-vault-v2?view=azure-pipelines)
- [Link variable groups to Key Vault](https://learn.microsoft.com/en-us/azure/devops/pipelines/library/link-variable-groups-to-key-vaults?view=azure-devops)
- [Key Vault RBAC](https://learn.microsoft.com/en-us/azure/key-vault/general/rbac-guide)
- [Key Vault soft-delete](https://learn.microsoft.com/en-us/azure/key-vault/general/soft-delete-overview)
- [Secure files](https://learn.microsoft.com/en-us/azure/devops/pipelines/library/secure-files?view=azure-devops)
- [Download Secure File task](https://learn.microsoft.com/en-us/azure/devops/pipelines/tasks/reference/download-secure-file-v1)
- [Configure Advanced Security for Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/repos/security/configure-github-advanced-security-features?view=azure-devops)
- [Code scanning in Azure DevOps](https://learn.microsoft.com/en-us/azure/devops/repos/security/github-advanced-security-code-scanning?view=azure-devops)
- [Code scanning on GitHub](https://docs.github.com/en/code-security/concepts/code-scanning/about-code-scanning)
- [Connect DevOps environments to Defender for Cloud](https://learn.microsoft.com/en-us/azure/defender-for-cloud/quickstart-onboard-devops)

### Domain 5

- [Application Insights work items](https://learn.microsoft.com/en-us/azure/azure-monitor/app/work-item-integration)
- [GitHub Projects insights](https://docs.github.com/en/issues/planning-and-tracking-with-projects/viewing-insights-from-your-project/about-insights-for-projects)
- [Observability Agent overview](https://learn.microsoft.com/en-us/azure/azure-monitor/aiops/observability-agent-overview)
- [Observability Agent autonomous operations](https://learn.microsoft.com/en-us/azure/azure-monitor/aiops/observability-agent-autonomous-operations)
- [Observability Agent resource](https://learn.microsoft.com/en-us/azure/azure-monitor/aiops/observability-agent-resource)
- [Create an Observability Agent from a template](https://learn.microsoft.com/en-us/azure/azure-monitor/aiops/observability-agent-resource-create-template)
- [Create and set up Azure SRE Agent](https://learn.microsoft.com/en-us/azure/sre-agent/create-and-set-up)
- [SRE Agent permissions](https://learn.microsoft.com/en-us/azure/sre-agent/permissions)
- [SRE Agent user roles](https://learn.microsoft.com/en-us/azure/sre-agent/user-roles)
- [SRE Agent run modes](https://learn.microsoft.com/en-us/azure/sre-agent/run-modes)
- [SRE Agent response plans](https://learn.microsoft.com/en-us/azure/sre-agent/response-plan)
- [AppRequests table](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/apprequests)
- [Manage Copilot agent sessions](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/manage-and-track-agents)
- [Monitor VS Code agents with OpenTelemetry](https://code.visualstudio.com/docs/agents/guides/monitoring-agents)
- [Copilot CLI command reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)
