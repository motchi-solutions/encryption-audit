# Changelog

All notable changes to this project are written here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [semantic versioning](https://semver.org/).

## [Unreleased]

## [0.1.0] - 2026-12-03

### Added
- The `encryption-audit` agent skill (`skills/encryption-audit/`), with the options `--scan`, `--report`, `--test`, `--migrate` (`--plan`, `--guided`, `--auto`, `--live`) and `--ci`, and the modifiers `--path`, `--out`, `--hosts`, `--since`, `--resume`, `--baseline` and `--fail-on`.
- A read-only scanner (`scripts/scan`) with about 225 rules for 12 language groups, infrastructure, keys and certificates, identity and tokens, supply chain and docs. It writes `findings.json`, `cbom.json` (CycloneDX 1.7) and `results.sarif` (SARIF 2.1.0).
- Converters `to-sarif` and `to-cbom`, and `check-staleness`, which flags facts older than 180 days.
- An ignore file (`.encryption-audit-ignore`) where each entry needs a reason, an owner and an expiry date. Expired entries are reported again.
- Baselines, incremental scans (`--since`), resumable scans of large repos, and a list of skipped files.
- Compliance mapping (guidance only) to PCI DSS, FIPS 140-3, HIPAA, PIPEDA, Quebec Law 25, GDPR, NIST IR 8547, CNSA 2.0 and the Canada CCCS roadmap.
- Eight migration playbooks, git-safety rules and live-action rules.
- Standards and vendor facts with source links and dates, or VERIFY labels.
- Test fixtures, expected findings, trigger evals and `tests/run-tests`.
- GitHub setup: CI, a monthly stale-facts check, a release workflow, issue and pull request templates, CODEOWNERS and Dependabot for GitHub Actions.
- A Claude Code plugin manifest and marketplace file.

### Known gaps
- `--migrate --live` and live `--test` handshakes were not exercised against real systems.
- Some vendor and standards facts are marked VERIFY.

[Unreleased]: https://github.com/motchi-solutions/encryption-audit/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/motchi-solutions/encryption-audit/releases/tag/v0.1.0
