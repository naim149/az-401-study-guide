# Domain 4: Security and compliance

**Exam weight: 15–20%** · [All domains](../README.md#start-here)

**In this chapter**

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

Security decisions begin with four separate questions: who is acting, how that identity authenticates, which operations it may perform, and which execution context may use it. A pipeline can authenticate successfully yet lack permission to read a secret. A user can have an administrator role yet lack a product access level. An AI assistant can propose valid YAML that exposes credentials to untrusted code. Diagnose the boundary that failed before adding privileges.

This domain accounts for 15–20% of AZ-401. Study the controls as a connected delivery system: identity, permissions, protected resources, secret handling, scanning, and evidence. Dated changes that affect this domain are collected in [Dates and recent changes](../dates-and-changes.md).

## 4.1 Identity selection and lifetime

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

## 4.2 GitHub authentication

Select credentials by the automation's scope and lifetime. `GITHUB_TOKEN` is a GitHub App installation access token created for each workflow job and limited to the repository containing that workflow. It is available through `github.token`; its lifetime is bounded by job and runner rules, so avoid assuming every token lives for exactly 24 hours.

| Automation need | Credential | Boundary to retain |
| --- | --- | --- |
| Operate inside the workflow repository | `GITHUB_TOKEN` | Explicit workflow/job permissions |
| Durable service across approved repositories | GitHub App installation token | App permissions and installation repository selection |
| Short personal script or API experiment | Fine-grained PAT where supported | User access, selected repositories, expiry |

A GitHub App begins without selected permissions. Configure only the repository, organization, or other permissions the integration requires. For an app acting on behalf of a user, the user's access further limits what the app can do. Installation credentials support an organizational integration that can continue when its original installer leaves. A PAT remains associated with its owner.

A release job that only reads source needs `contents: read`; writing issues requires the appropriate issue permission. Raising a repository token's permission level does not give it unrestricted access to other repositories.

Current event behavior matters when automation creates more work. `workflow_dispatch` and `repository_dispatch` can start runs when triggered with `GITHUB_TOKEN`. The `pull_request` activities `opened`, `synchronize`, and `reopened` can create runs requiring approval. A token-authenticated push does not trigger another push workflow. Diagnose this event rule before replacing a token with a broader PAT.

## 4.3 Secretless federation

Workload identity federation exchanges a trusted external assertion for an Azure access token. Configure the identity, its federated trust, and its target permissions separately. The trust checks the assertion's issuer, subject, and audience; Azure RBAC determines what the resulting identity can do.

For GitHub Actions, create the federated credential on an Entra application or user-assigned managed identity. Restrict the trusted context to the intended repository and branch or environment. The Azure Login action uses `client-id`, `tenant-id`, and `subscription-id`; these identifiers select the identity and subscription. They are not an Azure password. The Azure exchange audience is `api://AzureADTokenExchange`.

### Worked example: a production identity exchange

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

## 4.4 Service connections and personal access tokens

Create an Azure Pipelines connection in **Project settings > Service connections**. Its name is the value used by task inputs such as `azureSubscription`; that input does not ask for a subscription GUID. Authorize each consuming pipeline, review **Usage history**, and use **Approvals and checks** to govern access to the resource.

### Worked example: verification succeeds, execution fails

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

## 4.5 Permissions and feature access

Azure DevOps access levels control feature availability; permissions control actions. An administrator group cannot compensate for a missing feature entitlement, and paying for a feature does not grant every operation.

| Azure DevOps control | Purpose | Typical selection |
| --- | --- | --- |
| Access level | Available product features | Basic, Basic + Test Plans, Stakeholder |
| Security group | Common permission assignments | Readers, Contributors, Project Administrators |
| Object permission or role | Access to a particular resource | Repository, pipeline, connection, or team scope |

Basic + Test Plans includes Test Plans capabilities. Stakeholder provides limited feature access. Inspect organization/collection, project, and object permissions when a user cannot perform an action. Team administrator is a role for managing the team's tools, not general administration of the organization.

GitHub organization repository roles have different boundaries. **Read** supports viewing and discussion; **Triage** supports managing issues and pull requests without pushing code; **Write** supports code contribution; **Maintain** supports repository management without all sensitive actions; **Admin** manages access and sensitive settings. Organization owners and base permissions also affect effective access.

For a support analyst who manages issue queues, Triage is a better starting point than Write. For a tester who needs full Azure Test Plans, examine both access level and permissions. Current Azure DevOps documentation restricts public projects from February 2027 and starts converting inactive ones to private in March 2027; do not build new access assumptions around older public-project exceptions.

## 4.6 Projects and teams

An Azure DevOps project groups work, repositories, pipelines, and related services. Creation requires Project Collection Administrators membership or the collection-level **Create new projects** permission. Choose the source-control type and work-item process deliberately.

A project starts with a default team. Additional teams receive configurable boards and backlogs, sprint planning and capacity, dashboards and alerts, and favorites. Project Administrators create teams. Team administrators or Project Administrators maintain members and team settings. In **Project settings > Teams**, create the team, assign an administrator, and configure its area and iteration paths.

For example, two delivery teams may share one project but use different areas and sprint selections. Check each team's backlog after configuration: a membership list alone does not establish the intended work view. Azure DevOps teams are separate from Microsoft Teams collaboration channels.

GitHub Projects uses project-specific **Read**, **Write**, and **Admin** roles. An organization project's base role can also be **No access**. Admin includes collaborator management. Configure access in the project's **Settings > Manage access** and visibility separately.

A project grants access to the planning surface, not to all repositories represented on it. Making a GitHub project public does not expose private-repository items to viewers without repository access. When a stakeholder sees an inaccessible item, check repository permissions before making the entire project more permissive.

## 4.7 Key Vault integration

Key Vault centralizes sensitive values, but a pipeline still needs both data access and network reachability. In RBAC mode, **Key Vault Secrets User** permits reading secret contents. In access-policy mode, the integration needs secret **Get** and **List**. Subscription Reader or Key Vault Contributor alone does not establish secret-reading permission.

| Integration | What it selects | Important behavior |
| --- | --- | --- |
| `AzureKeyVault@2` | Vault and secret names | Creates variables for fetched values |
| Linked variable group | Selected Key Vault secret names | Reads current values at runtime |
| GitHub OIDC plus Azure CLI | Authenticated secret request | Mask retrieved values before later use |

### Worked example: a narrowly exposed package token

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

## 4.8 Secret key and certificate lifecycle

Choose the object type by its job. A **key** supports cryptographic operations. A **secret** holds a sensitive value, such as a password. A **certificate** adds certificate lifecycle management and renewal support, with related key and secret objects. Managed HSM supports HSM-backed keys; it is not a general substitute for a vault containing secrets and certificates.

A versioned reference selects one object version. A reference without the version retrieves the latest version. Pin a version when a consumer requires a known signing or release configuration; use a versionless reference where the consumer is designed to adopt rotation. Test rollover rather than assuming every application refreshes immediately.

| Role or protection | What it provides | What it does not imply |
| --- | --- | --- |
| Key Vault Contributor | Resource management | Reading stored secret values |
| Key Vault Reader | Metadata visibility | Access to sensitive contents |
| Key Vault Secrets User | Secret-content access | General vault administration |

Starting with API version **2026-02-01**, newly created vaults default to RBAC. Existing vaults keep the model they already use, so check a vault before applying instructions for either one. Management API versions before 2026-02-01 retire on February 27, 2027.

New vaults have soft-delete enabled. The retention interval is set at creation, from 7 to 90 days, with 90 days as the default; enabled soft-delete cannot be disabled. Purge protection is a separate optional control that prevents early permanent deletion during retention. Recovering a deleted vault does not recreate its deleted RBAC assignments or Event Grid subscriptions. Recovery planning must include those integrations.

## 4.9 Secure files and scoped secrets

Use Azure Pipelines **Library** secure files for sensitive deployment files and restrict their protected-resource permissions and consuming pipelines. `DownloadSecureFile@1` downloads one file and exposes its path through the named task's `secureFilePath` output.

### Worked example: handling a signing file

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

## 4.10 Leak prevention and untrusted inputs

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

## 4.11 Scanning strategy and remediation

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

## 4.12 Advanced Security setup and evidence

The current product family distinguishes **GitHub Secret Protection** from **GitHub Code Security**, including their Azure DevOps offerings. Secret Protection includes credential detection and push protection. Code Security includes code and dependency capabilities. Microsoft's public AZ-401 outline still uses the older GitHub Advanced Security names for this family. Eligibility depends on repository visibility, platform, and purchased features.

In Azure DevOps, enable the product at organization, project, or repository scope. Repository setup appears under **Project settings > Repos > Repositories**. Bulk enabling existing repositories is separate from configuring future repository protection. Azure Repos historical secret scanning starts when Secret Protection is enabled; push protection applies to subsequent pushes.

Current Azure Repos CodeQL **default setup** scans its default branch without a custom build. **Advanced setup** allows custom builds, other branches, and selected pools. Default setup does not support Go or Swift; those need advanced setup.

### Worked example: compiled-code and dependency analysis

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

## 4.13 Defender for Cloud connections

Defender for Cloud connects repository and delivery context to security posture. In **Environment settings > Add environment**, select GitHub or Azure DevOps, choose the connector's subscription, resource group and region, authorize platform access, select discovery scope, and create the connection.

GitHub onboarding needs the appropriate Azure connector-creation permission and GitHub organization ownership. Azure DevOps requires Project Collection Administrator access, **Basic** or **Basic + Test Plans**, and third-party application access through OAuth enabled. Scope Security Reader to the connector or resource group for analysts who only review findings.

### Worked example: an empty connected inventory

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

## Domain 4 self-check

- Can you separate authentication, authorization, pipeline resource permission, and feature access? Diagnose each independently before increasing privileges.
- Can you choose a system-assigned identity, user-assigned identity, service principal, GitHub App, or PAT? Base the choice on hosting, lifecycle, scope, and supported trust.
- Can you explain an OIDC failure? Compare issuer, actual subject, audience, identity selection, and then target RBAC; `id-token: write` only enables assertion retrieval.
- Can you rotate a secret without exposing it? Check consumer version behavior, mappings, runtime delivery, logs, artifacts, and recovery dependencies.
- Can you read the CodeQL task order? Initialization precedes the observed build, dependency analysis follows restoration, and final analysis publishes findings.
- Can you explain why a connector or scanner is insufficient alone? Discovery, analysis, remediation ownership, and enforced merge conditions are distinct controls.

---

← [Domain 3: Build and release pipelines](domain-3-build-and-release.md) · [Home](../README.md) · [Domain 5: Instrumentation and AI operations](domain-5-instrumentation.md) →
