# Changelog

All notable changes to this project are written here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses [semantic versioning](https://semver.org/).

## [Unreleased]

## [0.1.1] - 2026-12-04

### Fixed
- Change logs and release notes (`CHANGELOG*`, `HISTORY*`, `NEWS*` and similar) are no longer read by the doc rules, so old mentions of MD5 or SHA-1 no longer produce WEAK findings.
- Claims found in docs are now priority `review` and never fail `--ci`.
- Findings in test code (`tests/`, `testdata/`, `*_test.go`, `test_*.py`, `*.spec.js` and similar) get a `test-code` flag and do not fail `--ci`. Use the new `--include-tests` to count them. A private key in test data still counts.
- Evidence text keeps long action and path names (for example `uses: github/codeql-action/init@v4`) and still redacts tokens that contain digits.
- `node-forge` is flagged below 1.4.1, matching current GitHub advisories (it was 1.3.0).
- The release workflow cuts the link lines from the release notes. A test covers it.
- Scripts with a shebang are executable in git (the scanner now has its shebang line). A test covers it.
- The Code of Conduct contact is a private email (`contact@motchi.ca`) with a copy-paste report format, instead of a public issue.
- The marketplace file has a description.

### Changed
- Re-checked every VERIFY fact against primary sources on 2026-12-03. Updated: NIST IR 8547 (final, 2026-10-27), Canada CCCS roadmap, OpenSSL 3.5 (LTS until 2030-04-08), OpenSSH 10.0, Go 1.24, JDK 24, AWS ALB and NLB PQ policy names, AWS KMS and ACM, Google Cloud load balancers (on by default since October 2026), Azure Front Door, Akamai and Fastly. Corrected the Windows row: "ML-KEM-1024 only" is the CNSA 2.0 planning list, not a Windows limit.
- Inline VERIFY notes in playbooks, detection docs and scanner fix texts are settled: confirmed facts are written in with sources, and vague ones now say what to check.
- `--migrate --live` is labelled experimental in the skill, the options and the README.
- README install section: commands for the Claude Code plugin, `npx skills`, `gh skill` (preview) and a manual copy, each tested, with minimum versions and a telemetry note for the `skills` installer.

### Known gaps
- `--migrate --live` and live `--test` handshakes are still not exercised against real systems.
- Still marked VERIFY because a primary source could not be read: FIPS 206 and HQC status, the EU roadmap milestones, post-quantum support in Azure Key Vault, Managed HSM and Application Gateway, and in Oracle Cloud (OCI). Compliance rows: PCI DSS 4.2.1, 3.5.1, 3.6/3.7 and 12.3.3, GDPR Article 32, Quebec Law 25 section 10.
- A trial on three public repositories (Flask, Express, Gin) found no misses, but those repositories hold little crypto code, so recall is not measured.
- Each rule has about one fixture line, so false-positive rates on real code are not measured.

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

[Unreleased]: https://github.com/motchi-solutions/encryption-audit/compare/v0.1.1...HEAD
[0.1.1]: https://github.com/motchi-solutions/encryption-audit/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/motchi-solutions/encryption-audit/releases/tag/v0.1.0
