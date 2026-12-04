<!-- Produced by a real run on a sample folder made of the test fixtures (js, python, iac, web-servers, identity-tokens, docs, supply-chain, databases, keys-certs) plus an example ignore file:
     scripts/scan sample-app --out out
     scripts/render-report out/findings.json --out report.md --date 2026-12-04
     This is the unedited first draft. In a real run the agent reviews it and adds the impact and owners. -->

# Encryption audit report

Scan of this folder. Commit: `none`. Date: 2026-12-04. Tool: encryption-audit 0.1.1.

## 1. Summary

- Total findings: **123**
- WEAK: 57
- QUANTUM-VULNERABLE: 34
- UNKNOWN: 13
- SAFE: 15
- PQ-READY: 4

How to read this: WEAK means fix now. QUANTUM-VULNERABLE means safe today but breakable later by a large quantum computer. UNKNOWN means the files could not settle it.

## 2. Inventory

| Area | WEAK | QUANTUM-VULNERABLE | UNKNOWN | SAFE | PQ-READY |
|---|---|---|---|---|---|
| cloud-kms-cdn-lb | 1 | 0 | 0 | 0 | 0 |
| common | 9 | 2 | 2 | 3 | 2 |
| databases | 5 | 1 | 0 | 0 | 0 |
| docs | 0 | 0 | 2 | 0 | 0 |
| iac | 7 | 3 | 0 | 0 | 1 |
| identity-tokens | 5 | 3 | 3 | 2 | 0 |
| js | 7 | 4 | 0 | 4 | 0 |
| keys-certs | 2 | 6 | 0 | 0 | 0 |
| python | 8 | 7 | 0 | 4 | 0 |
| supply-chain | 4 | 2 | 6 | 0 | 0 |
| tls-config | 2 | 1 | 0 | 0 | 0 |
| web-servers | 6 | 2 | 0 | 0 | 0 |

## 3. WEAK: fix now

