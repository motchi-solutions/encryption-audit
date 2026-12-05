# Audit and backlog for release 0.5.0

This file is the stable list of what to build next so the skill is complete and works on real systems. It is a plan, not a change. Nothing in it is applied yet. It lives on branch `release/0.5.0` until the release is cut.

- Written: 2026-12-05. Based on skill version 0.4.0 (CHANGELOG 2026-12-04).
- How it was made: the skill's references and scanner were compared with a public short video on the post-quantum switch (posted 2026-12-03, labelled "AI content"), then the video's newer claims were checked with web search. Nothing here is taken from the video alone.
- How to use it: pick an item by ID, build it, add the tests named in it, then change its Status. Keep the IDs stable. Do not renumber. Add new items at the end of their section.
- Rules that still apply to every item (from AGENTS.md): date-stamp every fact with a source link and `last verified`, or write `VERIFY`; every new pattern needs a fixture, an expected file and a row in `references/detection/`; no network calls in scripts; run `python3 tests/run-tests` before a pull request; no attribution lines in commits.

Status values: `todo`, `doing`, `done`, `dropped (reason)`.

## 1. What was checked and what held up

These parts of the skill agree with the video and with sources. No work is needed. They are listed so nobody re-checks them for nothing.

| Topic | Result | Status |
|---|---|---|
| FIPS 203, 204, 205 approved 2024-08-13 | Matches `standards-and-vendors.md` | no work |
| NIST IR 8547 final 2026-10-27: deprecate RSA, ECDSA and EdDSA after 2030, disallow after 2035 | Matches the standards file | no work |
| Hybrid group X25519MLKEM768, OpenSSL 3.5+ needed on server and client | In `03-hybrid-pq-tls.md` and `testing.md` | no work |
| Pinned nginx curve list blocks the hybrid | Scanner rule `WS-CURVES` flags `ssl_ecdh_curve X25519:prime256v1;` as QUANTUM-VULNERABLE, P2 (tested 2026-12-05) | no work |
| Old Kyber names | `X25519Kyber768Draft00` is reported as UNKNOWN (tested 2026-12-05) | no work |
| OpenSSH 10.0 default `mlkem768x25519-sha256` | In the standards file and in `m_ssh_algos` | no work |
| Key exchange first, because of "record now, decrypt later" | P2 rule in `classification.md` | see D-01 for one open question |
| JWT asymmetric signing | Rule `ID-JWT-ASYM` | no work |

## 2. Gaps found (build these first)

### G-01 VPN configs are not scanned (scanner gap)
- Evidence: on 2026-12-05 a scan of sample strongSwan (`ike=aes256-sha256-modp2048`), WireGuard (`[Interface]`) and OpenVPN (a `dh` line pointing at a DH parameters file) configs reported no finding for any of them. The video lists VPN configs in its "find every RSA and curve key" step.
- Build: a new detection group `vpn` with rules for IKE and IPsec DH groups (modp and ecp groups are classical key exchange: QUANTUM-VULNERABLE), weak IKE or ESP algorithms (WEAK), OpenVPN `dh`, `tls-version-min`, `cipher`/`data-ciphers`, `tls-groups`, and WireGuard (Curve25519, so QUANTUM-VULNERABLE; the preshared key option is a known mitigation, say so in the fix text). Cover strongSwan (`ipsec.conf`, `swanctl.conf`), OpenVPN (`*.ovpn`, `*.conf`), WireGuard (`wg*.conf`), and common Terraform or cloud VPN resources if they are easy to match.
- Files: `scripts/rules.py` (new group and mappers), `references/detection/vpn.md` (new), the detection index if one exists, `tests/fixtures/vpn/`, `tests/expected/`, `tests/recall/`.
- Acceptance: each sample above produces one finding with the right class and a fix text; a safe look-alike (for example IKE with `curve25519` plus a documented PQ option) is not flagged WEAK; `python3 tests/run-tests` passes.
- Status: todo

