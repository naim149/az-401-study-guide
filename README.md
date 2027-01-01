# AZ-401 study guide

A free, independent study guide for **Exam AZ-401: Designing and Implementing Microsoft Agentic DevOps Solutions**, the exam behind *Microsoft Certified: Agentic DevOps Engineer Expert*.

I'm [Naim Saad](https://github.com/naim149). I wrote this guide to prepare for AZ-401 and [earned the certification](https://learn.microsoft.com/en-us/users/naimsaad-8776/credentials/7c68d4918cefc90d). This public edition was rechecked against Microsoft and GitHub documentation on January 1, 2027.

> [!IMPORTANT]
> This is not an exam dump. It contains no real exam questions, answer choices or recollections of the exam. Everything here comes from Microsoft's public skills outline and public product documentation, and every scenario is an original teaching example. This project is not affiliated with or endorsed by Microsoft or GitHub.

## Start here

| Chapter | Exam weight | What you will practice |
| --- | --- | --- |
| [Exam map and study approach](guide/00-exam-map.md) | | How to study, and a four-week route |
| [1. Processes and communication](guide/domain-1-processes-and-communication.md) | 15–20% | Traceability, metrics, documentation, MCP servers, limits for agents |
| [2. Source control](guide/domain-2-source-control.md) | 10–15% | Branching, policies, Copilot pull requests, migration, Git recovery |
| [3. Build and release pipelines](guide/domain-3-build-and-release.md) | **35–40%** | Packages, tests, YAML, agentic workflows, deployment, Bicep |
| [4. Security and compliance](guide/domain-4-security-and-compliance.md) | 15–20% | Identity, OIDC federation, Key Vault, scanning |
| [5. Instrumentation and AI operations](guide/domain-5-instrumentation.md) | 15–20% | Observability Agent, SRE Agent, tracing, KQL |
| [Artifact reading labs](guide/artifact-reading-labs.md) | | Three scenarios that cross domains |
| [Reference tables](guide/reference-tables.md) | | Control boundaries and terms that are easy to confuse |
| [Complete self-check](guide/self-check.md) | | What you should be able to explain before you book |

Three more pages help you plan:

- [**Skills checklist**](skills-checklist.md): every skill area in Microsoft's outline, linked to the section that covers it. Fork the repo and tick them off.
- [**Dates and recent changes**](dates-and-changes.md): retirements and product changes that make older AZ-400 and AZ-401 material wrong.
- [**Sources**](sources.md): the official pages behind each chapter.

Prefer one document?

- [**Everything in one Markdown file**](AZ-401-study-guide.md), for searching, saving or loading into your notes app.
- [**Print edition (PDF)**](print/az-401-study-guide.pdf), with page numbers, drill answers at the back and a printable checklist.

## How the guide works

Most sections teach one decision, and the worked examples follow the same pattern:

1. A short scenario and a small artifact, such as YAML, KQL, Bicep or a Git command.
2. **What to notice** in the artifact, and how to interpret it.
3. A **near miss**: the setting or tool that looks right but does not meet the requirement.
4. A **mini drill** with a hidden answer. Answer it aloud before you open it.

The near misses matter most. AZ-401 covers two platforms with overlapping vocabulary, so much of the work is telling neighbouring controls apart: `needs` and `dependsOn`, authentication and authorization, an agent's instructions and its permissions.

## Exam status

Checked on January 1, 2027:

- **AZ-401 appears to be out of beta.** Microsoft updated its certification page on December 29, 2026, and it no longer carries the beta label it still had on December 21.
- The exam is in English, and the passing score is 700.
- Microsoft listed no learning path, course or Practice Assessment for it yet. A Practice Assessment usually follows within 8 weeks of an exam leaving beta.
- **AZ-400 and the DevOps Engineer Expert certification retire on February 1, 2027.**

Check the [official certification page](https://learn.microsoft.com/en-us/credentials/certifications/agentic-devops-engineer-expert/) and [official study guide](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/az-401) before you book.

## Found a mistake?

These products change monthly. Please [open an issue](../../issues) with a link to the official page that shows the current behavior. See [CONTRIBUTING.md](CONTRIBUTING.md). Please do not post exam content.

If the guide helps you, a star makes it easier for the next person to find.

I also wrote a [GH-600 study guide](https://gist.github.com/naim149/a8aa41c7468685b7d984822c38863aae) for the GitHub Agentic AI Developer exam.

## License

The guide is shared under [CC BY 4.0](LICENSE): use, adapt and translate it, with credit. Product names and trademarks belong to their owners.
