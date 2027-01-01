# Domain 2: Source control

**Exam weight: 10–15%** · [All domains](../README.md#start-here)

**In this chapter**

- [2.1 Branch strategies and worktrees](#21-branch-strategies-and-worktrees)
- [2.2 Enforce review before integration](#22-enforce-review-before-integration)
- [2.3 Merge history and bypass controls](#23-merge-history-and-bypass-controls)
- [2.4 Treat Copilot changes as governed changes](#24-treat-copilot-changes-as-governed-changes)
- [2.5 Match access to responsibility](#25-match-access-to-responsibility)
- [2.6 Tags identify release commits](#26-tags-identify-release-commits)
- [2.7 Trace checks to the reviewed commit](#27-trace-checks-to-the-reviewed-commit)
- [2.8 Local hooks and server enforcement](#28-local-hooks-and-server-enforcement)
- [2.9 Migrate source and collaboration deliberately](#29-migrate-source-and-collaboration-deliberately)
- [2.10 Recover work without confusing history operations](#210-recover-work-without-confusing-history-operations)
- [Domain 2 self-check](#domain-2-self-check)

Source control supports safe parallel work, reproducible releases and accountable review. The main decision is usually not which command exists, but which operation preserves the intended history and which control actually enforces a requirement. Apply the same evidence standard to changes written by people and agents.

## 2.1 Branch strategies and worktrees

Trunk-based development integrates small changes frequently into the main line. Short-lived feature branches can provide review isolation without turning into long-running forks of development. Feature flags let incomplete behavior remain unavailable to users while related code is integrated.

Release branches maintain a supported version separately from ongoing development. Every hotfix needs an explicit propagation plan so another supported version does not retain the same defect. GitHub flow is a lightweight branch, commit, review and merge workflow. Gitflow names a more structured release-oriented workflow family; its extra branches are useful only when stabilization and parallel maintenance justify their coordination cost. Branch names are conventions, not a universal product requirement.

### Worked example: separate a hotfix checkout

An unfinished feature must remain intact while a fictional login defect is repaired.

```bash
git worktree add -b hotfix/login ../login-hotfix main
git worktree list
```

**What to notice:** This creates a new checkout and branch without switching the original working directory.

**Interpretation:** Worktrees share repository object storage, while working files and indexes are separate.

**Near miss:** A worktree is not a second independent repository or a security sandbox.

<details>
<summary><b>Mini drill:</b> Why might checking out the same branch in another worktree fail?</summary>

Git normally prevents the same branch being checked out in two worktrees simultaneously.

</details>

Review the hotfix, validate it, and deliberately apply it to other affected release lines. The extra checkout reduces interruption; it does not decide which versions need the correction.

## 2.2 Enforce review before integration

A pull request is a review mechanism; a required policy makes the review an integration condition. In Azure Repos, required branch policies direct changes through PR completion. Configure minimum reviewers, linked work items, comment resolution, build validation, external status checks and required reviewer inclusion according to the risk.

Policy editing requires Project Administrators membership or repository `Edit policies` permission. Do not give broad policy-editing access merely to let someone contribute a fix.

GitHub can require approvals, code-owner review, successful checks and resolved conversations. Make required job names unambiguous across workflows so the intended status can be identified. Decide what happens to an approval after new changes arrive: stale approval dismissal or approval of the latest reviewable push keeps an old review from silently covering new code.

| Requirement | Enforcing control | Weak substitute |
| --- | --- | --- |
| Reviewed change | Required approving reviews | Merely requesting a reviewer |
| Passing integration build | Required build/status check | A comment saying tests passed |
| Owned sensitive files | Required code-owner review | CODEOWNERS without enforcement |

After a reviewed PR receives a security-sensitive commit, inspect the fresh checks and qualifying approval. The merge box or policy evaluation is the evidence of eligibility; a conversation message is not.

## 2.3 Merge history and bypass controls

Separate history shape from review quality. A signed commit proves a signature relationship; it does not make the graph linear. A squash merge changes history shape; it does not prove independent review.

Azure Repos allows its supported merge strategies by default. **Limit merge types** can constrain PR completion. Basic merge creates a merge commit; squash condenses the source changes into one new target commit; rebase and fast-forward replays source commits without a merge commit; rebase with merge commit replays commits and adds a merge commit.

### Worked example: linear history with real review

A repository requires two independent reviewers and no merge commits.

```text
History requirement -> allow a compatible squash or rebase merge
Review requirement  -> require two qualifying approvals
Quality requirement -> require the intended successful checks
Bypass review       -> inspect every exempt role or actor
```

**What to notice:** Each requirement needs its own control.

**Interpretation:** Linear history cannot stand in for approvals.

**Near miss:** A default merge button choice can be changed unless enforcement constrains it.

<details>
<summary><b>Mini drill:</b> Would requiring signed commits satisfy the history requirement?</summary>

No; a signed merge commit still creates nonlinear history.

</details>

GitHub branch protection disables force pushes and deletion by default. Admins and bypass roles are normally exempt unless protection applies to them explicitly. Only one branch protection rule applies at a time, while multiple rulesets can apply together. Inspect applicable rules and bypass grants before concluding that a required condition is enforced for every actor.

## 2.4 Treat Copilot changes as governed changes

Copilot-produced changes should pass the same relevant review and validation boundaries. The cloud agent can push only to one branch: the PR branch it was mentioned on, or a new `copilot/` branch. It cannot mark its own PR ready for review, approve it or merge it, and the person who asked Copilot for the PR cannot count as its approver. Workflows on its pushes wait for someone with write access to approve the run, unless that is configured otherwise. It is subject to repository branch protections and rulesets.

Protect agent instructions, skill definitions, custom-agent profiles and MCP configuration with ownership review. These files influence future tool use and behavior, so a change to them can matter beyond the immediate application diff. Protect `CODEOWNERS` itself as well.

Some restrictions, such as specific author requirements, can prevent the agent from working. Diagnose the particular conflict before granting a bypass; an unrestricted bypass can invalidate the intended gate. Also, do not treat Copilot content exclusions as a security boundary. GitHub documents them as a guardrail for the tools it controls: third-party MCP servers and clients may not respect them, and indirect file access may not be detected.

GitHub made a connected Copilot cloud experience generally available on paid plans from October 28, 2026. A cloud task can start on github.com, GitHub Mobile, the CLI, VS Code, Slack or Teams, and runs in a cloud sandbox by default. Product names and screens are still settling, so reason from the parts that do not change: identity, permissions, required checks and human review.

A useful scenario is a PR that changes both application code and `.github/copilot-instructions.md`. Review the application result and the future behavioral change separately; one passing build cannot judge whether the revised agent instructions are appropriate.

## 2.5 Match access to responsibility

Azure Repos individual repositories inherit permissions from the project-level **All Repositories** entry, and branches inherit a subset of repository permissions. Inspect effective access and group membership before making changes.

`Not set` does not grant or deny access by itself. `Allow` grants a permission unless an applicable Deny overrides it. `Deny` generally overrides grants obtained through other group membership. An overly broad group denial can therefore affect users who also belong to a permitted group.

Azure Repos distinguishes `Contribute`, `Create branch`, `Create tag`, `Edit policies`, `Manage permissions`, `Force push` and policy-bypass permissions. Current Azure DevOps Services no longer gives branch creators `Edit policies` automatically.

| GitHub role | Typical responsibility | Important limit |
| --- | --- | --- |
| Read or Triage | Observe or organize collaboration | Triage does not grant code push access |
| Write | Contribute code | Sensitive administration remains separate |
| Maintain or Admin | Manage a repository or its sensitive settings | Maintain is not equivalent to unrestricted Admin |

For example, a support team organizing issues can use Triage rather than Write. Developers can push with Write without receiving authority to remove protections. Remember that an access level or product subscription and a repository permission answer different questions: entitlement is not authorization to modify every resource.

## 2.6 Tags identify release commits

A branch moves as development progresses; a release tag should identify a specific tested commit. Creating a tag does not compile, publish or deploy anything. Match the tag's target commit with the artifact's source identity before treating it as release evidence.

`git tag NAME` creates a lightweight reference. `git tag -a NAME -m MESSAGE` creates an annotated tag object. `git tag -s` signs a tag, while `git tag -v` verifies it. Annotation and signing are separate properties.

For a lab release, create an annotated `v2.4.0` tag on the intended commit, inspect it with `git show` and compare the target with the build record. A signature is useful provenance evidence, but still does not establish that the software is correct.

Use GitHub tag rulesets to constrain creation, updates and deletion of release tags. Moving a published release tag can undermine reproducibility and surprise consumers using the previous target. Treat a correction as a release-management decision with an explicit record, not an invisible pointer adjustment.

## 2.7 Trace checks to the reviewed commit

A complete review connects the work item or issue to the PR and connects test or quality evidence to the current reviewed commit. A passing badge can be stale, can belong to another branch, or can represent an optional check.

Azure Repos work-item linking and build validation are distinct policies. The first establishes the work relationship; the second evaluates the build. GitHub similarly distinguishes required checks from comments or uploaded reports.

A coverage report can show which code was exercised. It does not prove the assertions were useful, and uploading a report does not automatically enforce a required threshold. If a threshold is a release condition, configure an appropriate check and require its success.

When inspecting a PR, follow the evidence in order: intended work, current change, corresponding build/run, test and quality result, then candidate artifact. Ask which commit produced each result. If the evidence cannot answer that question, an attractive percentage or green icon is not enough.

## 2.8 Local hooks and server enforcement

Git hooks provide fast feedback at defined Git operations. By default Git looks in `$GIT_DIR/hooks`; `core.hooksPath` can point elsewhere. On platforms that require executable permission, a nonexecutable hook is ignored. A shared hook file can live in the repository, but the configuration that activates it must be established for each clone.

### Worked example: reject a failing local check

A fictional repository has an existing lint command.

```bash
git config core.hooksPath .githooks
```

The `.githooks/pre-commit` file contains:

```bash
#!/bin/sh
npm run lint
```

**What to notice:** Its exit status determines whether the commit continues.

**Interpretation:** A nonzero pre-commit result aborts the commit.

**Near miss:** Developers can bypass pre-commit with `--no-verify`, so it is not the central enforcement boundary.

<details>
<summary><b>Mini drill:</b> Where should a mandatory lint requirement also run?</summary>

In CI, with its result required before merge.

</details>

`commit-msg` receives the proposed message file and can validate it; `pre-push` validates before a push. These are different moments and serve different goals. Do not confuse Git hooks with agent hooks: a Git hook reacts to a Git operation, while an agent hook can react to an agent tool event. Neither name implies the other event system.

## 2.9 Migrate source and collaboration deliberately

First decide what must move. Git source and references are only part of a repository's working context. Pull requests, work-item links, permissions, protections and pipeline connections can require different handling.

GitHub Enterprise Importer supports Azure DevOps Cloud to GitHub Enterprise Cloud. Azure DevOps Server needs a supported intermediate migration or a source-and-history-only route. Supported repository data includes Git history, PRs, PR user history, work-item links and PR attachments. Repository branch policies are migrated too, except user-scoped and cross-repository policies. Git LFS objects must be pushed separately afterward, and repository permissions need to be set up again because the access models differ.

A practical migration sequence is:

- Inventory repositories and decide the target organization and batches.
- Arrange the documented source and destination credentials and an owner or granted migrator role.
- Generate and inspect the migration script; run a trial.
- Compare branches, tags, history, PRs and links.
- Set up teams and permissions, check the migrated branch policies and fill the gaps; verify build and Boards connections.
- Inspect trial logs and schedule cutover. Freeze source writes before the final migration, then verify the destination before opening it for normal writes.

GitHub Enterprise Importer does not perform a delta migration. Changes made after the captured source state do not automatically appear in the migrated repository. Use a deliberate write freeze for the final migration or an explicitly reconciled change process; do not assume a second import incrementally synchronizes an already active destination.

```powershell
gh ado2gh inventory-report --ado-org SOURCE_ORG
gh ado2gh generate-script --ado-org SOURCE_ORG `
  --github-org TARGET_ORG --output migration.ps1
```

The generated script is PowerShell. The `--all` option can include extra tasks such as pipeline rewiring, teams and Boards integration; inspect the generated operations before execution. A successful repository import does not automatically convert every Azure Pipeline to GitHub Actions.

A mirror clone and push can transfer Git references but do not preserve the full PR collaboration history or reconstruct access settings. Choose that narrower route only when its scope satisfies the requirement.

## 2.10 Recover work without confusing history operations

Select a recovery operation by what should change: history, the index or the working files.

| Operation | Effect | Appropriate use |
| --- | --- | --- |
| `git revert` | Adds an inverse commit | Undo a shared change while retaining history |
| `git restore --source=REV -- PATH` | Restores selected file content | Recover a file without moving a branch |
| `git reset --soft` | Moves HEAD, retaining index and files | Rework local commits |
| `git reset --mixed` | Also resets the index | Keep file edits but unstage them |
| `git reset --hard` | Also replaces working content | Only when loss of local changes is intended |

With restore, `--staged` selects the index; without it, the default destination is the working tree. A hard reset can destroy local work. It is not a substitute for reviewing which content should be retained.

### Worked example: rescue a lost commit

In a disposable lab, an accidental reset made a useful commit unreachable from the current branch.

```bash
git reflog
git worktree add -b rescue/feature ../feature-rescue <verified-sha>
```

**What to notice:** Reflog records local reference movements, which can reveal the lost commit. Verify its identity before creating the rescue checkout.

**Interpretation:** The new branch preserves a reference so the work can be inspected.

**Near miss:** Reflog is local history, not proof that every collaborator or remote retains the same record.

<details>
<summary><b>Mini drill:</b> If the bad commit was already shared, what is usually clearer for undoing its effect?</summary>

A reviewed revert commit.

</details>

Removing a file today does not remove older committed copies. For an exposed credential, revoke or rotate it first. If history cleanup is necessary, coordinate the rewrite, changed commit identities and affected clones. Old clones or forks can retain or reintroduce content. Neither a revert nor `.gitignore` erases prior revisions.

## Domain 2 self-check

Explain why a worktree is not a sandbox, why CODEOWNERS needs enforcement, why a migration needs permission verification, and why revert is not secret erasure. Then choose between restore, reset and revert for a file recovery, a local commit repair and an already-shared defect. State which data each operation preserves before using it.

---

← [Domain 1: Processes and communication](domain-1-processes-and-communication.md) · [Home](../README.md) · [Domain 3: Build and release pipelines](domain-3-build-and-release.md) →
