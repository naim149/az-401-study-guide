# Domain 5: Instrumentation and AI operations

**Exam weight: 15–20%** · [All domains](../README.md#start-here)

**In this chapter**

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

Instrumentation turns delivery and runtime events into evidence. Start with the question you need to answer: where work waits, whether a release harmed users, which dependency failed, or whether an agent's proposed repair is justified. Then choose the signal, collection method, scope, and analysis surface. An AI assistant can help correlate evidence, but it cannot recover telemetry that was never collected or grant itself access to an inaccessible workspace.

This domain accounts for 15–20% of the blueprint. Pay particular attention to the different operating models of Azure Copilot Observability Agent and Azure SRE Agent.

## 5.1 Flow dashboards and recovery evidence

A useful dashboard makes a decision easier. A delivery manager needs waiting time and throughput; an incident commander needs restoration evidence. Define the population, start event, end event, and time window before choosing a chart.

| Need | Suitable evidence | Interpretation |
| --- | --- | --- |
| Customer waiting time | Lead Time widget | Creation to final completion |
| Time spent after work starts | Cycle Time widget | First active/resolved state to final completion |
| Work accumulating in a stage | Cumulative flow diagram | Growing state band suggests a bottleneck |
| Service restoration speed | Incident and health timestamps | Measure an agreed restoration interval |

Configure the Azure Boards widget's team, backlog or work-item type, field filters, and rolling period or start date. Its scatter points represent completed items. Use the moving average and standard-deviation band to distinguish a broad change from a few unusually slow items. Work-item states must be updated as work progresses; stale states make precise-looking charts misleading.

### Worked example: separate waiting from recovery

**Scenario:** A team wants to know whether work reaches customers faster and incidents recover sooner.

**Artifact:** A story is created Monday, starts Wednesday, and completes Friday. Separately, a service disruption begins at 10:00 and verified healthy traffic resumes at 10:20; its follow-up bug closes the next day.

**What to notice:** Lead time includes the story's initial wait. Cycle time begins when work starts. The chosen incident-restoration interval is twenty minutes.

**Interpretation:** These measurements describe different outcomes. A cumulative-flow band can show accumulating work but does not supply discrete per-item lead/cycle values.

**Near miss:** Using the bug's closure time as the restoration time changes the meaning of the metric. Reactivated items can also extend lead and cycle time through final completion.

<details>
<summary><b>Mini drill:</b> If the story waits until Thursday before starting, which metric exposes that additional queue time?</summary>

Lead time does; inspect cycle time separately to understand execution.

</details>

## 5.2 Connect monitoring to engineering work

Close the feedback loop by preserving enough operational context for someone to reproduce and investigate a problem. Application Insights can create Azure DevOps work items or GitHub issues from transaction evidence. Configure **Work Items** on the Application Insights resource, create a template, and use **Create work item** from a selected end-to-end transaction. Complete creation in the target system's browser tab.

The template is an Azure Monitor Workbook, represented by `Microsoft.Insights/workbooks`. It can carry KQL results and transaction context. Creating or editing it requires `Microsoft.Insights/workbooks/write`, available through roles such as Workbook Contributor or Monitoring Contributor. The resulting issue still requires the appropriate GitHub or Azure DevOps permission.

| Integration | Purpose | Verification |
| --- | --- | --- |
| Work-item template | Preserve telemetry with engineering work | Open the created item and follow its context |
| Logs query API | Retrieve workspace data in automation | Run a known query with the caller's identity |
| Alert action group | Notify or invoke response automation | Test the saved group and inspect delivery |

Azure Monitor Logs queries target a Log Analytics workspace. `az monitor log-analytics query` is one automation interface; repository access alone does not authorize the caller to query logs.

Action groups can invoke Logic Apps, Functions, or webhooks. Check the receiving schema: a raw alert payload might need transformation before a collaboration endpoint accepts it. For example, use a Logic App to turn an alert into the message format expected by the team channel. Creating an issue, delivering a notification, and blocking promotion are separate configured behaviors.

## 5.3 GitHub insights and chart scope

Project Insights charts describe items in the selected GitHub project. Choose filters, chart type, and displayed fields deliberately. A current chart can show today's allocation by assignee; a historical chart uses **Time** on its X-axis to show changes over time. The default **Burn up** chart helps visualize progress.

Historical states distinguish Open, Completed, Closed pull requests, and Not planned. An issue closed as not planned does not represent completed delivery. Archived and deleted items are not tracked by Insights, and charts are available to people who can view the project.

For a capacity discussion, first confirm that the project contains the relevant work. Create a current chart grouped by assignee, then inspect historical progress with the same filters. A snapshot cannot explain an earlier backlog surge, while a historical chart cannot reveal work that never entered the project. Keep this work-tracking view separate from application performance telemetry.

## 5.4 Pipeline events and notification routing

Default notifications are useful personal feedback, but a team needs explicit ownership of operational events. Azure DevOps default subscriptions target people associated with an event. Its build-completed subscription notifies the user who queued the build or for whom it was queued.

Supported subscription templates include build completion or failure, build-agent status changes, release approvals, deployment completion, and pending manual intervention. Select the event, relevant pipeline/project filters, and intended recipients. Test with a harmless event and verify delivery, including the case where the normal engineer is unavailable.

GitHub Actions email or web notifications can report completion of workflows a user triggered, or only failed runs. Scheduled workflows have additional recipient rules: notifications initially go to the creator; editing the cron syntax transfers them to that editor; re-enabling a disabled schedule makes the person who re-enabled it the recipient.

Consider a nightly workflow maintained by a departing engineer. Reviewing repository ownership alone will not establish who receives its scheduled notifications. Inspect the relevant schedule changes and notification settings, then configure the team's intended channel or integration. An event notification tells someone what occurred; deployment checks and approvals enforce whether work can proceed.

## 5.5 Observability Agent setup and controlled autonomy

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

### Worked example: reduce an alert storm

**Scenario:** Several alerts describe one checkout incident. The team wants correlated issues prepared for an operator.

**Artifact:** Create an Observability Agent resource in the issue workspace's region. Select its identity. In **Operations**, select the same-subscription Application Insights resource and supply concise correlation instructions describing service dependencies. **Allow the agent to run autonomously** and **Investigation** are initially enabled; clear Investigation when humans must initiate deep investigations. Automatic investigation has been billable since July 1, 2026.

**What to notice:** Portal scope is one Application Insights resource. The preview API allows up to ten; the subscription cap is five agent resources. Provision through the portal or ARM/Bicep rather than assuming native CLI/Terraform support.

**Interpretation:** The agent correlates signals, creates issues, and can investigate them. Its autonomous operations do not automatically restart services or otherwise change the environment.

**Near miss:** Treating an issue's creation as a completed mitigation. Review the issue's evidence, affected scope, and recommended next step.

<details>
<summary><b>Mini drill:</b> Does an operator need this resource for one ad-hoc telemetry conversation?</summary>

No. The resource enables durable configuration and autonomous work.

</details>

## 5.6 SRE Agent identities roles and setup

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

## 5.7 SRE incident response and action verification

Connect an incident source and build a response plan with filters, a response agent, and a deliberately selected autonomy level. Preview historical matches to confirm that its filters capture the intended incidents. Supply the runbooks, repositories, telemetry, and resource context that the investigation needs.

In **Review**, an Administrator approves Azure infrastructure write operations. In **Autonomous**, permitted actions proceed without waiting. Review approval buttons do not cover every external activity: email, Teams messages, and external queries can follow the plan's instructions without the same button. Use Hooks or Tool Access Policies where those tool calls require additional controls.

Defaults differ by scope. The agent-level default is Review, but new response plans and scheduled tasks default to Autonomous, and the plan's own setting wins. Select the mode explicitly and inspect the saved plan.

Azure Monitor response plans also offer reinvestigation cooldown. Its documented default is enabled at three hours, with a one-to-twenty-four-hour range. Alert recurrences inside the window reuse or reopen investigation context instead of repeatedly starting new threads.

### Worked example: verify a proposed recovery

**Scenario:** A staging alert reports elevated HTTP failures after a configuration rollout.

**Artifact:** A response plan matches the staging service and alert severity, selects Review, and uses the service's runbook. The agent proposes reverting the changed configuration, with links to the deployment and failed-dependency evidence.

**What to notice:** The incident match, resource scope, causal hypothesis, proposed change, and recovery check are separate evidence items.

**Interpretation:** Compare the hypothesis with telemetry and recent changes. An Administrator can approve the justified write; afterward, recheck failures, latency, and representative transactions.

**Near miss:** A successful tool call or closed alert establishes neither restored user service nor a correct root cause. Record the observed post-action result.

<details>
<summary><b>Mini drill:</b> Would switching a Reader-only agent to Autonomous authorize the revert?</summary>

No. Approval policy and resource authorization are independent; missing write access still requires resolution.

</details>

## 5.8 Infrastructure signal interpretation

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

## 5.9 Application telemetry and performance diagnosis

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

## 5.10 Trace correlation and dependency causality

Application map summarizes application topology, component health, and dependencies. Select a component to investigate failures, performance, or transaction details. Cloud role names distinguish service components; role instances help determine whether one replica or an entire service is affected. OpenTelemetry applications set the corresponding resource attributes.

For a single operation, correlation identifiers explain causality. In the Application Insights model, `operation_Id` connects the logical distributed operation, each request/dependency `id` identifies its own span, and `operation_parentId` identifies its immediate parent. Workspace query tables use counterparts such as `OperationId`, `Id`, and `ParentId`; preserve the casing of the selected schema.

### Worked example: follow the slow dependency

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

## 5.11 Copilot session logs and telemetry collection

Choose the evidence surface that matches the agent client. GitHub's agents panel opens cloud-session progress and logs, including tool use, validation, duration, and token usage. Agent-authored commits link back to their session evidence. Stopping a cloud session ends its Actions run while preserving already pushed commits; archiving is not deletion. Repository access governs cloud-session visibility.

For Copilot CLI diagnostics, `--log-dir` selects the output directory, defaulting to `~/.copilot/logs/`. `--log-level` accepts `none`, `error`, `warning`, `info`, `debug`, `all`, or `default`. Local debug output and cloud-session evidence serve different investigations.

### Worked example: collect local agent telemetry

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

## 5.12 Natural-language analysis and KQL verification

Natural language is a convenient way to state an investigative question. Specify service, time interval, comparison, and desired output. Then inspect the generated KQL and results. Log Analytics queries Azure Monitor Logs; the chosen resource/workspace scope, table availability, and identity permissions still apply. Log Analytics Reader is one role that provides query access.

The pipe operator (|) passes a tabular result to the next operator. Use `where` for filters, `project` for selected columns, `extend` for calculated fields, `summarize` for aggregation, and `bin` for time buckets. `take` selects an arbitrary limited sample; use `top` or `sort` when order matters. Never average unrelated performance counters together merely because they share a numeric column.

### Worked example: inspect the denominator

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

## Domain 5 self-check

- Explain an increasing lead time with stable cycle time. Investigate queueing before work begins; confirm the work-item population and transition accuracy before drawing a process conclusion.
- Choose between a project chart and Application Insights. The chart describes tracked work; Application Insights describes runtime behavior. A delivery conclusion often needs both.
- Explain why autonomous Observability issues do not imply remediation. That feature prepares correlated investigation context; environmental changes remain a separate decision and action.
- Separate the three SRE controls. Human role governs use of the agent, resource RBAC governs reachable operations, and run mode governs applicable approvals.
- Diagnose an empty memory graph. Confirm guest collection and schema before treating absence as a healthy value.
- Trace a request across services. Use the shared operation identifier plus individual span and parent identifiers, then inspect timings and missing evidence.
- Distinguish session logs, CLI logs, and OTel. They expose different client evidence and need their own collection, visibility, and retention choices.
- Challenge an AI-generated failure percentage. Check resource scope, time bounds, sampling weights, and denominator, then inspect representative records that support the explanation.

---

← [Domain 4: Security and compliance](domain-4-security-and-compliance.md) · [Home](../README.md) · [Artifact Reading Labs](artifact-reading-labs.md) →