| ID | Where | What | Confidence | Fix |
|---|---|---|---|---|
| F-0001 | databases/db.env.example:1 | DB TLS not enforced (disable) | High | Use sslmode=verify-full |
| F-0002 | databases/db.env.example:2 | Database TLS off | Medium | Turn TLS on and verify the server certificate |
| F-0004 | databases/db.env.example:4 | Plain-text service URL | Medium | Use rediss://, amqps://, ldaps://, sftp:// or mqtts:// |
| F-0005 | databases/db2.env.example:1 | DB TLS not enforced (preferred) | High | Use VERIFY_IDENTITY |
| F-0006 | databases/db2.env.example:2 | Database certificate checks off | Medium | Trust the real CA instead |
| F-0013 | docs/app.py:5 | Fast hash used for passwords | Medium | Use Argon2id, with rehash-on-login |
| F-0014 | docs/app.py:5 | MD5 | High | Use SHA-256 (or SHA-3) |
| F-0015 | docs/app.py:6 | AES-ECB | High | Use AES-256-GCM or ChaCha20-Poly1305 |
| F-0016 | docs/app.py:7 | Legacy TLS method | High | Use ssl.create_default_context() and set minimum_version to TLSv1_2 or higher |
| F-0020 | iac/gcp.tf:2 | GCP SSL policy COMPATIBLE | Medium | Use MODERN or RESTRICTED |
| F-0022 | iac/main.tf:3 | RSA key size setting | Medium | Use 3072 or more, or move to ECDSA |
| F-0024 | iac/main.tf:12 | Legacy load balancer TLS policy | High | Use a TLS 1.2+ policy, or a policy with PQ in its name (for example ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09) |
| F-0026 | iac/main.tf:21 | CloudFront minimum TLS | High | Use TLSv1.2_2021 or newer |
| F-0028 | iac/pulumi.ts:1 | TLS 10 | High | Set the minimum to TLS 1.2 (TLS 1.3 where clients allow) |
| F-0029 | iac/stack.ts:1 | CDK CloudFront legacy TLS | High | Use SecurityPolicyProtocol.TLS_V1_2_2021 or newer |
| F-0030 | iac/template.yaml:6 | Legacy load balancer TLS policy | High | Use a TLS 1.2+ policy, or a policy with PQ in its name (for example ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09) |
| F-0031 | iac/template.yaml:12 | CloudFront minimum TLS | High | Use TLSv1.2_2021 or newer |
| F-0032 | iac/web.bicep:4 | TLS 10 | High | Set the minimum to TLS 1.2 or higher |
| F-0034 | identity-tokens/auth.js:2 | JWT alg=none | High | Reject alg=none. Pin the allowed algorithms |
| F-0039 | identity-tokens/more.js:1 | HMAC-MD5 | High | Move to HMAC-SHA256 |
| F-0040 | identity-tokens/more.js:2 | JWT signature not verified | High | Always verify the signature |
| F-0043 | identity-tokens/saml.xml:1 | SAML SHA-1 signature | High | Use rsa-sha256 or better |
| F-0045 | identity-tokens/settings.py:1 | Session cookie without Secure flag | Medium | Set it to true |
| F-0047 | js/app.js:3 | MD5 | High | Use SHA-256 (or SHA-3) |
| F-0049 | js/app.js:5 | RSA/DH/DSA (under 2048 bits) | Medium | Use RSA 3072+ or move to ECDSA/ML-DSA |
| F-0051 | js/app.js:7 | TLS certificate checks off | High | Remove it. Trust a private CA with the ca option instead |
| F-0052 | js/app.js:8 | Hardcoded key or secret | Medium | Move it to a secret manager or KMS and rotate it |
| F-0054 | js/more.js:1 | SHA-1 | High | Use SHA-256 (or SHA-3) |
| F-0056 | js/more.js:3 | RSA PKCS#1 v1.5 encryption | High | Use RSA-OAEP, then plan ML-KEM |
| F-0059 | js/more.js:6 | Diffie-Hellman | High | Use X25519 now and hybrid ML-KEM when possible |
| F-0063 | js/more.js:10 | Legacy TLS method | High | Remove secureProtocol and set minVersion to TLSv1.2 or higher |
| F-0064 | js/more.js:11 | Session cookie without Secure flag | Medium | Set secure: true |
| F-0068 | keys-certs/ssh/id_dsa_demo.pub:1 | SSH DSA public key | High | Replace with an Ed25519 key |
| F-0071 | keys-certs/sshd_config:1 | SSH ciphers list allows weak algorithms | High | Remove CBC, 3DES, SHA-1 and DSA. Add mlkem768x25519-sha256 (the default since OpenSSH 10.0) |
| F-0073 | python/app.py:7 | MD5 | High | Use SHA-256 (or SHA-3) |
| F-0074 | python/app.py:8 | SHA-1 | High | Use SHA-256 (or SHA-3) |
| F-0076 | python/app.py:10 | Legacy TLS method | High | Use ssl.create_default_context() and set minimum_version to TLSv1_2 or higher |
| F-0077 | python/app.py:11 | TLS certificate checks off | High | Remove it. Trust a private CA with a CA bundle instead |
| F-0080 | python/more.py:2 | DES/3DES | High | Use AES-256-GCM |
| F-0081 | python/more.py:3 | RC4 | High | Use AES-256-GCM or ChaCha20-Poly1305 |
| F-0082 | python/more.py:4 | Blowfish | Medium | Use AES-256-GCM |
| F-0083 | python/more.py:5 | RC2 | High | Use AES-256-GCM |
| F-0090 | python/more.py:12 | SSH host keys not checked | High | Use RejectPolicy and a known_hosts file |
| F-0094 | python/more.py:16 | Weak password scheme | High | Migrate to Argon2id with rehash-on-login |
| F-0095 | python/more.py:17 | Low KDF iteration count | Low | Use Argon2id, or PBKDF2-HMAC-SHA256 with 600000+ iterations (OWASP, checked 2026-12-03) |
| F-0107 | supply-chain/Dockerfile:2 | OpenSSL 1.1.1w (end of life) | Medium | Move to OpenSSL 3.5 or later (LTS, supported until 2030-04-08) for default hybrid ML-KEM |
| F-0108 | supply-chain/package-lock.json:6 | node-forge 1.0.0 | Medium | Upgrade with the package manager (ask before running it) |
| F-0110 | supply-chain/requirements.txt:1 | pycrypto 2.6.1 | Medium | Upgrade with the package manager (ask before running it) |
| F-0113 | supply-chain/sub/package-lock.json:6 | node-forge 1.3.3 | Medium | Upgrade with the package manager (ask before running it) |
| F-0114 | web-servers/Caddyfile:3 | TLS protocol list includes legacy versions | High | Use: protocols tls1.2 tls1.3 |
| F-0115 | web-servers/apache.conf:1 | TLS protocol list includes legacy versions | High | Use: SSLProtocol -all +TLSv1.2 +TLSv1.3 |
| F-0116 | web-servers/envoy.yaml:2 | TLS 11 | High | Set the minimum to TLSv1_2 |
| F-0118 | web-servers/haproxy.cfg:3 | TLS 10 | High | Remove it. Use ssl-min-ver TLSv1.2 |
| F-0120 | web-servers/nginx.conf:3 | TLS protocol list includes legacy versions | High | Use: ssl_protocols TLSv1.2 TLSv1.3; |
| F-0121 | web-servers/nginx.conf:4 | Cipher list allows weak ciphers | High | Remove RC4, 3DES, DES, MD5, NULL, EXPORT and anonymous suites |
| F-0124 | web-servers/traefik.toml:2 | TLS 11 | High | Set the minimum to TLS 1.2 (TLS 1.3 where clients allow) |

