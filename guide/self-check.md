# Complete self-check

For each domain, produce a short explanation and a piece of evidence:

- Processes: trace an incident to a work item, PR and release. Write a bounded agent task with allowed tools, stop conditions and required evidence. Explain how you verify an AI-generated query.
- Source control: select a branch strategy, protect the target, rehearse `revert` and `reflog` recovery in a disposable repository, and explain what a migration does not automatically preserve.
- Pipelines: draw the dependency graph, identify trigger semantics, run a failed-test exercise, preserve the tested artifact, and explain a rollback that is unsafe because of database state.
- Security: separate token issuance, resource roles and pipeline authorization; choose a secretless path; identify which scanner detects code, dependency and secret risks.
- Instrumentation: select the correct telemetry scope, read a distributed transaction, distinguish agent permissions from mode, and define what proves mitigation worked.

If an explanation depends entirely on a product name, revisit its worked example. Readiness means being able to select the control, explain the nearby wrong choice and identify the evidence that the control worked.

---

← [High-yield reference tables](reference-tables.md) · [Home](../README.md)
