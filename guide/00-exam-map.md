# Exam map and study approach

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

## A practical four-week route

| Week | Main work | Evidence to produce |
| --- | --- | --- |
| 1 | Work tracking, agent constraints, Git and policies | Linked change, reviewed PR and recovery rehearsal |
| 2 | Tests, packages, YAML and protected environments | CI evidence and a reproducible deployment artifact |
| 3 | Federation, secret handling and security scanning | Narrow identity, protected connection and inspected findings |
| 4 | Telemetry, AI investigations and recovery | Correlated trace, KQL result and reviewed mitigation plan |

Allocate extra practice to pipelines because of their weight, while revisiting identity and instrumentation during every deployment exercise. Adjust the schedule to your starting experience. Use current official docs when a feature is preview, renamed, plan-dependent or described with a scope-specific default.

## What to memorize and what to reason through

Memorize the exact boundaries that make artifacts readable: `needs` versus `dependsOn`, compile-time versus runtime Azure expressions, `id-token: write`, the distinction between `GITHUB_TOKEN` and an installed GitHub App, and the difference between a source instruction file and a platform-enforced restriction. Learn key file locations, task inputs and evidence surfaces through examples.

Reason through workload context: why a runner needs private access, whether a schema change allows rollback, how an error budget changes rollout pace, what a telemetry sample can actually prove, and whether an agent can safely carry out a requested action. Product-specific limits and rolling release details should be checked in current documentation rather than treated as timeless constants.

---

[Home](../README.md) · [Domain 1: Processes and communication](domain-1-processes-and-communication.md) →