### G-02 Google and Cloudflare 2029 targets are missing from the standards file
- Evidence from search on 2026-12-05 (secondary sources; the primary pages were not read yet, so these rows must say `VERIFY` until they are):
  - Google: 2029 target for its post-quantum migration, blog post dated 2026-03-25. A Google Cloud roadmap (2026-08) targets 2029, with store-now-decrypt-later mitigation by end of 2027 and Private CA in 2027. https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/
  - Cloudflare: announced 2026-04-07 that it aims to be fully post-quantum, including authentication, by 2029. Staged plan reported: post-quantum authentication to origins mid-2026, Merkle Tree Certificates for visitor connections mid-2027, Cloudflare One early 2028. https://blog.cloudflare.com/post-quantum-roadmap and https://www.helpnetsecurity.com/2026/04/07/cloudflare-post-quantum-authentication/
- Build: read both primary pages, add rows to `references/standards-and-vendors.md` under "National and regional roadmaps" (or a new "Vendor timelines" table) with `last verified`, and use them in the report timeline (see N-03).
- Acceptance: `check-staleness` passes; each row has a source link and a date, or `VERIFY`.
- Status: todo

### G-03 Two numbers in the standards file are out of date or missing
- Cloudflare row says "over 60% by February 2026". Coverage of the 2026-04-07 announcement says over 65% of human traffic is post-quantum encrypted. Update the row from the primary page, with its date.
- Add the qubit estimate for breaking RSA-2048: under 1 million noisy qubits (Gidney, 2025-05, arXiv:2505.15917), down from 20 million (Gidney and Ekerå, 2019). It is a resource estimate, not a built machine. Sources: https://arxiv.org/abs/2505.15917 and https://research.google/pubs/how-to-factor-2048-bit-rsa-integers-with-less-than-a-million-noisy-qubits/ (seen through search results only on 2026-12-05; read the paper abstract before writing it as fact).
- Where: `references/standards-and-vendors.md`, and one plain sentence in `references/implications.md` ("no quantum computer can do this today; the estimate fell by about 20 times").
- Status: todo

### G-04 OpenSSH 10.1 warning is not documented
- Fact: OpenSSH 10.1 (released 2025-10-06) prints a warning when a connection does not use a post-quantum key exchange ("connection is not using a post-quantum key exchange algorithm"). Sources: https://www.openssh.com/txt/release-10.1 and https://openssh.com/pq.html (seen in search results 2026-12-05, not read in full).
- Do not write: the option name `WarnWeakCrypto`. It came from one third-party guide and was not found in the official notes. Check the `ssh_config(5)` man page first.
- Build: add the version and the warning to the OpenSSH row in the standards file; add a short "what the warning means and how to fix it (upgrade the server, or set `KexAlgorithms` with the hybrid first)" note to `03-hybrid-pq-tls.md`; add the warning text to `references/testing.md` as something a live check can see.
- Status: todo

## 3. Facts to verify before they enter the skill

Seen in the video or in search results, not confirmed from a primary source. Until then the skill keeps saying "many current browsers" and "OpenSSH 10.0 and later".

| Claim | Where it came from | What to check | Status |
|---|---|---|---|
| Hybrid X25519MLKEM768 is on by default in Chrome 131+, Edge 131+, Firefox 132+, Safari 26+ | Video, 2026-12-03 | Each vendor's release notes. Note the per-platform differences (for example mobile versus desktop) | VERIFY |
| OpenSSL 3.5.x patch number and date shown in the video (3.5.6, 2026-04-07) | Video terminal sample | openssl-library.org release list. Illustrative only; do not copy | VERIFY |
| OpenSSH 10.3 is current | Video terminal sample | openssh.com release notes | VERIFY |
| Android 17 adds ML-DSA signature protection | Search result, 2026-12-05 | Android developer release notes | VERIFY |
| Google adjusted its threat model to put authentication (signatures) early | Search result, 2026-12-05 | Primary Google post. Feeds D-01 | VERIFY |

## 4. Design questions (decide, then write the decision here)

### D-01 Is "key exchange first, signatures later" still the right default?
- The skill's P2 rule treats key exchange as the urgent part (record now, decrypt later) and signatures as plan-later. That is still right for confidentiality.
- Both Google and Cloudflare now say their 2029 targets include authentication (see G-02), and NIST IR 8547 dates for signatures are the same 2030 and 2035. Long-lived signatures (root and intermediate CAs, firmware and code signing, long-lived certificates, document signatures) cannot be fixed quickly once a quantum computer exists.
- Decision needed: add a priority rule for long-lived trust anchors and signing keys (for example P2 when the key or certificate outlives 2030 or cannot be rotated), and say why in `classification.md`. Keep short-lived tokens low priority.
- Acceptance: the rule is written in `classification.md`, the scanner sets the priority for at least CA, code-signing and long-lived certificate findings, and there is a fixture for each.
- Status: todo (decision first)

