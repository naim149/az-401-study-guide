# Domain 3: Build and release pipelines

**Exam weight: 35–40%** · [All domains](../README.md#start-here)

**In this chapter**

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

This domain carries 35–40% of the blueprint. Learn to trace a change from a source revision through tests, package creation, approvals, deployment, observation and recovery. AI assistance can propose or repair automation, but the execution platform still determines what runs, under which identity, against which resources, and with which evidence.

Use one running design throughout this chapter: a checkout service, an internal client library, an Azure SQL database and separate test/production environments. The examples illustrate syntax and decisions. Commands that deploy require a disposable environment, an authenticated identity and suitable permissions; the examples have not been executed against a cloud subscription.

## 3.1 Packages and immutable releases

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

### Worked example: promote the tested library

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

## 3.2 Testing and evidence gates

Start with the failure you want to detect. Unit tests isolate local logic; integration tests exercise boundaries such as database or service contracts; load tests expose behavior under concurrency and sustained traffic. Local checks provide fast feedback but do not replace centrally enforced validation. Tests with weak assertions can execute every line and still miss incorrect behavior.

Keep execution, publication and enforcement separate. A test runner executes tests. `PublishTestResults@2` publishes existing reports. A failing runner exit code or configured task failure establishes a gate. A production environment approval independently controls promotion. Publishing a report successfully does not mean the report contains only successful tests.

| Evidence | What it establishes | What it does not establish |
| --- | --- | --- |
| Unit test outcomes | Assertions for tested cases | Production capacity |
| Coverage report | Executed code paths | Assertion quality |
| Load-test metrics | Behavior under that load | Every production failure mode |
| Deployment health check | Observed target health | Correct authorization design |

`PublishTestResults@2` accepts JUnit, NUnit, VSTest, XUnit and CTest. Match `testResultsFormat` and `testResultsFiles` to the actual runner. The failure switches `failTaskOnFailedTests`, `failTaskOnFailureToPublishResults` and `failTaskOnMissingResultsFile` default to false; select deliberately. Missing evidence should fail when the report is required.

### Worked example: failed tests must remain visible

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

## 3.3 Execution platforms and private networks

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

### Worked example: diagnose a queued private build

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

## 3.4 Triggers and job graphs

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

### Worked example: a two-job GitHub CI graph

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

## 3.5 Reuse and protected environments

Reuse structure and configuration deliberately. Azure include templates insert common content; `extends` templates define an allowed structure. Parameters let callers choose approved variation. Variable groups share values across pipelines, and secret variables are protected resources requiring appropriate authorization. Nonsecret variable access does not inherit the same secret-resource checks.

Task groups are a Classic pipeline feature. Use YAML templates for YAML pipelines. A variable group is not a substitute for a task template: values and execution structure are separate concerns.

A GitHub reusable workflow lives directly in `.github/workflows` and declares `on: workflow_call`. The caller invokes it with job-level `uses`, not as a normal step. Define typed inputs and explicit secrets. An environment belongs on the called workflow's deployment job. The calling job cannot set `environment` itself, and the caller must still pass secrets by name or with `secrets: inherit`. A secret the caller forgets arrives as an empty string, so mark it `required: true` under `on.workflow_call.secrets` to make the run fail instead.

### Worked example: parameterized Azure steps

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

## 3.6 GitHub Agentic Workflows

A conventional workflow executes explicit steps. An agentic workflow gives an AI engine bounded tools and a natural-language task inside GitHub Actions. Use it for context-dependent work such as diagnosing failures or preparing maintenance proposals, while keeping deterministic tests and permissions as independent controls.

The authoring file is Markdown in `.github/workflows` with YAML frontmatter. The CLI compiles it into a corresponding `.lock.yml`. Commit both. Review the generated jobs, permissions, triggers, tool access and output handlers. Frontmatter/configuration changes require compilation; current compiler documentation distinguishes the instruction body loaded at runtime, so also review instruction-only changes rather than treating the compiled file as the whole policy.

### Worked example: bounded triage report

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

## 3.7 Progressive deployment and recovery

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

### Worked example: stage a web application safely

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

## 3.8 Application artifacts and database changes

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

### Worked example: compatibility before speed

**Scenario:** The new checkout service writes an optional `DeliveryNote` field.

**Artifact/workflow:** First add a nullable column, deploy application code that tolerates its absence during transition where required, then verify new and old instances against the shared schema. Remove legacy behavior only after the rollback window and old consumers are gone. This is an original compatibility design, not an automatic behavior supplied by a DACPAC.

**What to notice:** The reviewed schema plan, application version and recovery point are separate artifacts. Examine generated deployment operations for destructive changes and test them against representative nonproduction data.

**Interpretation:** A backward-compatible expansion allows a rolling application deployment and a more practical rollback. Retain backups/recovery procedures appropriate to the data service.

**Near miss:** Rerunning an old application deployment cannot reconstruct data that a destructive migration already removed.

<details>
<summary><b>Mini drill:</b> Which SqlPackage operation applies the schema from a DACPAC, and which creates a DACPAC from a database?</summary>

`Publish` applies it. `Extract` creates one.

</details>

## 3.9 Infrastructure and machine configuration

Infrastructure as code records desired infrastructure in reviewable files and deploys through repeatable automation. Bicep is a declarative language for Azure Resource Manager. It supports modules, parameters and resource dependencies without requiring you to hand-maintain the equivalent ARM JSON. Prefer a small reusable module and environment-specific parameters to duplicated unreviewed portal changes.

Provisioning a VM and configuring its guest operating system are different layers. Bicep can establish the resource. Machine Configuration can audit or enforce OS/application/environment settings on supported Azure and Arc machines. Azure Policy can assign configurations at scale; a policy definition is not itself the configuration assignment or the observed compliance result.

### Worked example: inspect infrastructure before deployment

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

## 3.10 Pipeline health optimization and retention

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

### Worked example: preserve a rollback window

**Scenario:** Production needs a month's rollback evidence, but ordinary pull-request reports are useful for only a week. These are illustrative business requirements.

**Artifact/workflow:** Configure project-level Azure pipeline retention for ordinary runs; retain/protect release runs and their artifacts as required; set a separate feed retention policy for disposable package candidates. In GitHub artifact upload, `retention-days` may shorten retention but cannot exceed the governing repository/organization/enterprise limit.

**What to notice:** Run retention, package retention and cache eviction are different controls. Azure pipeline retention is configured in project settings, not as a per-pipeline rule; a retention lease can keep an individual run longer. A package promoted to a view is exempt from feed retention. Azure Artifacts deletes an eligible unpromoted version only when both its version-count and recent-download criteria apply.

**Interpretation:** Retain the deployed artifact, source identity, test/approval evidence and recovery instructions as one usable release record. Ensure the recovery procedure can still retrieve every required dependency.

**Near miss:** A surviving Git tag cannot recreate an expired binary if the build depended on unavailable mutable inputs. A cache is not durable release storage.

<details>
<summary><b>Mini drill:</b> A package was accidentally deleted yesterday. What would you do?</summary>

Azure Artifacts ordinarily retains deleted versions in its Recycle Bin for 30 days, allowing recovery before permanent deletion. The version number remains reserved even after permanent removal.

</details>

## Domain 3 self-check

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

← [Domain 2: Source control](domain-2-source-control.md) · [Home](../README.md) · [Domain 4: Security and compliance](domain-4-security-and-compliance.md) →
