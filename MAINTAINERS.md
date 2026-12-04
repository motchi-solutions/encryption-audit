# Maintainers

Owner team: `@motchi-solutions/pqc-skill-admin`.

## One-time GitHub setup (files cannot do this)

1. **Ruleset on `main`.** Turn it on **after the first commit has been pushed**: Settings, Rules, Rulesets, new branch ruleset targeting `main` with
   - require a pull request before merging;
   - require status checks to pass (the `test` job of `ci`);
   - require 1 approval from CODEOWNERS (`.github/CODEOWNERS` names the owner team);
   - block force pushes;
   - restrict deletions.
2. **Security features** (turned on for this repository on 2026-12-03: secret scanning, push protection, private vulnerability reporting and Dependabot alerts; re-check them if the repo moves or changes visibility) (Settings, Code security): turn on **secret scanning with push protection**, **private vulnerability reporting** (SECURITY.md and the issue chooser point to it), and **Dependabot alerts**. Dependabot version updates are configured for GitHub Actions in `.github/dependabot.yml`.
3. **Actions permissions.** Allow GitHub Actions to create issues and releases for this repository. The workflows ask only for the permissions they need.
4. **Contacts.** Code of Conduct reports come by email to `contact@motchi.ca`, using the format in `.github/CONDUCT_REPORT_FORMAT.md`. The Motchi admins monitor that mailbox regularly. Security reports use private vulnerability reporting. The response target is 3-5 business days (in SECURITY.md).

## Releases

1. Use semantic versioning (semver): patch for fixes and fact updates, minor for new rules, options or playbooks, major for breaking output changes (for example a new findings schema version).
2. Update `CHANGELOG.md`: move items from `[Unreleased]` into a new `## [X.Y.Z] - YYYY-MM-DD` section. Update the version in `.claude-plugin/plugin.json` and in `skills/encryption-audit/scripts/scan` (`SKILL_VERSION`), `sarif_lib.py` and `cbom_lib.py`.
3. Run `python3 tests/run-tests` and `python3 skills/encryption-audit/scripts/check-staleness`.
4. Tag from `main`: `git tag vX.Y.Z` then `git push origin vX.Y.Z`. The `release` workflow runs the tests, takes the notes from the changelog and publishes a zip of `skills/encryption-audit`.

## Self-scan and the ignore file

CI scans this repository with its own scanner (`--ci`). The only accepted items are in `.encryption-audit-ignore`: the generated samples in `examples/`, which quote the weak test fixtures. The skill's own folder is skipped by the scanner. The entry's owner is the CODEOWNERS team and it expires within a year. **When it expires, CI fails on purpose**: re-check the reason and renew the date (keep it to about 6 months), or fix the finding. Never add an entry for production code without a real reason and a named owner.

## Vendor and standards facts

The owner of the facts in `references/standards-and-vendors.md` and `references/compliance-mapping.md` is `@motchi-solutions/pqc-skill-admin`. The `stale-facts` workflow opens an issue every month when a fact is older than 180 days or has no date. Re-check the source, update the row and its date, and close the issue.
