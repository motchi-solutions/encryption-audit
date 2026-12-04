# encryption-audit

[![ci](https://github.com/motchi-solutions/encryption-audit/actions/workflows/ci.yml/badge.svg)](https://github.com/motchi-solutions/encryption-audit/actions/workflows/ci.yml) [![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)

An agent skill that audits the encryption in your code and systems. It finds every use of cryptography and classes it as weak, quantum-vulnerable, safe or post-quantum-ready.
It explains what each finding means for your setup, tests it, and can migrate it step by step to current and post-quantum-safe standards.
It works with any AI coding agent that reads Agent Skills, and it has a read-only mode (`--ci`) that runs in a pipeline without any agent.

License: [AGPL-3.0](LICENSE). Changes: [CHANGELOG.md](CHANGELOG.md). Status: version 0.1.0, an early release. Please read the [limits](#limits) before you rely on it.

## Install

The skill is the folder [`skills/encryption-audit/`](skills/encryption-audit/). It is the only folder you need. Pick one route. Each route below was tested on 2026-12-03 or 2026-12-04 from a clean folder (Windows, with the versions shown).

**Claude Code plugin** (tested with Claude Code 2.1.336)

```
claude plugin marketplace add motchi-solutions/encryption-audit
claude plugin install encryption-audit@encryption-audit-skill
```

You can also type `/plugin marketplace add motchi-solutions/encryption-audit` and `/plugin install encryption-audit@encryption-audit-skill` inside Claude Code.

**`npx skills`** (the open [skills](https://www.npmjs.com/package/skills) installer; needs Node.js 22.20 or newer; tested with Node 26.14 and skills 1.10.1)

```
DO_NOT_TRACK=1 npx skills add motchi-solutions/encryption-audit --skill encryption-audit
```

Add `--agent claude-code`, `--agent codex` or `--agent cursor` to choose where it installs. **The `skills` command collects anonymous usage data.** `DO_NOT_TRACK=1` (or `DISABLE_TELEMETRY=1`) turns it off. This skill itself sends nothing.

**GitHub CLI** (`gh skill` is a **preview** feature and may change; tested with gh 2.104.0)

```
gh skill install motchi-solutions/encryption-audit encryption-audit@v0.1.0
```

Change `v0.1.0` to the release you want. It installs for the agent you choose with `--agent`, at project or user scope (`--scope`).

**By hand, from a release** (tested)

Download `encryption-audit-<version>.zip` from the [releases page](https://github.com/motchi-solutions/encryption-audit/releases), unzip it, and copy the `encryption-audit/` folder into your agent's skills folder. For Claude Code that is `~/.claude/skills/` (all projects) or `<project>/.claude/skills/` (one project). Other agents use other folders: check your tool's documentation.

If your agent has no skills folder, add a line to its rules file that says: "For crypto audits, read and follow `skills/encryption-audit/SKILL.md`."

You need Python 3.7 or newer for the scripts. `git` is needed for the edit modes and `--since`. `openssl` is optional: without it, certificate details are reported as unknown.

## Quick start

Open your project in your agent and say:

> Run encryption-audit on this repo.

That runs `--scan --report`. It is read-only, and writes `findings.json`, `report.md`, `cbom.json` and `results.sarif` to `.encryption-audit/`. No agent? Run the scanner directly:

```
python3 skills/encryption-audit/scripts/scan . --out .encryption-audit
python3 skills/encryption-audit/scripts/render-report .encryption-audit/findings.json --out .encryption-audit/report.md
```

## Options

| Option | Does | Edits source? |
|---|---|---|
| `--scan` | Finds and classes every crypto use | No |
| `--report` | Implications, exposure ranking, compliance mapping, migration plan | No |
| `--test` | Proves what is really in use | No (adds tests only with `--migrate`) |
| `--migrate --plan` | The plan, plus every change as a diff (`--migrate` alone means this) | No |
| `--migrate --guided` | Applies each diff only after you approve it | Yes, on a new branch |
| `--migrate --auto` | Applies code, config and test changes by itself. Live actions become steps for you | Yes, on a new branch |
| `--migrate --live` (**experimental**) | `--auto` plus live actions, each one confirmed by you. Not yet tested against real systems | Yes, plus live systems |
| `--ci` | Non-interactive, read-only scan for pipelines. Exit 0 pass, 1 findings, 2 error | No |

Modifiers: `--path <dir>`, `--out <dir>` (default `.encryption-audit/`), `--hosts <file>` (the only hosts live tests may touch), `--since <git-ref>`, `--resume`, `--baseline <file>`, `--fail-on <weak|new-qv|qv>`.

More: [options](skills/encryption-audit/references/options.md), [CI mode](skills/encryption-audit/references/ci-mode.md), [ignore file](skills/encryption-audit/references/ignore-file.md), [large repos](skills/encryption-audit/references/large-repos.md).

## What it checks

JavaScript/TypeScript, Python, Go, Java/Kotlin, C#/.NET, Rust, C/C++, PHP, Ruby, Swift/Obj-C, Android and Dart/Flutter. Terraform, CloudFormation, CDK, Pulumi, Bicep/ARM, Kubernetes, Helm, cert-manager, Istio, Linkerd, nginx, Apache, HAProxy, Envoy, Traefik, Caddy, database TLS settings, cloud KMS, CDN and load-balancer policies, Vault and cloud secret stores. Keys and certificates in the repo (private keys are reported by path and type only), JWT/JWKS, OAuth/OIDC, SAML, WebAuthn, webhooks, cookies, password hashing, random numbers, lockfiles, container images, CI signing, and the crypto your docs claim (compared with the code). Every external service the code talks to is listed. One detection file per area: [references/detection/](skills/encryption-audit/references/detection/).

## Sample outputs

In [examples/](examples/), made from a real run on the test fixtures: [sample-report.md](examples/sample-report.md), [sample-findings.json](examples/sample-findings.json), [sample.sarif](examples/sample.sarif), [sample-cbom.json](examples/sample-cbom.json), and a pipeline example, [ci-workflow.yml](examples/ci-workflow.yml).

## Privacy

**The skill sends nothing anywhere.** The scripts use no network and no telemetry, and the tests check that. (The `npx skills` installer, a separate tool, collects anonymous usage data unless you set `DO_NOT_TRACK=1`.) But your **AI agent does send the code it reads to its AI model provider**. Check your own agreements with that provider before you point an agent at sensitive code. The scripts never read `.env` values or secret stores, never print secrets, and report private keys by path and type only. Reports map where your keys live, so keep `.encryption-audit/` out of git (the repo's `.gitignore` already does this for this project).

## Disclaimer

This skill helps you find and fix crypto problems. It does **not** guarantee security. It is not a certified audit, and it is not legal or compliance advice. Compliance references in reports are guidance only. It can miss things. A clean report does not prove that nothing is wrong. A person should review findings and every migration diff.

## Limits

- The scanner matches patterns. It does not run your code, follow variables or resolve templates. It can miss things and can report names found in comments.
- It cannot see vendor defaults, cloud-console settings, or runtime settings. Those show as UNKNOWN, with what would settle them.
- Vendor and standards facts are date-stamped, with a source, and re-checked against primary sources on 2026-12-03: [standards-and-vendors.md](skills/encryption-audit/references/standards-and-vendors.md). A monthly job opens an issue when a fact is older than 180 days. **These facts are still marked VERIFY** because a primary source could not be read: FIPS 206 (FN-DSA) status, HQC status, the EU roadmap milestones, post-quantum support in Azure Key Vault, Managed HSM and Application Gateway, and post-quantum support in Oracle Cloud (OCI) services. In [compliance-mapping.md](skills/encryption-audit/references/compliance-mapping.md): PCI DSS 4.2.1, 3.5.1, 3.6/3.7 and 12.3.3, GDPR Article 32, and Quebec Law 25 section 10.
- `--migrate --live` is **experimental**. It and live handshake tests were not exercised against real systems.
- In `--ci`, findings in test code and claims in docs are reported but do not fail the build (use `--include-tests` for test code).
- Each rule has about one fixture line, so false-positive and miss rates on real code are not measured.

## Safety

Read-only unless you pick an edit mode. Edit modes need a git repo with a clean tree, work on a new `encryption-audit/<date>-<mode>` branch, make small commits, check each commit for secrets, and never push, rewrite history, change git config or skip hooks ([git-safety](skills/encryption-audit/references/git-safety.md)). Live actions need a yes for each single action, and some stay human steps always ([live-actions](skills/encryption-audit/references/live-actions.md)).

## Contribute

See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md). Everyone must follow the [Code of Conduct](CODE_OF_CONDUCT.md). To report a security problem, see [SECURITY.md](SECURITY.md). Maintainer setup: [MAINTAINERS.md](MAINTAINERS.md).

## License

[AGPL-3.0](LICENSE). Contributions are licensed under AGPL-3.0 too.
