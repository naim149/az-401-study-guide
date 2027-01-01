# Artifact Reading Labs

These cumulative labs connect multiple domains. State the expected behavior before reading the interpretation. They are original scenarios built from product documentation.

## Lab 1: the green deployment with missing test evidence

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

## Lab 2: successful login and denied secret read

**Scenario:** A GitHub deployment job exchanges an OIDC assertion successfully. It then receives a permission error while reading a Key Vault secret. The job has `contents: read` and `id-token: write`.

**Artifact/workflow:** Inspect the identity selected by Azure Login, the actual vault authorization model, the identity's scoped data-plane role/access policy, and the network path to the vault. Keep the federated issuer/subject/audience separate from the resource authorization evidence.

**What to notice:** Token exchange establishes who is calling. The vault separately decides whether that principal can read the secret. An identity identifier or subscription role is not automatically the right secret data permission.

**Interpretation:** Grant the minimum required secret-read capability to the correct principal at an appropriate scope and verify the network path. If login already succeeds, replacing federation with a client secret does not repair missing data access.

**Near miss:** `id-token: write` enables assertion retrieval; it grants neither Azure Contributor nor Key Vault secret access. Giving subscription Owner is an unnecessarily broad response to a narrowly diagnosed failure.

<details>
<summary><b>Mini drill:</b> The secret exists but the request times out instead of returning a permission error. What would you do?</summary>

Check DNS, firewall/private access and runner reachability before treating it as the same RBAC problem.

</details>

## Lab 3: a plausible incident explanation needs evidence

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

← [Domain 5: Instrumentation and AI operations](domain-5-instrumentation.md) · [Home](../README.md) · [High-yield reference tables](reference-tables.md) →