### D-02 What counts as "done" for a hybrid migration?
- Today the skill tells people to turn on the hybrid group and test with `s_client`. Decide what evidence a report accepts as proof: a live handshake showing the negotiated group, a config check, or a vendor statement. Write one table in `03-hybrid-pq-tls.md`. N-08 depends on this decision.
- Status: todo

## 5. Nice to have (ordered by value, not by effort)

### N-08 The skill should be able to carry out the TLS migration, not only describe it
- What is true today: `references/migration/03-hybrid-pq-tls.md` gives steps and example config lines for nginx, HAProxy and Go, and the scanner finds the endpoints that need work. No script generates or checks a TLS config change. In `--migrate --guided` or `--auto` the agent has to write each diff by hand from the prose, so the result depends on the run. (This was read from the reference and options files on 2026-12-05. Run a real `--migrate --auto` on a sample repo first and record what it does today, so this item starts from facts.)
- Build, in this order:
  1. **Recipes.** One tested recipe per target: nginx, HAProxy, Apache, Envoy, Caddy, Go `crypto/tls`, and sshd `KexAlgorithms`. Each recipe is a function from "found config line" to "patched config line" and always keeps the classical fallback (hybrid first, then X25519, then P-256). Example: `ssl_ecdh_curve X25519:prime256v1;` becomes `ssl_ecdh_curve X25519MLKEM768:X25519:prime256v1;`.
  2. **Version gate.** Before a recipe writes a diff, check that the build can use it: OpenSSL 3.5+ for nginx, Apache, HAProxy, Envoy; Go 1.24+; OpenSSH 10.0+ for the default. Read the version from Dockerfiles, package pins, lockfiles and CI images. If it is too old or unknown, write a "upgrade first" step into the plan and write no config diff, so the change never breaks a server that cannot start with the new group.
  3. **IaC policies.** For load balancer policies in Terraform, CloudFormation or CDK, patch the policy name to a PQ variant (the AWS ELB policy family and the Google Cloud `post-quantum-key-exchange` setting are in the standards file). Applying it stays a `--migrate --live` step with its own yes.
  4. **Rollback diff.** Write a reverse diff next to each patch in `diffs/`, and record in `migration-log.md` which one undoes which.
  5. **Before and after proof.** With `--test` and a `--hosts` file, run the `s_client` hybrid check and the `-groups X25519` fallback check before and after the change, and put both results in `test-results.md`. This is the evidence rule from D-02. Without `--hosts`, say plainly that only the config was checked.
  6. **Report.** The migration section lists, per endpoint: patched, needs upgrade first, vendor-controlled, or human step.
- Do not build: anything that changes a live server outside the existing `--live` rules; any pure post-quantum group without a classical fallback (AGENTS.md rule).
- Files: `scripts/` (new `tls-recipes` module and a version-gate helper), `references/migration/03-hybrid-pq-tls.md`, `references/options.md`, `references/testing.md`, `tests/fixtures/tls/`, `tests/expected/`.
- Acceptance: for each target there is a fixture where the recipe produces the expected patch and an old-version fixture where it refuses; a patched config still contains a classical group (a test checks this); `--migrate --auto` on the sample repo writes the patches and the reverse diffs; `python3 tests/run-tests` passes.
- Status: todo

### N-01 Local capability check for the audit machine
- The video's first step only works if the auditor's own OpenSSL is 3.5 or newer; otherwise `s_client` never offers the hybrid and a good server looks bad. Add to `scripts/preflight`: read `openssl version`, and if it is older than 3.5, say that live group checks will give false "not hybrid" results and mark such findings `needs-openssl`. Optionally list `openssl list -kem-algorithms` output in the preflight report.
- Acceptance: a test with a fake older `openssl` on PATH shows the warning; no network calls.
- Status: todo