- **F-0001** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0002** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0004** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0005** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0006** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0013** protects stored passwords. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: crack passwords quickly if the database leaks). It depends on the login flow and the user table. If it changes: nothing visible if you rehash at login. Keep verifying the old hash.
- **F-0014** protects integrity checks and fingerprints. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: create two inputs with the same hash if the hash is broken). It depends on anything that compares or stores the hash. If it changes: stored hashes. Keep the old one for reading, write the new one.
- **F-0015** protects data stored or sent encrypted with a shared key. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change the data if the cipher or mode is weak). It depends on stored data, backups and every service holding the key. If it changes: existing ciphertext. Use a version header so old and new data can both be read.
- **F-0016** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0020** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0022** protects keys that sign or encrypt for this system. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: forge signatures or read protected keys once the algorithm is broken). It depends on certificates, stored keys and every party that checks or uses them. If it changes: anything that has pinned or stored the old key. Run old and new keys side by side.
- **F-0024** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0026** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0028** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0029** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0030** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0031** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0032** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0034** protects sessions and API access. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: forge or replay tokens if checks are weak). It depends on every service that accepts these tokens. If it changes: tokens in flight. Publish two keys (kid) during a change.
- **F-0039** protects integrity of messages such as webhooks. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: forge messages if the MAC or secret is weak). It depends on senders and receivers that share the secret. If it changes: partners that verify with the old method. Accept both for an overlap period.
- **F-0040** protects sessions and API access. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: forge or replay tokens if checks are weak). It depends on every service that accepts these tokens. If it changes: tokens in flight. Publish two keys (kid) during a change.
- **F-0043** protects proof that data, tokens or software came from you. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: forge a signature after the algorithm is broken. Impact grows with how long the key lives). It depends on verifiers: clients, partners, update systems. If it changes: verifiers that do not know the new algorithm. Publish two keys during the change.
- **F-0045** protects sessions or traffic. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change them on the network). It depends on browsers and clients. If it changes: very little. Test sign-in.
- **F-0047** protects integrity checks and fingerprints. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: create two inputs with the same hash if the hash is broken). It depends on anything that compares or stores the hash. If it changes: stored hashes. Keep the old one for reading, write the new one.
- **F-0049** protects keys that sign or encrypt for this system. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: forge signatures or read protected keys once the algorithm is broken). It depends on certificates, stored keys and every party that checks or uses them. If it changes: anything that has pinned or stored the old key. Run old and new keys side by side.

## 4. Quantum-vulnerable, by priority

### P2: key exchange that may protect data past about 2030 (record now, decrypt later)

