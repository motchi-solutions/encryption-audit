# Live actions (`--migrate --live`)

> **Experimental.** These rules have not been tested against real systems. Tell the user this before you start. Prefer `--migrate --plan` or `--auto`, and run each action yourself if you doubt a step.

A **live action** is anything outside the repo: a cloud change, `terraform apply`, key rotation, certificate issue or revoke, a deploy, a vendor setting, a DNS change.

`--migrate --live` does everything `--auto` does, then handles live actions **one at a time**.

## For each action

1. **Name the environment.** The user must say which one (for example "staging" or "production"). Never guess it. Never change production unless the user has named it.
2. **Show the exact command.** The full text, with real arguments. No placeholders. No secrets in the text.
3. **Run a dry run first** if one exists: `terraform plan`, `aws ... --dry-run`, `kubectl diff` or `kubectl apply --dry-run=server`, `cdk diff`, `helm diff` or `helm upgrade --dry-run`. Show the result.
4. **Show the rollback.** The exact command or steps to undo it, and whether undo is really possible.
5. **Wait for an explicit "yes" for that single action.** A blanket "yes to all" is **not accepted**. If the user says it, reply that each action needs its own yes, and ask about the first one.
6. **Run it.** Check the result. Show a short summary.
7. **Log it.** Append to `--out/live-actions.log`.

## Things that always stay human steps (even in `--live`)

Write each of these into the plan as "do this yourself", with the steps. Do not run them.

- **Destroy or schedule deletion of any key.** (`kms schedule-key-deletion`, `terraform destroy` on key resources, Vault key delete, HSM key delete.)
- **Revoke a CA.** Or remove a CA from a trust store in production.
- **Delete data.** Objects, rows, backups, snapshots, secrets.
- **Any change to production** when the user has not named the environment.
- Disabling logging or audit trails.

## Log format

`live-actions.log`, one line per action, no secrets:

```
2026-12-03T14:02:11Z | env=staging | action=terraform apply (plan id abc123) | dry-run=yes | approved=yes | result=ok | rollback=terraform apply previous plan
2026-12-03T14:09:40Z | env=staging | action=aws elbv2 modify-listener | dry-run=none | approved=yes | result=failed (AccessDenied) | rollback=none needed
```

Rules for the log:

- Never write a secret, token, key, full certificate, or full ARN of a secret.
- Write failures too.
- Do not edit earlier lines.
- Keep the log out of git unless the user asks.

## Typical live actions for this skill

| Action | Dry run | Rollback | Note |
|---|---|---|---|
| Change a load balancer TLS policy | `terraform plan` / `aws elbv2 describe-ssl-policies` (read-only) | Apply the old policy name | Do not remove the classical fallback. |
| Create a new KMS key (new key type) | `terraform plan` | Leave the new key unused. **Do not delete it** (see above) | Key type cannot be changed in place. |
| Re-encrypt data under a new key | Dry run on a copy | Keep the old key until all data is verified | Never delete the old key in `--live`. |
| Issue a new certificate | CA's dry run or staging endpoint | Keep serving the old certificate | Overlap the old and new. |
| Add a second JWKS key | Show the new JWKS | Remove the new key from the set | Publish both for the overlap period. |
| Rotate a webhook secret | Show the overlap plan | Re-enable the old secret | Needs a partner that accepts two secrets. |

If a command is not listed and you are unsure whether it is safe, treat it as a human step.
