# Contributing

Thank you for helping. Please read [AGENTS.md](AGENTS.md) first. It has the detailed rules.

## Add a detection pattern

1. Add the rule to `skills/encryption-audit/scripts/rules.py` with `R(...)`. The ID is `AREA-WHAT`. Pick the class from [classification.md](skills/encryption-audit/references/classification.md). Use `conf="Medium"` or `"Low"` when a match can be a false hit, and `sens=True` when the line could hold a secret.
2. Add a fake example line to a fixture in `tests/fixtures/<area>/`.
3. Run `python3 tests/run-tests --bless <fixture>` and **read the diff** of `tests/expected/<fixture>.json`.
4. Add a row to `skills/encryption-audit/references/detection/<area>.md`.
5. Run `python3 tests/run-tests`.

## Add a migration playbook

Add `skills/encryption-audit/references/migration/NN-name.md` with steps, code patterns per language, tests, rollback and vendor dependencies. Keep the hard rules (see AGENTS.md). Link it from `SKILL.md`.

## Add or update a vendor fact

Edit `skills/encryption-audit/references/standards-and-vendors.md` (or `compliance-mapping.md`). Give a source link and `Last verified: YYYY-MM-DD`, or write `VERIFY`. Change the date only when you re-checked the source. There is an issue form for outdated facts.

## Run the tests and evals

```
python3 tests/run-tests
```

Python 3.7 or newer. Nothing to install. The runner covers the fixtures, schemas, features, git rules in every mode, and the trigger evals in `tests/evals/` (29 lines that must trigger the skill and 28 that must not). The trigger check is a simple word match. Please also try new lines in a real agent.

## Regenerate the samples

`examples/sample-*` must equal a fresh scan of `tests/fixtures`. Copy the fixtures **outside** the git repo (so the commit line reads `none`), let `make_generated` in `tests/run-tests` add the generated files, scan the copy, run `render-report`, and copy the four outputs back. `python3 tests/run-tests` fails if they are stale.

## Pull request checklist

- [ ] `python3 tests/run-tests` passes
- [ ] No secrets, no private details
- [ ] New facts have a source link and a date, or VERIFY
- [ ] New patterns have a fixture, an expected result and a docs row
- [ ] `CHANGELOG.md` has a line for the change

## License

Contributions are licensed under AGPL-3.0, the same as the project (see [LICENSE](LICENSE)).

Everyone taking part must follow the [Code of Conduct](CODE_OF_CONDUCT.md).
