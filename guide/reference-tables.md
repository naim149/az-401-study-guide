# High-yield reference tables

## Read the control boundary first

| Boundary | Key question | Evidence |
| --- | --- | --- |
| Work intent | What requirement/change is this? | Work item, issue and acceptance criteria |
| Source policy | Who may merge what? | Branch/ruleset settings and required checks |
| Execution | Which code runs on which worker? | Trigger, graph, runner and run logs |
| Authentication | Which principal is calling? | Token claims and selected identity |
| Authorization | What may that principal do? | Repository/resource roles and scopes |
| Promotion | Who permits target access? | Protected environment checks |
| Observation | What did users actually experience? | Metrics, logs, traces and incident evidence |

## Similar terms with different consequences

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

← [Artifact Reading Labs](artifact-reading-labs.md) · [Home](../README.md) · [Complete self-check](self-check.md) →
