# Domain 1: Processes and communication

**Exam weight: 15–20%** · [All domains](../README.md#start-here)

**In this chapter**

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

The central skill in this domain is making work visible and verifiable across people, repositories and services. AI assistance can gather evidence and prepare changes faster, but it does not define success, grant permissions or replace an accountable reviewer. Start with a business outcome, identify the evidence needed to judge it, and then choose the right workflow and integration.

## 1.1 Plan build deploy operate

A delivery flow connects an outcome to an observable running service. During planning, translate the outcome into prioritized work, acceptance criteria and dependencies. During build, implement and validate a specific change. During deployment, promote an identified artifact through the intended environments. During operation, compare real behavior with the original goal and feed defects or improvements into planning.

Azure Boards supports different planning horizons. A product backlog contains a team's delivery work; a portfolio backlog groups work under features and epics; a sprint backlog scopes an iteration. These views help coordinate work, but a board state is not an environment state. A completed task does not prove that its artifact reached production.

### Worked example: follow an outcome through delivery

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

## 1.2 Feedback that reaches an owner

A useful feedback cycle has a signal, a recipient, a response and a way to check whether the response worked. Configure subscriptions around responsibilities: a developer may need review requests, a release owner needs failed release runs, and an operations team needs actionable service alerts.

Azure DevOps compares an event with subscriptions of that type. Filters decide whether the event matches; delivery settings decide where the notification goes. Personal subscriptions serve individual needs. Team, project and organization subscriptions support shared delivery. Avoid routing every successful operation to an urgent incident channel.

A service hook sends an event to an external consumer. It is useful when another system should react to a work-item or build event, without polling continuously. Normally, managing these subscriptions requires `Edit subscriptions` and `View subscriptions` permissions, which project administrators have by default. A subscription cannot create access to a resource its owner cannot access.

Choose a webhook for an event-driven handoff and a managed notification for ordinary updates. Neither mechanism guarantees resolution: the receiving workflow still needs an owner, correlation data and a response path. Test a representative failed event and verify receipt before depending on the integration.

## 1.3 Board and backlog configuration

Each Azure Boards team owns its backlog configuration. Area paths determine which work belongs to the team. Iteration paths define its sprint schedule and capacity context. Backlog levels determine whether portfolio and delivery views are available, while bug behavior determines whether bugs appear alongside requirements or as tasks.

| Symptom | First check | Reason |
| --- | --- | --- |
| An accessible item is absent from a backlog | Team area and iteration settings | Access and membership of a view are separate |
| Bugs appear differently for two teams | Each team's bug behavior | Teams can treat bugs as requirements or tasks |
| High-priority work is listed low | Backlog rank | Priority fields and displayed ordering are distinct |
| A query cannot be shared | Access level and query-folder permission | Both must permit saving |

Dragging work reorders the backlog. Agile and CMMI use the hidden `Stack Rank` field; Scrum uses `Backlog Priority`. Portfolio hierarchy explains how work contributes to larger initiatives; a flat query simply returns matching items.

Open managed queries through **Boards > Queries**. Saving a shared query requires at least Basic access plus `Contribute` permission on its folder. Basic access alone does not grant that permission. When troubleshooting, separate a data problem from a view configuration problem before modifying the work item.

## 1.4 Evidence chain for a change

Traceability lets a reviewer move from a requirement or defect to the implementation, its verification and the release that contains it. Preserve links to the relevant work item, pull request, commit, build and test result. Copying an identifier into an arbitrary text field may be readable to a person without creating the expected product link.

After Azure Boards is connected to GitHub, `AB#318` in a commit message or a pull-request or issue description can link a fictional work item. The same mention in a pull-request title or comment does not create the equivalent work-item link. Inspect the work item's **Development** area to confirm the association.

A link establishes a relationship, not correctness. Open the linked pull request, verify the relevant checks, and compare the source commit with the artifact and deployment evidence. This also prevents a green result from an earlier change being mistaken for validation of the current change.

A useful self-check is: “Can another person reconstruct what changed, why it changed, what verified it, and where it ran?” If any step depends only on a chat recollection, the evidence chain needs improvement.

## 1.5 Measure outcomes and delivery health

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

## 1.6 Validate AI-generated work queries

AI assistance can convert a natural-language request into a query, but the generated predicate still needs inspection. Check the project, work-item type, state names, time boundary and grouping of conditions. Validate a sample of returned records before turning the result into a dashboard or decision.

### Worked example: inspect a work-item query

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

## 1.7 Documentation as maintained project evidence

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

## 1.8 Bound an agent task

An agent iterates through reasoning, tool use and validation. A useful task specifies its objective, permitted changes, completion evidence, retry boundary and escalation condition. “Fix everything” does not give the same control as “diagnose this failed check, propose a minimal change, and stop if the required dependency cannot be accessed.”

Distinguish customization mechanisms. Repository-wide instructions use `.github/copilot-instructions.md`; path-specific instructions use `.github/instructions/*.instructions.md`. Skills package a relevant workflow in `.github/skills/<name>/SKILL.md`, with supporting resources when useful. Custom agent profiles under `.github/agents/` define specialist roles and available tools.

### Worked example: a bounded diagnostic skill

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

## 1.9 MCP configuration and least privilege

MCP connects an assistant to tools and current external context. A successful connection does not grant additional Azure DevOps or GitHub rights. Authentication, resource permissions, organization policy and tool availability all still matter.

Azure DevOps recommends its hosted remote MCP server when the client supports its Entra authentication. It uses streamable HTTP and requires an Entra-backed organization; standalone Microsoft-account organizations are not supported on that remote route. The local alternative requires Node.js 20.0 or newer, runs through `npx` and uses `stdio`.

### Worked example: inspect-only project access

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

## 1.10 Event integration and tool execution

Choose the mechanism that matches the need. A webhook pushes an event to a listener; MCP lets an assistant query or act on current external context; a skill describes a reusable procedure. These mechanisms can cooperate, but none substitutes for the others.

Configure Azure DevOps webhooks through **Project settings > Service hooks**: select an event, set filters, provide an HTTPS endpoint and test delivery. Keep a correlation identifier so the receiving workflow can associate its investigation with the correct build or work item.

For example, a pipeline-failed event can start an investigation workflow. A diagnostic skill then asks read-only MCP tools for the relevant logs and prepares a report for the release owner. The listener must actually invoke that workflow; creating a skill does not subscribe it to events.

Observe the complete handoff: event delivered, investigation started, evidence retrieved, result received. A successful webhook delivery alone proves only the first step. A missing permission should produce a visible incomplete investigation, not an invented diagnosis.

## 1.11 Cross-system work and repository context

An assistant working across Boards and GitHub needs authenticated access to both systems. Read the work item's acceptance criteria and repository context before proposing a change. Confirm organization, project, repository and stable identifiers; similarly named resources can belong to different scopes.

Configuring both MCP servers does not install or authorize the Azure Boards GitHub app. Native integration still governs automatic `AB#` linking. An MCP-assisted workflow might read work item 318, locate its intended PR, propose an authorized description update, and then read back the work item's Development links to verify the association.

Read-only ADO access excludes mutations such as `wit_work_item_link_write`. Expose a needed write tool only for a workflow authorized to use it. Avoid widening all tool access simply because one link must change.

## Domain 1 self-check

Explain why lead time differs from cycle time; why Basic access does not alone allow saving shared queries; why a skill does not enforce permissions; and why two configured MCP servers do not automatically establish native Boards integration. A strong explanation identifies the relevant boundary—measurement, access, behavior guidance or product integration—and names the evidence needed to verify it.

---

← [Exam map and study approach](00-exam-map.md) · [Home](../README.md) · [Domain 2: Source control](domain-2-source-control.md) →
