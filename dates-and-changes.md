# Dates and recent changes

Much AZ-400 material, and some early AZ-401 material, predates these changes. Everything below was checked against the linked official page on January 1, 2027. Some pages were read from copies saved in the preceding weeks, so confirm a date before you plan around it.

## Coming up

| Date | What happens | Why it matters for AZ-401 |
| --- | --- | --- |
| January 27, 2027 | [Azure DevOps global PATs stop working](https://devblogs.microsoft.com/devops/reduce-pat-usage-in-azure-devops-2026-refresh/) | Choose Microsoft Entra authentication, or a PAT scoped to one organization. One section of the [PAT documentation](https://learn.microsoft.com/en-us/azure/devops/organizations/accounts/use-personal-access-tokens-to-authenticate?view=azure-devops) still says December 1, 2026. |
| February 1, 2027 | [AZ-400 and DevOps Engineer Expert retire](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams) | AZ-401 leads to a separate certification. |
| February 2027 | [Azure DevOps public projects are restricted](https://learn.microsoft.com/en-us/azure/devops/organizations/projects/public-projects-retirement) | Inactive public projects start converting to private in March 2027. |
| February 27, 2027 | [Key Vault management API versions before 2026-02-01 retire](https://learn.microsoft.com/en-us/azure/key-vault/general/access-control-default) | New vaults created with the current API default to Azure RBAC. |
| July 1, 2027 | [The Azure DevOps issuer for workload identity federation retires](https://learn.microsoft.com/en-us/azure/devops/pipelines/release/configure-workload-identity?view=azure-devops) | New eligible service connections already use the Microsoft Entra issuer. |

## Already changed

| Since | What changed | Covered in |
| --- | --- | --- |
| July 1, 2026 | [Automatic deep investigation by the Observability Agent is billable](https://learn.microsoft.com/en-us/azure/azure-monitor/aiops/observability-agent-resource) | [5.5](guide/domain-5-instrumentation.md#55-observability-agent-setup-and-controlled-autonomy) |
| July 15, 2026 | [GitHub OIDC subjects include owner and repository IDs](https://docs.github.com/en/actions/reference/security/oidc) for new, renamed and transferred repositories | [4.3](guide/domain-4-security-and-compliance.md#43-secretless-federation) |
| October 28, 2026 | [GitHub Actions workflow lockfiles are generally available](https://blog.github.com/changelog/2026-10-28-github-actions-workflow-lockfiles-are-generally-available/) | [4.10](guide/domain-4-security-and-compliance.md#410-leak-prevention-and-untrusted-inputs) |
| October 28, 2026 | [Copilot cloud sessions work across GitHub, the CLI, VS Code and chat apps](https://blog.github.com/changelog/2026-10-28-work-from-anywhere-with-a-new-connected-copilot-cloud-experience/) | [2.4](guide/domain-2-source-control.md#24-treat-copilot-changes-as-governed-changes) |
| November 2026 | [Machine Configuration drops PowerShell support on some older Linux versions](https://learn.microsoft.com/en-us/azure/governance/machine-configuration/overview) | [3.9](guide/domain-3-build-and-release.md#39-infrastructure-and-machine-configuration) |
| November 10, 2026 | [.NET 8 and .NET 9 reached end of support](https://devblogs.microsoft.com/dotnet/dotnet-8-9-end-of-support/) | [3.2](guide/domain-3-build-and-release.md#32-testing-and-evidence-gates) |

## Changes to this guide

**January 1, 2027: first public edition.** Based on the November 5, 2026 edition I studied from, with these corrections:

- Added workflow lockfiles, which GitHub now recommends ahead of pinning actions to commit SHAs.
- Corrected the migration section: GitHub Enterprise Importer does migrate most repository branch policies.
- Rewrote the notes on Copilot content exclusions, pull request approval and cloud sessions.
- Clarified which Azure SRE Agent settings default to Review and which default to Autonomous.
- Added the Azure DevOps remote MCP endpoint, the Advanced Security merge checks and the rules for passing environment secrets to reusable workflows.
- Updated the action versions and .NET version in the examples.
- Added the skills checklist, this page and the source list.
- Added a single-file Markdown version, and a print edition with page numbers and drill answers at the back.