### N-02 Inventory view in the report
- Add a short "key and certificate inventory" section that groups findings the way the video does: TLS certificates (algorithm and size), SSH keys (host and user, public key files only), JWT and token signing, VPN (after G-01), and key exchange per endpoint. Each row: where, algorithm, class, priority, owner if known.
- Check first that the scanner already finds `*.pub` SSH keys and RSA certificates (public files only; never open private keys). Add rules and fixtures where it does not.
- Files: `references/report-template.md`, `scripts/render-report`, tests for the renderer.
- Status: todo

### N-03 Deadline timeline in the report
- One small table in the report with the dates the user may care about: NIST IR 8547 (2030, 2035), federal deadlines already in the standards file, EU roadmap (2026, 2030, 2035), Canada (2031, 2035), and vendor targets from G-02. Each date comes from the standards file, so it stays dated.
- Make it opt-out for users who do not want policy dates.
- Status: todo

### N-04 Handshake size and middlebox note, with a test recipe
- `03-hybrid-pq-tls.md` already warns that the hybrid key share adds about 1 KB. Add a short recipe to find which hop breaks (client to CDN, CDN to origin, proxy to backend) using the `-groups` fallback test, so a failure leads to a fix and not a rollback.
- Status: todo

### N-05 Myth line for the report
- One plain sentence in `implications.md`: "quantum key distribution is a different thing; the fix is new maths on normal hardware (ML-KEM), not quantum hardware." The video makes the same point and users ask.
- Status: todo

### N-06 Better SSH coverage
- `m_ssh_algos` handles `KexAlgorithms` lists. Add: detect `sntrup761x25519-sha512` as hybrid PQ (already allowed, add a fixture), detect OpenSSH version in Dockerfiles and package pins (below 10.0 means no hybrid default; shares the version gate in N-08), and add a fix text about the 10.1 warning (G-04).
- Status: todo

### N-07 Vendor table gaps
- Not checked yet in the standards file: IBM Cloud, Azure CDN, Oracle (documented only as "not documented as of 2026-12-04"), rustls, BoringSSL, Java hybrid TLS groups, Apache and HAProxy and Envoy exact version support. Check each from a primary source or write `VERIFY`.
- Status: todo

## 6. Carried over from earlier releases

From the "Known limits" and the standards file's own caveats. Still open.

| Item | Why it matters | Status |
|---|---|---|
| `--ci` pass path has only run on repos that fail | The "all clear" result is only tested by the repo's own tests, not in the field | todo |
| `--migrate --live` is experimental and untested on real systems | Live actions change real systems; it needs a field test before it is called stable | todo |
| CNSA 2.0 dates come from secondary sources only (NSA PDF returned HTTP 403 on 2026-12-03) | Government customers rely on these dates | todo |
| FN-DSA (Falcon) and HQC have no draft yet | Re-check the NIST PQC page at each release. Keep them out of PQ-READY until final | todo |
| PCI DSS: check the PCI SSC site for the current version; the v4.0 to v4.0.1 summary of changes was not read | Reports must not call v4.0.1 "current" if it is not | todo |
| Claude plugin directory listing is pending Anthropic's organization verification | Install route is limited until it is live | todo |

## 7. Release checklist for 0.5.0

1. Decide D-01 and D-02 and write the decisions in this file.
2. Build G-01 to G-04 first. They close the gaps seen against the video and the sources.
3. Verify every row in section 3 from a primary source, or leave it as `VERIFY` and say so in the report text.
4. Build N-08 (TLS migration that runs) once D-02 is decided; it is the biggest step from "tells you what to do" to "does it". Build the other nice-to-haves that fit; move the rest to the 0.6.0 audit file.
5. `python3 tests/run-tests` and `python3 skills/encryption-audit/scripts/check-staleness` both pass.
6. Update CHANGELOG, bump the version, open a pull request from `release/0.5.0`. Never push to `main`.
7. Re-run a scan on the sample VPN, nginx and SSH files from this audit and keep the results as fixtures.

## 8. Sources used for this audit (seen through search results on 2026-12-05 unless noted)

- Google: https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/
- Cloudflare: https://blog.cloudflare.com/post-quantum-roadmap
- Help Net Security on Cloudflare: https://www.helpnetsecurity.com/2026/04/07/cloudflare-post-quantum-authentication/
- Gidney, 2025: https://arxiv.org/abs/2505.15917
- OpenSSH: https://www.openssh.com/txt/release-10.1 and https://openssh.com/pq.html
- The public short video (posted 2026-12-03). Its frames were read locally; the file is not in this repo.
