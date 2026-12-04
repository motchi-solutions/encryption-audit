# Security policy

This skill reads other people's code and can edit files, so mistakes in it matter.

## What to report

- A way the skill could **leak a secret** (print a key, token or password, or write one to a file).
- A way the skill could be **tricked by scanned content** (prompt injection in a file that makes an agent run an unwanted command).
- A way a script could change files, use the network, or run a command it should not.
- A git-safety gap (push, rewrite history, discard a user's changes, skip hooks) or a live-action gap (an action that could run without its own yes).
- A wrong fact that could give users a false sense of safety.

A missed detection or a false hit is a normal bug. Please open a regular issue with a small fake example. Never put real secrets in an issue.

## How to report

Use **GitHub private vulnerability reporting**: the "Report a vulnerability" button on the Security tab of this repository (https://github.com/motchi-solutions/encryption-audit/security/advisories/new). Do not open a public issue for a security problem.

Include what you found, how to reproduce it with fake data, and what you think the impact is.

## What to expect

Response target: **VERIFY with maintainers** (see [MAINTAINERS.md](MAINTAINERS.md)). No response time is promised until the maintainers confirm one.

## Supported versions

| Version | Supported |
|---|---|
| 0.1.x (latest) | Yes |
| Older | No |

## Design choices that help

- Scripts use only the standard library, never use the network, and are read-only.
- Scanned content is treated as data. Private keys are reported by path and type only.
- Edit modes work on a new branch, never push, and ask before each live action.
- `tests/run-tests` checks that scripts import no network module and that outputs hold no secret text.