| ID | Where | What | Exposure | Fix |
|---|---|---|---|---|
| F-0003 | databases/db.env.example:3 | DB TLS with server verification | unknown | Keep verification on. Plan hybrid key exchange when the database and driver support it |
| F-0021 | iac/main.tf:2 | RSA/ECDSA/Ed25519 (key algorithm setting) | unknown | Plan ML-DSA or hybrid certificates once the toolchain supports them |
| F-0023 | iac/main.tf:8 | EC_PRIME256V1 | unknown | Plan hybrid or ML-DSA certificates when the CA supports them |
| F-0025 | iac/main.tf:16 | Load balancer TLS policy (classical) | unknown | Switch to a policy with PQ in its name where your vendor offers one |
| F-0050 | js/app.js:6 | ECDH/X25519 | unknown | Use hybrid X25519MLKEM768 where the stack allows |
| F-0055 | js/more.js:2 | RSA (encryption) | unknown | Plan hybrid or ML-KEM based key exchange |
| F-0057 | js/more.js:4 | RSA | unknown | Plan ML-DSA or hybrid signatures for long-lived keys |
| F-0066 | keys-certs/keys/pub.asc:1 | PGP public key | unknown | Check the key type. Plan a PQ OpenPGP key when your tools support it |
| F-0067 | keys-certs/public.pem:1 | RSA | unknown | Check the key type and size |
| F-0072 | keys-certs/sshd_config:2 | SSH classical key exchange | unknown | Add mlkem768x25519-sha256 first (the default since OpenSSH 10.0), keep a classical fallback |
| F-0075 | python/app.py:9 | RSA | unknown | Plan ML-DSA or hybrid for signatures, ML-KEM or hybrid for key exchange |
| F-0084 | python/more.py:6 | Diffie-Hellman | unknown | Use X25519 now and hybrid ML-KEM when possible |
| F-0086 | python/more.py:8 | ECDH/X25519 | unknown | Use hybrid X25519MLKEM768 where the stack allows |
| F-0088 | python/more.py:10 | RSA-OAEP | unknown | Plan hybrid or ML-KEM |
| F-0099 | python/more.py:21 | X25519 + XSalsa20-Poly1305 (box) | unknown | Plan a hybrid or ML-KEM based design for long-lived data |
| F-0117 | web-servers/haproxy.cfg:2 | TLS 1.2 | unknown | Add a hybrid post-quantum group (X25519MLKEM768) with a classical fallback when your library supports it |
| F-0122 | web-servers/nginx.conf:5 | Classical curves only | unknown | Add X25519MLKEM768 first once the library supports it (OpenSSL 3.5+) |
| F-0123 | web-servers/nginx.conf:9 | TLS 12/13 | unknown | Add a hybrid post-quantum group (X25519MLKEM768) with a classical fallback when your library supports it |

- **key-exchange findings** protect the secrecy of data sent over this channel. An attacker could record the traffic today and decrypt it later, once a quantum computer can break the key exchange. They depend on clients, servers, load balancers and CDNs that must agree on the same groups and versions. If they change: old clients that cannot negotiate the new groups. Test a hybrid group with a fallback first.
- **public-key findings** protect keys that sign or encrypt for this system. An attacker could forge signatures or read protected keys once the algorithm is broken. They depend on certificates, stored keys and every party that checks or uses them. If they change: anything that has pinned or stored the old key. Run old and new keys side by side.

### P3: long-lived signing keys and CAs

