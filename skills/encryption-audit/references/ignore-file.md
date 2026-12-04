# Ignore file (`.encryption-audit-ignore`)

Use it to say "we know about this and accept it for now". It is a JSON file in the root of the scanned folder (or pass `--ignore-file <path>`). Its format is in [../schemas/ignore.schema.json](../schemas/ignore.schema.json).

## Rules

1. **Every entry needs a reason, an owner and an expiry date.** An entry without all three is an error (exit code 2).
2. An entry names **one** target:
   - `id`: a finding **fingerprint** from `findings.json` (12 characters). Fingerprints stay the same when line numbers move. They change if the rule, the file or the algorithm changes.
   - `pattern`: a `rule_id` and/or a `file` glob. Use this for a whole class of findings, such as a test folder.
3. **Expired entries are not applied.** The findings come back as active findings, and the report lists the expired entry so someone renews or fixes it.
4. **Ignored findings are never dropped silently.** They are listed in their own report section ("Ignored items") with the reason, owner and expiry. In SARIF they carry a suppression.
5. Keep expiry dates short (months, not years). Do not ignore a finding because it is inconvenient: write the real reason.
6. The agent may **suggest** entries. It must not add them without the user's yes, and it must never invent an owner. Ask who owns it.

## Example

```json
{
  "version": 1,
  "entries": [
    {
      "id": "3fa91c0b72de",
      "reason": "MD5 is used only as a cache key for static assets, not for security.",
      "owner": "web-platform team",
      "expires": "2027-03-01"
    },
    {
      "pattern": { "rule_id": "COM-HARDCODED-KEY", "file": "tests/*" },
      "reason": "Dummy values in unit tests. No real secrets.",
      "owner": "quality team",
      "expires": "2027-06-30"
    }
  ]
}
```

## Handling

- The ignore file maps weak spots too, so treat it like a report: review it in pull requests (CODEOWNERS can require it).
- Ignore a possible incident (a private key in the repo) only after the key has been rotated and removed. Otherwise fix it.
- To find a fingerprint: open `findings.json` and copy the `fingerprint` of the finding.
