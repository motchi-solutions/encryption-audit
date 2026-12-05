# Listing text

Ready to paste when a listing is submitted. Check each listing's current rules before you submit. The Claude plugin directory submission is in progress (2026-12-04): it is waiting on Anthropic's Verified-organization review. Nothing here is live yet.

## Name

encryption-audit

## Short description (one line)

Finds weak and quantum-vulnerable encryption in your code, config and docs, and plans the fix.

## Description

encryption-audit is an agent skill that checks how a project uses encryption. It reads your code, config and documentation, and tells you what is weak, what will break when quantum computers arrive, and what to do first.

**What it does**
- Scans for weak algorithms, bad key handling, weak randomness, unsafe TLS settings and certificate problems.
- Marks each finding as safe, weak, quantum-vulnerable, ready for post-quantum, or unknown.
- Writes a report, a cryptographic bill of materials (CycloneDX 1.7) and SARIF results for GitHub code scanning.
- Plans the migration to post-quantum encryption, and can make the changes on a separate branch with your approval.
- Runs a deeper full audit that tracks coverage, so you can see what was and was not checked.

**Safe by design**
- The scanner only reads. It never prints secret values, and it can skip secret-looking files entirely.
- Edits happen on a separate branch. Live changes need your yes, one at a time.
- Standard-library Python only. No network calls in the scripts. An optional, opt-in step runs your own tools' version commands, and a vendor tool may contact its vendor.

**Good to know**
- It is guidance, not a certified audit or legal advice.
- Facts about standards and vendors carry a date and a source.

## Details

| Field | Value |
|---|---|
| Version | 0.4.0 |
| License | AGPL-3.0 |
| Author | Motchi Solutions |
| Source | https://github.com/motchi-solutions/encryption-audit |
| Needs | Python 3.7 or newer. `git` for edit modes. `openssl` is optional |
| Suggested tags | security, encryption, cryptography, post-quantum, audit, compliance |

## Images

- `ms-logo-512.png` (512 x 512) and `ms-logo.svg`: the Motchi Solutions logo, copied from the Motchi website.

## License note

The project is AGPL-3.0. If a listing does not accept that license, do not change it on your own. Ask the project owner first.