| ID | Where | What | Exposure | Fix |
|---|---|---|---|---|
| F-0044 | identity-tokens/saml.xml:2 | SAML RSA/ECDSA signature | unknown | Plan hybrid or PQ signatures when your IdP and SP support them |
| F-0058 | js/more.js:5 | ECDSA/Ed25519 | unknown | Plan ML-DSA or hybrid signatures for long-lived keys |
| F-0065 | keys-certs/cert.pem:1 | rsaEncryption | unknown | Check the expiry, the signer and the key type |
| F-0069 | keys-certs/ssh/id_ed_demo.pub:1 | SSH EC/Ed25519 public key | unknown | Keep for now. Plan PQ SSH when keys support it |
| F-0070 | keys-certs/ssh/id_rsa_demo.pub:1 | SSH RSA public key | unknown | Move to Ed25519 now. Plan PQ SSH when keys support it |
| F-0085 | python/more.py:7 | ECDSA | unknown | Plan ML-DSA or hybrid for long-lived keys |
| F-0087 | python/more.py:9 | Ed25519 | unknown | Plan ML-DSA or hybrid for long-lived keys |
| F-0089 | python/more.py:11 | SSH key (paramiko) | unknown | Use Ed25519 now. Plan hybrid PQ SSH key exchange on the server side |
| F-0100 | python/more.py:22 | Ed25519 | unknown | Plan ML-DSA or hybrid for long-lived keys |
| F-0104 | supply-chain/.github/workflows/release.yml:8 | Sigstore / attestations | unknown | Track Sigstore PQ plans. Keep verification policies strict |
| F-0105 | supply-chain/.github/workflows/release.yml:9 | GPG signing | unknown | Plan PQ OpenPGP when tools support it |

- **signature findings** protect proof that data, tokens or software came from you. An attacker could forge a signature after the algorithm is broken. Impact grows with how long the key lives. They depend on verifiers: clients, partners, update systems. If they change: verifiers that do not know the new algorithm. Publish two keys during the change.
- **certificate findings** protect the identity of a server, client or CA. An attacker could impersonate it once the key or signature algorithm is broken. They depend on every client that trusts this certificate or its CA. If they change: clients that pin the certificate. Use overlapping trust during rotation.

### P4: short-lived tokens and signatures

| ID | Where | What | Exposure | Fix |
|---|---|---|---|---|
| F-0035 | identity-tokens/auth.js:3 | JWT RSA/ECDSA/EdDSA | unknown | Short-lived tokens are low priority. Plan ML-DSA tokens when libraries support them |
| F-0042 | identity-tokens/more.js:4 | WebAuthn / passkeys | unknown | Keep. Passkey signatures are per-login. Watch for PQ WebAuthn support |

- **token findings** protect sessions and API access. An attacker could forge or replay tokens if checks are weak. They depend on every service that accepts these tokens. If they change: tokens in flight. Publish two keys (kid) during a change.
- **signature findings** protect proof that data, tokens or software came from you. An attacker could forge a signature after the algorithm is broken. Impact grows with how long the key lives. They depend on verifiers: clients, partners, update systems. If they change: verifiers that do not know the new algorithm. Publish two keys during the change.

## 5. Docs versus code

7 doc claim(s) read, 2 mismatch(es).

| ID | Doc location | Mismatch |
|---|---|---|
| F-0009 | docs/README.md:4 | Docs claim authenticated AES. Code uses a weak cipher or mode. |
| F-0010 | docs/README.md:5 | Docs claim TLS 1.2 or higher. Code or config allows older versions. |

## 6. Crypto-agility check

This is what the files show. Items marked unknown need a person or a live check.

| Question | Answer |
|---|---|
| Algorithms set in config (not hard-coded) | 27 of 116 findings are in config files |
| Two keys published at once (JWKS with kid) | JWKS endpoint found |
| Versioned ciphertext headers | unknown (cannot be seen from findings; check the encryption code) |
| Multi-CA trust during rotation | unknown (check trust stores and mesh config) |
| PQ-capable libraries or policies present | 3 PQ-READY finding(s) |

## 7. Data lifetime

How long data must stay secret decides how urgent key-exchange findings are. Lifetime is **unknown** for every finding until the data owners answer.

18 finding(s) at P2 need a lifetime answer. Ask: does this data need to stay secret after 2030?

## 8. Third parties

| Host | Crypto controlled by | Seen in |
|---|---|---|
| api.vendor-a.test | vendor | python/app.py |
| cache.vendor-a.test | vendor | databases/db.env.example |
| db.vendor-a.test | vendor | databases/db.env.example, databases/db2.env.example |
| id.vendor-b.test | vendor | identity-tokens/more.js |
| login.vendor-b.test | vendor | identity-tokens/auth.js |
| m.vendor-a.test | vendor | databases/db2.env.example |
| replica.vendor-a.test | vendor | databases/db.env.example |

