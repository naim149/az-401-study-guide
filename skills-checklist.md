# Skills checklist

This page follows the public [AZ-401 skills outline](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-401), which Microsoft last updated on October 13, 2026. The wording is shortened, so read the official outline too. Fork the repository to tick the boxes in your own copy.

## 1. Processes and communication (15–20%)

**Flow of work**

- [ ] Structure the plan, build, deploy and operate phases ([1.1](guide/domain-1-processes-and-communication.md#11-plan-build-deploy-operate))
- [ ] Feedback cycles and notifications ([1.2](guide/domain-1-processes-and-communication.md#12-feedback-that-reaches-an-owner))
- [ ] Work tracking in Azure Boards ([1.3](guide/domain-1-processes-and-communication.md#13-board-and-backlog-configuration))
- [ ] Traceability across repositories, bugs and quality ([1.4](guide/domain-1-processes-and-communication.md#14-evidence-chain-for-a-change))

**Success metrics**

- [ ] Turn business goals into metrics for each delivery phase ([1.5](guide/domain-1-processes-and-communication.md#15-measure-outcomes-and-delivery-health))
- [ ] Write metric queries with AI assistance, then verify them ([1.6](guide/domain-1-processes-and-communication.md#16-validate-ai-generated-work-queries))

**Collaboration and communication**

- [ ] Project documentation: wikis, readmes, change logs, releases, licenses, code owners, diagrams ([1.7](guide/domain-1-processes-and-communication.md#17-documentation-as-maintained-project-evidence))
- [ ] Requirements and restrictions for agents, skills and loops ([1.8](guide/domain-1-processes-and-communication.md#18-bound-an-agent-task))
- [ ] Azure DevOps and GitHub MCP servers ([1.9](guide/domain-1-processes-and-communication.md#19-mcp-configuration-and-least-privilege))
- [ ] Integrations with webhooks, MCP servers and skills ([1.10](guide/domain-1-processes-and-communication.md#110-event-integration-and-tool-execution))
- [ ] Connect Azure Boards and GitHub repositories using MCP ([1.11](guide/domain-1-processes-and-communication.md#111-cross-system-work-and-repository-context))

## 2. Source control (10–15%)

**Branching strategies**

- [ ] Trunk-based, feature, release, worktree, Gitflow and GitHub flow ([2.1](guide/domain-2-source-control.md#21-branch-strategies-and-worktrees))
- [ ] Pull request workflows with branch policies and protection rules ([2.2](guide/domain-2-source-control.md#22-enforce-review-before-integration))
- [ ] Merge restrictions ([2.3](guide/domain-2-source-control.md#23-merge-history-and-bypass-controls))
- [ ] Branch rules for GitHub Copilot ([2.4](guide/domain-2-source-control.md#24-treat-copilot-changes-as-governed-changes))

**Repositories**

- [ ] Repository permissions ([2.5](guide/domain-2-source-control.md#25-match-access-to-responsibility))
- [ ] Tags ([2.6](guide/domain-2-source-control.md#26-tags-identify-release-commits))
- [ ] Code quality, coverage and links to work items ([2.7](guide/domain-2-source-control.md#27-trace-checks-to-the-reviewed-commit))
- [ ] Git hooks ([2.8](guide/domain-2-source-control.md#28-local-hooks-and-server-enforcement))
- [ ] Migration from Azure DevOps to GitHub ([2.9](guide/domain-2-source-control.md#29-migrate-source-and-collaboration-deliberately))
- [ ] Recovering or removing data with Git ([2.10](guide/domain-2-source-control.md#210-recover-work-without-confusing-history-operations))

## 3. Build and release pipelines (35–40%)

**Packages**

- [ ] Azure Artifacts or GitHub Packages ([3.1](guide/domain-3-build-and-release.md#31-packages-and-immutable-releases))
- [ ] Feeds, views and upstream sources ([3.1](guide/domain-3-build-and-release.md#31-packages-and-immutable-releases))
- [ ] SemVer and CalVer ([3.1](guide/domain-3-build-and-release.md#31-packages-and-immutable-releases))
- [ ] Versioning pipeline artifacts ([3.1](guide/domain-3-build-and-release.md#31-packages-and-immutable-releases))

**Testing**

- [ ] Quality and release gates, including Copilot and MCP assistance ([3.2](guide/domain-3-build-and-release.md#32-testing-and-evidence-gates), [3.5](guide/domain-3-build-and-release.md#35-reuse-and-protected-environments))
- [ ] Local, unit, integration and load tests ([3.2](guide/domain-3-build-and-release.md#32-testing-and-evidence-gates))
- [ ] Test tasks, agents and results ([3.2](guide/domain-3-build-and-release.md#32-testing-and-evidence-gates))
- [ ] Code coverage ([3.2](guide/domain-3-build-and-release.md#32-testing-and-evidence-gates))

**Pipelines and workflows**

- [ ] Azure Pipelines or GitHub Actions ([3.3](guide/domain-3-build-and-release.md#33-execution-platforms-and-private-networks))
- [ ] Agent and runner infrastructure ([3.3](guide/domain-3-build-and-release.md#33-execution-platforms-and-private-networks))
- [ ] Azure Pipelines with GitHub repositories ([3.4](guide/domain-3-build-and-release.md#34-triggers-and-job-graphs))
- [ ] YAML pipelines written with Copilot ([3.4](guide/domain-3-build-and-release.md#34-triggers-and-job-graphs))
- [ ] Triggers ([3.4](guide/domain-3-build-and-release.md#34-triggers-and-job-graphs))
- [ ] Parallel jobs and multi-stage order ([3.4](guide/domain-3-build-and-release.md#34-triggers-and-job-graphs))
- [ ] Templates, task groups, variables and variable groups ([3.5](guide/domain-3-build-and-release.md#35-reuse-and-protected-environments))
- [ ] Checks and approvals on environments ([3.5](guide/domain-3-build-and-release.md#35-reuse-and-protected-environments))
- [ ] GitHub Agentic Workflows ([3.6](guide/domain-3-build-and-release.md#36-github-agentic-workflows))

**Deployments**

- [ ] Blue-green, canary, ring, progressive exposure, feature flags and A/B testing ([3.7](guide/domain-3-build-and-release.md#37-progressive-deployment-and-recovery))
- [ ] Ordered dependency deployments ([3.7](guide/domain-3-build-and-release.md#37-progressive-deployment-and-recovery))
- [ ] Low downtime: load balancing, slot swaps and rolling deployment ([3.7](guide/domain-3-build-and-release.md#37-progressive-deployment-and-recovery))
- [ ] Hotfix path ([3.7](guide/domain-3-build-and-release.md#37-progressive-deployment-and-recovery))
- [ ] Resiliency and recovery ([3.7](guide/domain-3-build-and-release.md#37-progressive-deployment-and-recovery))
- [ ] Containers, binaries, scripts and database tasks ([3.8](guide/domain-3-build-and-release.md#38-application-artifacts-and-database-changes))

**Infrastructure as code**

- [ ] IaC and configuration management strategy ([3.9](guide/domain-3-build-and-release.md#39-infrastructure-and-machine-configuration))
- [ ] Configuration of application infrastructure ([3.9](guide/domain-3-build-and-release.md#39-infrastructure-and-machine-configuration))

**Maintenance**

- [ ] Failure rate, duration and flaky tests ([3.10](guide/domain-3-build-and-release.md#310-pipeline-health-optimization-and-retention))
- [ ] Cost, time, performance and reliability ([3.10](guide/domain-3-build-and-release.md#310-pipeline-health-optimization-and-retention))
- [ ] Retention of artifacts and dependencies ([3.10](guide/domain-3-build-and-release.md#310-pipeline-health-optimization-and-retention))

## 4. Security and compliance (15–20%)

**Authentication and authorization**

- [ ] Service principals or managed identities ([4.1](guide/domain-4-security-and-compliance.md#41-identity-selection-and-lifetime))
- [ ] GitHub Apps, `GITHUB_TOKEN` and PATs ([4.2](guide/domain-4-security-and-compliance.md#42-github-authentication))
- [ ] Secretless authentication from pipelines and workflows ([4.3](guide/domain-4-security-and-compliance.md#43-secretless-federation))
- [ ] Azure DevOps service connections and PATs ([4.4](guide/domain-4-security-and-compliance.md#44-service-connections-and-personal-access-tokens))
- [ ] Permissions and access levels ([4.5](guide/domain-4-security-and-compliance.md#45-permissions-and-feature-access))
- [ ] Projects and teams ([4.6](guide/domain-4-security-and-compliance.md#46-projects-and-teams))

**Sensitive information**

- [ ] Key Vault in Azure Pipelines and GitHub Actions ([4.7](guide/domain-4-security-and-compliance.md#47-key-vault-integration))
- [ ] Secrets, keys and certificates ([4.8](guide/domain-4-security-and-compliance.md#48-secret-key-and-certificate-lifecycle))
- [ ] Secure files and GitHub secrets ([4.9](guide/domain-4-security-and-compliance.md#49-secure-files-and-scoped-secrets))
- [ ] Preventing leaks ([4.10](guide/domain-4-security-and-compliance.md#410-leak-prevention-and-untrusted-inputs))

**Scanning**

- [ ] Security, vulnerability and compliance scanning strategy ([4.11](guide/domain-4-security-and-compliance.md#411-scanning-strategy-and-remediation))
- [ ] Dependency, code and secret scanning on both platforms ([4.12](guide/domain-4-security-and-compliance.md#412-advanced-security-setup-and-evidence))
- [ ] Defender for Cloud DevOps security ([4.13](guide/domain-4-security-and-compliance.md#413-defender-for-cloud-connections))

## 5. Instrumentation (15–20%)

**Monitoring Azure DevOps and GitHub**

- [ ] Dashboards for flow, cycle time, lead time and recovery time ([5.1](guide/domain-5-instrumentation.md#51-flow-dashboards-and-recovery-evidence))
- [ ] Azure Monitor and Log Analytics integration ([5.2](guide/domain-5-instrumentation.md#52-connect-monitoring-to-engineering-work))
- [ ] GitHub insights and charts ([5.3](guide/domain-5-instrumentation.md#53-github-insights-and-chart-scope))
- [ ] Alerts for Azure Pipelines and GitHub Actions events ([5.4](guide/domain-5-instrumentation.md#54-pipeline-events-and-notification-routing))

**Monitoring Azure workloads with AI agents**

- [ ] Azure Copilot Observability Agent ([5.5](guide/domain-5-instrumentation.md#55-observability-agent-setup-and-controlled-autonomy))
- [ ] Azure SRE Agent deployment and configuration ([5.6](guide/domain-5-instrumentation.md#56-sre-agent-identities-roles-and-setup))
- [ ] Investigating and resolving SRE Agent issues ([5.7](guide/domain-5-instrumentation.md#57-sre-incident-response-and-action-verification))

**Analyzing metrics**

- [ ] CPU, memory, disk and network ([5.8](guide/domain-5-instrumentation.md#58-infrastructure-signal-interpretation))
- [ ] Application performance from telemetry ([5.9](guide/domain-5-instrumentation.md#59-application-telemetry-and-performance-diagnosis))
- [ ] Distributed tracing with Application Insights ([5.10](guide/domain-5-instrumentation.md#510-trace-correlation-and-dependency-causality))
- [ ] GitHub Copilot agent logs ([5.11](guide/domain-5-instrumentation.md#511-copilot-session-logs-and-telemetry-collection))
- [ ] Natural-language and KQL queries ([5.12](guide/domain-5-instrumentation.md#512-natural-language-analysis-and-kql-verification))