For each vendor, ask what post-quantum key exchange and signatures they offer. See references/standards-and-vendors.md.

## 9. Exposure ranking

Paths an attacker can record come first. Exposure is a guess from the file path unless a person confirms it.

| ID | Where | Exposure | Priority | What |
|---|---|---|---|---|
| F-0001 | databases/db.env.example:1 | unknown | P1 | DB TLS not enforced (disable) |
| F-0002 | databases/db.env.example:2 | unknown | P1 | Database TLS off |
| F-0004 | databases/db.env.example:4 | unknown | P1 | Plain-text service URL |
| F-0005 | databases/db2.env.example:1 | unknown | P1 | DB TLS not enforced (preferred) |
| F-0006 | databases/db2.env.example:2 | unknown | P1 | Database certificate checks off |
| F-0013 | docs/app.py:5 | unknown | P1 | Fast hash used for passwords |
| F-0014 | docs/app.py:5 | unknown | P1 | MD5 |
| F-0015 | docs/app.py:6 | unknown | P1 | AES-ECB |
| F-0016 | docs/app.py:7 | unknown | P1 | Legacy TLS method |
| F-0020 | iac/gcp.tf:2 | unknown | P1 | GCP SSL policy COMPATIBLE |
| F-0022 | iac/main.tf:3 | unknown | P1 | RSA key size setting |
| F-0024 | iac/main.tf:12 | unknown | P1 | Legacy load balancer TLS policy |
| F-0026 | iac/main.tf:21 | unknown | P1 | CloudFront minimum TLS |
| F-0028 | iac/pulumi.ts:1 | unknown | P1 | TLS 10 |
| F-0029 | iac/stack.ts:1 | unknown | P1 | CDK CloudFront legacy TLS |
| F-0030 | iac/template.yaml:6 | unknown | P1 | Legacy load balancer TLS policy |
| F-0031 | iac/template.yaml:12 | unknown | P1 | CloudFront minimum TLS |
| F-0032 | iac/web.bicep:4 | unknown | P1 | TLS 10 |
| F-0034 | identity-tokens/auth.js:2 | unknown | P1 | JWT alg=none |
| F-0039 | identity-tokens/more.js:1 | unknown | P1 | HMAC-MD5 |
| F-0040 | identity-tokens/more.js:2 | unknown | P1 | JWT signature not verified |
| F-0043 | identity-tokens/saml.xml:1 | unknown | P1 | SAML SHA-1 signature |
| F-0045 | identity-tokens/settings.py:1 | unknown | P1 | Session cookie without Secure flag |
| F-0047 | js/app.js:3 | unknown | P1 | MD5 |
| F-0049 | js/app.js:5 | unknown | P1 | RSA/DH/DSA (under 2048 bits) |
| F-0051 | js/app.js:7 | unknown | P1 | TLS certificate checks off |
| F-0052 | js/app.js:8 | unknown | P1 | Hardcoded key or secret |
| F-0054 | js/more.js:1 | unknown | P1 | SHA-1 |
| F-0056 | js/more.js:3 | unknown | P1 | RSA PKCS#1 v1.5 encryption |
| F-0059 | js/more.js:6 | unknown | P1 | Diffie-Hellman |
| F-0063 | js/more.js:10 | unknown | P1 | Legacy TLS method |
| F-0064 | js/more.js:11 | unknown | P1 | Session cookie without Secure flag |
| F-0068 | keys-certs/ssh/id_dsa_demo.pub:1 | unknown | P1 | SSH DSA public key |
| F-0071 | keys-certs/sshd_config:1 | unknown | P1 | SSH ciphers list allows weak algorithms |
| F-0073 | python/app.py:7 | unknown | P1 | MD5 |
| F-0074 | python/app.py:8 | unknown | P1 | SHA-1 |
| F-0076 | python/app.py:10 | unknown | P1 | Legacy TLS method |
| F-0077 | python/app.py:11 | unknown | P1 | TLS certificate checks off |
| F-0080 | python/more.py:2 | unknown | P1 | DES/3DES |
| F-0081 | python/more.py:3 | unknown | P1 | RC4 |

## 10. Compliance mapping

Guidance only. Not a compliance assessment or legal advice. IDs are explained in references/compliance-mapping.md.

| Reference | Findings | Finding IDs |
|---|---|---|
| CCCS-ITSM.40.001 | 31 | F-0003, F-0021, F-0023, F-0025, F-0035, F-0042, F-0044, F-0050 ... |
| CNSA-2.0 | 31 | F-0003, F-0021, F-0023, F-0025, F-0035, F-0042, F-0044, F-0050 ... |
| FIPS-140-3 | 56 | F-0001, F-0002, F-0004, F-0005, F-0006, F-0013, F-0014, F-0015 ... |
| GDPR-32 | 56 | F-0001, F-0002, F-0004, F-0005, F-0006, F-0013, F-0014, F-0015 ... |
| HIPAA-164.312-a2iv | 20 | F-0013, F-0014, F-0015, F-0039, F-0045, F-0047, F-0052, F-0054 ... |
| HIPAA-164.312-e2ii | 36 | F-0001, F-0002, F-0004, F-0005, F-0006, F-0016, F-0020, F-0022 ... |
| LAW25-S10 | 56 | F-0001, F-0002, F-0004, F-0005, F-0006, F-0013, F-0014, F-0015 ... |
| NIST-IR-8547 | 31 | F-0003, F-0021, F-0023, F-0025, F-0035, F-0042, F-0044, F-0050 ... |
| PCI-DSS-12.3.3 | 90 | F-0001, F-0002, F-0003, F-0004, F-0005, F-0006, F-0013, F-0014 ... |
| PCI-DSS-3.5.1 | 20 | F-0013, F-0014, F-0015, F-0039, F-0045, F-0047, F-0052, F-0054 ... |
| PCI-DSS-3.6-3.7 | 1 | F-0052 |
| PCI-DSS-4.2.1 | 36 | F-0001, F-0002, F-0004, F-0005, F-0006, F-0016, F-0020, F-0022 ... |
| PIPEDA-4.7 | 56 | F-0001, F-0002, F-0004, F-0005, F-0006, F-0013, F-0014, F-0015 ... |

## 11. Ignored items

| ID | Where | What | Reason | Owner | Expires |
|---|---|---|---|---|---|
| F-0053 | js/app.js:9 | Static or zero IV/nonce | Example only: the zero IV in this fixture is test data. | example-team | 2027-06-30 |

**Expired ignore entries (their findings are reported again above):**

| Entry | Reason | Owner | Expired on | Finding IDs |
|---|---|---|---|---|
| {'rule_id': 'COM-HARDCODED-KEY', 'file': 'js/*'} | Example of an expired entry: it was renewed too late. | example-team | 2026-06-30 | F-0052 |

## 12. Unknowns

| What is unknown | What would settle it |
|---|---|
| How long the data behind each key-exchange or TLS finding must stay secret | Ask the data owners, or check retention and legal-hold rules |
| Whether an attacker can record the traffic for findings with exposure 'unknown' | Check network diagrams, or run --test live checks on hosts you list in --hosts |
| Crypto set by vendors, cloud consoles or runtime settings that are not in files | Check vendor docs (see references/standards-and-vendors.md), or run --test live checks |

13 finding(s) have class UNKNOWN: F-0009, F-0010, F-0036, F-0037, F-0041, F-0079, F-0098, F-0102, F-0103, F-0106, F-0109, F-0111, F-0112.

## 13. Plan

Dates count from the scan date. Owners are blank: assign a person or team to each row.

| Step | Priority | Findings | Target date | Owner |
|---|---|---|---|---|
| Fix now | P1 | 56 | 2027-01-03 | unassigned |
| Plan hybrid post-quantum key exchange | P2 | 18 | 2027-06-02 | unassigned |
| Plan long-lived signing keys and CAs | P3 | 11 | 2027-12-04 | unassigned |
| Plan short-lived tokens and signatures | P4 | 2 | 2028-05-27 | unassigned |
| Resolve unknowns | review | 11 | 2027-02-02 | unassigned |

