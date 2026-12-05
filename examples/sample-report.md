# Encryption audit report

Scan of this folder. Commit: `none`. Date: 2026-12-04. Tool: encryption-audit 0.4.0.

## 1. Summary

- Total findings: **267** (259 in code and config, 8 are claims found in docs, listed in section 5)
- WEAK: 132 in code and config, 2 in docs
- QUANTUM-VULNERABLE: 63 in code and config, 3 in docs
- UNKNOWN: 33 in code and config
- SAFE: 27 in code and config, 2 in docs
- PQ-READY: 4 in code and config, 1 in docs

**Possible incident:** 6 private key, keystore or secret file(s) are in this folder. Treat them as exposed until a person confirms. Paths are in section 3.

How to read this: WEAK means fix now. QUANTUM-VULNERABLE means safe today but breakable later by a large quantum computer. UNKNOWN means the files could not settle it.

## 2. Inventory

| Area | WEAK | QUANTUM-VULNERABLE | UNKNOWN | SAFE | PQ-READY |
|---|---|---|---|---|---|
| android | 2 | 2 | 0 | 1 | 0 |
| cloud-kms-cdn-lb | 2 | 3 | 0 | 1 | 1 |
| common | 13 | 2 | 6 | 5 | 2 |
| cpp | 6 | 3 | 0 | 0 | 0 |
| dart | 2 | 1 | 1 | 0 | 0 |
| databases | 5 | 1 | 0 | 0 | 0 |
| docs | 0 | 0 | 2 | 0 | 0 |
| dotnet | 6 | 2 | 2 | 0 | 0 |
| go | 9 | 4 | 1 | 2 | 0 |
| iac | 7 | 4 | 0 | 0 | 1 |
| identity-tokens | 6 | 3 | 3 | 3 | 0 |
| java | 10 | 4 | 1 | 1 | 0 |
| js | 9 | 4 | 0 | 4 | 0 |
| k8s-mesh | 3 | 2 | 1 | 0 | 0 |
| keys-certs | 4 | 7 | 1 | 0 | 0 |
| php | 5 | 2 | 0 | 2 | 0 |
| python | 9 | 7 | 0 | 4 | 0 |
| rng | 10 | 0 | 2 | 0 | 0 |
| ruby | 4 | 1 | 0 | 1 | 0 |
| rust | 2 | 3 | 0 | 1 | 0 |
| secret-managers | 1 | 1 | 5 | 1 | 0 |
| supply-chain | 4 | 2 | 8 | 0 | 0 |
| swift | 5 | 2 | 0 | 1 | 0 |
| tls-config | 2 | 1 | 0 | 0 | 0 |
| web-servers | 6 | 2 | 0 | 0 | 0 |

## 3. WEAK: fix now

| ID | Where | What | Confidence | Fix |
|---|---|---|---|---|
| F-0004 | cloud-kms/kms.tf:15 | TLS 10 | High | Set the minimum to TLS 1.2 or higher |
| F-0008 | cpp/more.c:1 | RSA PKCS#1 v1.5 encryption | High | Use RSA_PKCS1_OAEP_PADDING, then plan ML-KEM |
| F-0011 | cpp/more.c:4 | Legacy TLS minimum | High | Set the minimum to TLS1_2_VERSION |
| F-0012 | cpp/tls.c:1 | Legacy TLS method | High | Use TLS_method() and set the minimum to TLS1_2_VERSION |
| F-0013 | cpp/tls.c:2 | TLS certificate checks off | High | Use SSL_VERIFY_PEER |
| F-0014 | cpp/tls.c:3 | MD5/SHA-1 | High | Use SHA-256 (or SHA-3) |
| F-0015 | cpp/tls.c:4 | RSA | High | Plan ML-DSA/ML-KEM (OpenSSL 3.5+) or hybrid |
| F-0016 | cpp/tls.c:5 | C rand() | Medium | Use getrandom, RAND_bytes, SecRandomCopyBytes or arc4random |
| F-0017 | dart/main.dart:1 | MD5/SHA-1 | High | Use sha256 |
| F-0018 | dart/main.dart:2 | TLS certificate checks off | High | Remove it. Pin or trust a private CA |
| F-0019 | dart/main.dart:3 | dart:math Random | Medium | Use Random.secure() |
| F-0022 | databases/db.env.example:1 | DB TLS not enforced (disable) | High | Use sslmode=verify-full |
| F-0023 | databases/db.env.example:2 | Database TLS off | Medium | Turn TLS on and verify the server certificate |
| F-0025 | databases/db.env.example:4 | Plain-text service URL | Medium | Use rediss://, amqps://, ldaps://, sftp:// or mqtts:// |
| F-0026 | databases/db2.env.example:1 | DB TLS not enforced (preferred) | High | Use VERIFY_IDENTITY |
| F-0027 | databases/db2.env.example:2 | Database certificate checks off | Medium | Trust the real CA instead |
| F-0034 | docs/app.py:5 | Fast hash used for passwords | Medium | Use Argon2id, with rehash-on-login |
| F-0035 | docs/app.py:5 | MD5 | High | Use SHA-256 (or SHA-3) |
| F-0036 | docs/app.py:6 | AES-ECB | High | Use AES-256-GCM or ChaCha20-Poly1305 |
| F-0037 | docs/app.py:7 | Legacy TLS method | High | Use ssl.create_default_context() and set minimum_version to TLSv1_2 or higher |
| F-0041 | dotnet/More.cs:1 | SHA-1 | High | Use SHA-256 (or SHA-3) |
| F-0044 | dotnet/More.cs:4 | RSA PKCS#1 v1.5 encryption | Medium | Use OAEP, then plan ML-KEM |
| F-0045 | dotnet/More.cs:5 | TLS certificate checks off | Medium | Remove it. Trust a private CA in the machine store instead |
| F-0047 | dotnet/Program.cs:1 | MD5 | High | Use SHA-256 (or SHA-3) |
| F-0048 | dotnet/Program.cs:2 | RSA | High | Plan ML-DSA/ML-KEM (ML-KEM and ML-DSA are in .NET 10, per a Microsoft blog) |
| F-0049 | dotnet/Program.cs:3 | Legacy TLS version | High | Use SecurityProtocolType.SystemDefault or Tls13 |
| F-0051 | dotnet/Program.cs:5 | System.Random | Medium | Use RandomNumberGenerator |
| F-0052 | go/main.go:4 | MD5 | High | Use SHA-256 (or SHA-3) |
| F-0054 | go/main.go:11 | TLS certificate checks off | High | Remove it. Add the private CA to RootCAs instead |
| F-0055 | go/main.go:12 | RSA/DH/DSA (under 2048 bits) | Medium | Use RSA 3072+ or move to ECDSA/ML-DSA |
| F-0056 | go/more.go:1 | SHA-1 | High | Use SHA-256 (or SHA-3) |
| F-0057 | go/more.go:2 | DES/RC4 | High | Use AES-256-GCM |
| F-0059 | go/more.go:4 | Legacy x/crypto algorithm | Medium | Use AES-256-GCM or SHA-256 |
| F-0063 | go/more.go:9 | RSA PKCS#1 v1.5 encryption | High | Use OAEP, then plan ML-KEM |
| F-0068 | go/more.go:14 | Weak TLS cipher suite | High | Remove the suite |
| F-0069 | go/more.go:15 | SSH host keys not checked | High | Use a known_hosts callback |
| F-0070 | iac/gcp.tf:2 | GCP SSL policy COMPATIBLE | Medium | Use MODERN or RESTRICTED |
| F-0072 | iac/main.tf:3 | RSA key size setting | Medium | Use 3072 or more, or move to ECDSA |
| F-0074 | iac/main.tf:12 | Legacy load balancer TLS policy | High | Use a TLS 1.2+ policy, or a policy with PQ in its name (for example ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09) |
| F-0076 | iac/main.tf:21 | CloudFront minimum TLS | High | Use TLSv1.2_2021 or newer |
| F-0078 | iac/pulumi.ts:1 | TLS 10 | High | Set the minimum to TLS 1.2 (TLS 1.3 where clients allow) |
| F-0079 | iac/stack.ts:1 | CDK CloudFront legacy TLS | High | Use SecurityPolicyProtocol.TLS_V1_2_2021 or newer |
| F-0080 | iac/template.yaml:6 | Legacy load balancer TLS policy | High | Use a TLS 1.2+ policy, or a policy with PQ in its name (for example ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09) |
| F-0081 | iac/template.yaml:12 | CloudFront minimum TLS | High | Use TLSv1.2_2021 or newer |
| F-0082 | iac/web.bicep:4 | TLS 10 | High | Set the minimum to TLS 1.2 or higher |
| F-0084 | identity-tokens/auth.js:2 | JWT alg=none | High | Reject alg=none. Pin the allowed algorithms |
| F-0089 | identity-tokens/more.js:1 | HMAC-MD5 | High | Move to HMAC-SHA256 |
| F-0090 | identity-tokens/more.js:2 | JWT signature not verified | High | Always verify the signature |
| F-0093 | identity-tokens/saml.xml:1 | SAML SHA-1 signature | High | Use rsa-sha256 or better |
| F-0095 | identity-tokens/settings.py:1 | Session cookie without Secure flag | Medium | Set it to true |
| F-0096 | identity-tokens/settings.py:2 | Django weak password hasher | High | Use Argon2PasswordHasher (or PBKDF2 with the default iterations) and keep the old hasher last so old hashes upgrade on login |
| F-0097 | java/App.java:3 | MD5/SHA-1 | High | Use SHA-256 (or SHA-3) |
| F-0098 | java/App.java:4 | AES-ECB | High | Use AES-256-GCM or ChaCha20-Poly1305 |
| F-0101 | java/App.java:7 | Legacy TLS version | High | Use TLSv1.3 (or TLSv1.2 as a minimum) |
| F-0103 | java/More.java:3 | AES (default mode is ECB) | High | Use AES/GCM/NoPadding |
| F-0104 | java/More.java:4 | RSA PKCS#1 v1.5 encryption | High | Use RSA/ECB/OAEPWithSHA-256AndMGF1Padding, then plan ML-KEM |
| F-0107 | java/More.java:7 | DSA | Medium | Use ECDSA or Ed25519 now, ML-DSA later |
| F-0108 | java/More.java:8 | Signature with MD5/SHA-1 | High | Use SHA256withRSA, SHA256withECDSA or Ed25519 |
| F-0110 | java/More.java:10 | TLS certificate checks off | High | Remove it. Trust a private CA in a trust store instead |
| F-0111 | java/More.java:11 | Weak Spring password encoder | High | Move to Argon2id with rehash-on-login |
| F-0113 | java/More.java:13 | java.util.Random | Medium | Use SecureRandom |
| F-0114 | java/More.java:15 | Trust-all TLS manager | Medium | Remove it. Trust a private CA in the trust store instead |
| F-0115 | java/application.properties:1 | TLS protocol list includes legacy versions | High | Allow only TLSv1.2 and TLSv1.3 |
| F-0117 | js/app.js:3 | MD5 | High | Use SHA-256 (or SHA-3) |
| F-0119 | js/app.js:5 | RSA/DH/DSA (under 2048 bits) | Medium | Use RSA 3072+ or move to ECDSA/ML-DSA |
| F-0121 | js/app.js:7 | TLS certificate checks off | High | Remove it. Trust a private CA with the ca option instead |
| F-0122 | js/app.js:8 | Hardcoded key or secret | Medium | Move it to a secret manager or KMS and rotate it |
| F-0123 | js/app.js:9 | Static or zero IV/nonce | Medium | Generate a fresh random IV or nonce for every message |
| F-0127 | js/hashing.js:10 | SHA-1 | High | Use SHA-256 (or SHA-3) |
| F-0129 | js/more.js:1 | SHA-1 | High | Use SHA-256 (or SHA-3) |
| F-0131 | js/more.js:3 | RSA PKCS#1 v1.5 encryption | High | Use RSA-OAEP, then plan ML-KEM |
| F-0134 | js/more.js:6 | Diffie-Hellman | High | Use X25519 now and hybrid ML-KEM when possible |
| F-0138 | js/more.js:10 | Legacy TLS method | High | Remove secureProtocol and set minVersion to TLSv1.2 or higher |
| F-0139 | js/more.js:11 | Session cookie without Secure flag | Medium | Set secure: true |
| F-0141 | js/more.js:12 | createCipher (no IV, key from MD5) | High | Use createCipheriv with AES-256-GCM, a random 12-byte nonce and a key from a KDF |
| F-0142 | k8s-mesh/ingress.yaml:5 | TLS protocol list includes legacy versions | High | Use TLSv1.2 TLSv1.3 |
| F-0144 | k8s-mesh/mesh.yaml:7 | Mesh mTLS disabled | High | Set mode: STRICT |
| F-0147 | k8s-mesh/mesh.yaml:24 | cert-manager RSA key size | High | Use 3072 or ECDSA P-256 |
| F-0152 | keys-certs/keys/pgp.asc:1 | Private key in the repository | High | Treat it as exposed. Rotate the key and remove it from history |
| F-0154 | keys-certs/keys/server.key:1 | Private key in the repository | High | Treat it as exposed. Rotate the key and remove it from history |
| F-0157 | keys-certs/ssh/id_dsa_demo.pub:1 | SSH DSA public key | High | Replace with an Ed25519 key |
| F-0160 | keys-certs/sshd_config:1 | SSH ciphers list allows weak algorithms | High | Remove CBC, 3DES, SHA-1 and DSA. Add mlkem768x25519-sha256 (the default since OpenSSH 10.0) |
| F-0164 | large-repo/src/ok.py:2 | MD5 | High | Use SHA-256 (or SHA-3) |
| F-0165 | mobile/AndroidManifest.xml:1 | Cleartext traffic allowed | High | Set it to false |
| F-0166 | mobile/Crypto.swift:1 | MD5/SHA-1 | High | Use SHA256 from CryptoKit |
| F-0169 | mobile/Info.plist:2 | App Transport Security off | Medium | Remove it and use HTTPS only |
| F-0171 | mobile/More.kt:1 | ECB mode (Android Keystore) | High | Use BLOCK_MODE_GCM |
| F-0174 | mobile/More.swift:1 | DES/RC4/ECB (CommonCrypto) | High | Use AES.GCM or ChaChaPoly from CryptoKit |
| F-0176 | mobile/More.swift:3 | Keychain item readable when locked | Medium | Use kSecAttrAccessibleWhenUnlockedThisDeviceOnly |
| F-0177 | mobile/More.swift:4 | Legacy TLS version | High | Use TLS 1.2 or higher |
| F-0181 | noise/server_test.go:4 | TLS certificate checks off | High | Remove it. Add the private CA to RootCAs instead |
| F-0182 | php/index.php:2 | Fast hash used for passwords | Medium | Use Argon2id, with rehash-on-login |
| F-0183 | php/index.php:2 | MD5/SHA-1 | High | Use hash('sha256', ...) |
| F-0185 | php/index.php:4 | TLS certificate checks off | High | Remove it |
| F-0186 | php/index.php:5 | PHP rand/mt_rand | Medium | Use random_bytes / random_int |
| F-0189 | php/more.php:3 | RSA PKCS#1 v1.5 encryption | High | Use OPENSSL_PKCS1_OAEP_PADDING, then plan ML-KEM |
| F-0190 | php/more.php:4 | mcrypt | High | Use sodium or openssl with AES-256-GCM |
| F-0192 | php/more.php:6 | Legacy TLS version | High | Use TLS 1.2 or 1.3 |
| F-0193 | python/app.py:7 | MD5 | High | Use SHA-256 (or SHA-3) |
| F-0194 | python/app.py:8 | SHA-1 | High | Use SHA-256 (or SHA-3) |
| F-0196 | python/app.py:10 | Legacy TLS method | High | Use ssl.create_default_context() and set minimum_version to TLSv1_2 or higher |
| F-0197 | python/app.py:11 | TLS certificate checks off | High | Remove it. Trust a private CA with a CA bundle instead |
| F-0200 | python/more.py:2 | DES/3DES | High | Use AES-256-GCM |
| F-0201 | python/more.py:3 | RC4 | High | Use AES-256-GCM or ChaCha20-Poly1305 |
| F-0202 | python/more.py:4 | Blowfish | Medium | Use AES-256-GCM |
| F-0203 | python/more.py:5 | RC2 | High | Use AES-256-GCM |
| F-0210 | python/more.py:12 | SSH host keys not checked | High | Use RejectPolicy and a known_hosts file |
| F-0214 | python/more.py:16 | Weak password scheme | High | Migrate to Argon2id with rehash-on-login |
| F-0215 | python/more.py:17 | Low KDF iteration count | Low | Use Argon2id, or PBKDF2-HMAC-SHA256 with 600000+ iterations (OWASP, checked 2026-12-03) |
| F-0223 | rng/token.go:3 | math/rand call | Medium | Use crypto/rand |
| F-0224 | rng/token.js:1 | Math.random | Medium | Use crypto.randomBytes / crypto.getRandomValues / crypto.randomUUID |
| F-0225 | rng/token.py:2 | Python random | Medium | Use the secrets module or os.urandom |
| F-0226 | ruby/app.rb:1 | MD5/SHA-1 | High | Use Digest::SHA256 |
| F-0228 | ruby/app.rb:3 | TLS certificate checks off | High | Use VERIFY_PEER |
| F-0230 | ruby/more.rb:1 | DSA | Medium | Use ECDSA or Ed25519 now |
| F-0231 | ruby/more.rb:2 | Legacy TLS version | High | Use min_version = TLS1_2_VERSION |
| F-0232 | ruby/more.rb:3 | Ruby rand | Medium | Use SecureRandom |
| F-0233 | rust/main.rs:1 | MD5/SHA-1 | Medium | Use SHA-256 (or SHA-3) |
| F-0236 | rust/main.rs:5 | TLS certificate checks off | High | Remove it. Add the private CA as a root instead |
| F-0239 | rust/more.rs:3 | Non-crypto Rust RNG | Medium | Use OsRng or rand::rngs::StdRng seeded from OsRng |
| F-0243 | secret-managers/vault.tf:11 | Vault PKI key_bits | Medium | Use RSA 3072+ or EC P-256 for now |
| F-0250 | supply-chain/Dockerfile:2 | OpenSSL 1.1.1w (end of life) | Medium | Move to OpenSSL 3.5 or later (LTS, supported until 2030-04-08) for default hybrid ML-KEM |
| F-0251 | supply-chain/package-lock.json:6 | node-forge 1.0.0 | Medium | Upgrade with the package manager (ask before running it) |
| F-0253 | supply-chain/requirements.txt:1 | pycrypto 2.6.1 | Medium | Upgrade with the package manager (ask before running it) |
| F-0256 | supply-chain/sub/package-lock.json:6 | node-forge 1.3.3 | Medium | Upgrade with the package manager (ask before running it) |
| F-0257 | web-servers/Caddyfile:3 | TLS protocol list includes legacy versions | High | Use: protocols tls1.2 tls1.3 |
| F-0258 | web-servers/apache.conf:1 | TLS protocol list includes legacy versions | High | Use: SSLProtocol -all +TLSv1.2 +TLSv1.3 |
| F-0259 | web-servers/envoy.yaml:2 | TLS 11 | High | Set the minimum to TLSv1_2 |
| F-0261 | web-servers/haproxy.cfg:3 | TLS 10 | High | Remove it. Use ssl-min-ver TLSv1.2 |
| F-0263 | web-servers/nginx.conf:3 | TLS protocol list includes legacy versions | High | Use: ssl_protocols TLSv1.2 TLSv1.3; |
| F-0264 | web-servers/nginx.conf:4 | Cipher list allows weak ciphers | High | Remove RC4, 3DES, DES, MD5, NULL, EXPORT and anonymous suites |
| F-0267 | web-servers/traefik.toml:2 | TLS 11 | High | Set the minimum to TLS 1.2 (TLS 1.3 where clients allow) |

Plain-words impact is written for the first 25 of 132 WEAK findings. The table above lists all of them.
- **F-0004** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0008** protects the secrecy of data sent over this channel. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: record the traffic today and decrypt it later, once a quantum computer can break the key exchange). It depends on clients, servers, load balancers and CDNs that must agree on the same groups and versions. If it changes: old clients that cannot negotiate the new groups. Test a hybrid group with a fallback first.
- **F-0011** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0012** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0013** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0014** protects integrity checks and fingerprints. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: create two inputs with the same hash if the hash is broken). It depends on anything that compares or stores the hash. If it changes: stored hashes. Keep the old one for reading, write the new one.
- **F-0015** protects keys that sign or encrypt for this system. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: forge signatures or read protected keys once the algorithm is broken). It depends on certificates, stored keys and every party that checks or uses them. If it changes: anything that has pinned or stored the old key. Run old and new keys side by side.
- **F-0016** protects the unpredictability of keys, tokens and nonces. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: guess tokens or keys). It depends on everything created from this generator. If it changes: nothing, once swapped. Old tokens stay valid until they expire.
- **F-0017** protects integrity checks and fingerprints. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: create two inputs with the same hash if the hash is broken). It depends on anything that compares or stores the hash. If it changes: stored hashes. Keep the old one for reading, write the new one.
- **F-0018** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0019** protects the unpredictability of keys, tokens and nonces. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: guess tokens or keys). It depends on everything created from this generator. If it changes: nothing, once swapped. Old tokens stay valid until they expire.
- **F-0022** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0023** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0025** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0026** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0027** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0034** protects stored passwords. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: crack passwords quickly if the database leaks). It depends on the login flow and the user table. If it changes: nothing visible if you rehash at login. Keep verifying the old hash.
- **F-0035** protects integrity checks and fingerprints. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: create two inputs with the same hash if the hash is broken). It depends on anything that compares or stores the hash. If it changes: stored hashes. Keep the old one for reading, write the new one.
- **F-0036** protects data stored or sent encrypted with a shared key. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change the data if the cipher or mode is weak). It depends on stored data, backups and every service holding the key. If it changes: existing ciphertext. Use a version header so old and new data can both be read.
- **F-0037** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0041** protects integrity checks and fingerprints. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: create two inputs with the same hash if the hash is broken). It depends on anything that compares or stores the hash. If it changes: stored hashes. Keep the old one for reading, write the new one.
- **F-0044** protects the secrecy of data sent over this channel. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: record the traffic today and decrypt it later, once a quantum computer can break the key exchange). It depends on clients, servers, load balancers and CDNs that must agree on the same groups and versions. If it changes: old clients that cannot negotiate the new groups. Test a hybrid group with a fallback first.
- **F-0045** protects traffic on connections that use this setting. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: read or change traffic if the setting is weak or checks are off). It depends on clients, partners and monitoring that connect here. If it changes: clients that only speak old TLS versions. Check logs for them first.
- **F-0047** protects integrity checks and fingerprints. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: create two inputs with the same hash if the hash is broken). It depends on anything that compares or stores the hash. If it changes: stored hashes. Keep the old one for reading, write the new one.
- **F-0048** protects keys that sign or encrypt for this system. Because it is WEAK, an attacker may be able to break it today without a quantum computer (general harm: forge signatures or read protected keys once the algorithm is broken). It depends on certificates, stored keys and every party that checks or uses them. If it changes: anything that has pinned or stored the old key. Run old and new keys side by side.

## 4. Quantum-vulnerable, by priority

### P2: key exchange that may protect data past about 2030 (record now, decrypt later)

| ID | Where | What | Exposure | Fix |
|---|---|---|---|---|
| F-0001 | cloud-kms/kms.tf:2 | RSA | unknown | Plan ML-DSA keys (AWS KMS supports ML-DSA keys) for new signing keys |
| F-0005 | cloud-kms/kms.tf:20 | RSA | unknown | Plan ML-DSA/ML-KEM keys (Google Cloud KMS lists ML-KEM, ML-DSA and SLH-DSA keys) |
| F-0006 | cloud-kms/kms.tf:24 | Azure Key Vault key type | unknown | Check Azure's current post-quantum support before choosing a replacement |
| F-0007 | cpp/more.c:1 | RSA | unknown | Plan ML-DSA/ML-KEM (OpenSSL 3.5+) or hybrid |
| F-0009 | cpp/more.c:2 | ECDSA/ECDH/DH | unknown | Plan ML-KEM/ML-DSA or hybrid |
| F-0010 | cpp/more.c:3 | RSA/ECC/DH (mbedTLS, wolfSSL) | unknown | Plan ML-KEM/ML-DSA (check library version) |
| F-0020 | dart/more.dart:1 | RSA/EC (Dart) | unknown | Plan ML-DSA/ML-KEM when packages support them |
| F-0024 | databases/db.env.example:3 | DB TLS with server verification | unknown | Keep verification on. Plan hybrid key exchange when the database and driver support it |
| F-0043 | dotnet/More.cs:3 | ECDH | unknown | Plan ML-KEM or hybrid |
| F-0061 | go/more.go:7 | RSA | unknown | Plan ML-DSA or hybrid signatures |
| F-0062 | go/more.go:8 | RSA-OAEP | unknown | Plan hybrid or ML-KEM |
| F-0065 | go/more.go:11 | ECDH/X25519 | unknown | Use hybrid X25519MLKEM768 where the stack allows |
| F-0071 | iac/main.tf:2 | RSA/ECDSA/Ed25519 (key algorithm setting) | unknown | Plan ML-DSA or hybrid certificates once the toolchain supports them |
| F-0073 | iac/main.tf:8 | EC_PRIME256V1 | unknown | Plan hybrid or ML-DSA certificates when the CA supports them |
| F-0075 | iac/main.tf:16 | Load balancer TLS policy (classical) | unknown | Switch to a policy with PQ in its name where your vendor offers one |
| F-0105 | java/More.java:5 | RSA-OAEP | unknown | Plan hybrid or ML-KEM |
| F-0106 | java/More.java:6 | RSA/EC/DH key pair | unknown | Plan ML-DSA or ML-KEM (or hybrid) |
| F-0109 | java/More.java:9 | DH/ECDH/X25519 | unknown | Plan ML-KEM or hybrid |
| F-0120 | js/app.js:6 | ECDH/X25519 | unknown | Use hybrid X25519MLKEM768 where the stack allows |
| F-0130 | js/more.js:2 | RSA (encryption) | unknown | Plan hybrid or ML-KEM based key exchange |
| F-0132 | js/more.js:4 | RSA | unknown | Plan ML-DSA or hybrid signatures for long-lived keys |
| F-0143 | k8s-mesh/linkerd.yaml:5 | Linkerd mTLS | private-network | Check the trust anchor lifetime and algorithm |
| F-0145 | k8s-mesh/mesh.yaml:15 | Mesh mTLS on | private-network | Plan PQ-capable mesh certificates and groups when your mesh supports them |
| F-0146 | k8s-mesh/mesh.yaml:23 | RSA/ECDSA/Ed25519 (key algorithm setting) | private-network | Plan ML-DSA or hybrid certificates once the toolchain supports them |
| F-0153 | keys-certs/keys/pub.asc:1 | PGP public key | unknown | Check the key type. Plan a PQ OpenPGP key when your tools support it |
| F-0156 | keys-certs/public.pem:1 | RSA | unknown | Check the key type and size |
| F-0161 | keys-certs/sshd_config:2 | SSH classical key exchange | unknown | Add mlkem768x25519-sha256 first (the default since OpenSSH 10.0), keep a classical fallback |
| F-0167 | mobile/Crypto.swift:2 | Curve25519/P-256/P-384/P-521 | unknown | Plan MLKEM/MLDSA from CryptoKit (check the minimum OS version) |
| F-0170 | mobile/Keys.kt:1 | RSA/EC (Android Keystore) | unknown | Plan migration when Keystore supports PQ |
| F-0175 | mobile/More.swift:2 | RSA/EC (Security framework) | unknown | Plan migration when the OS offers post-quantum keys |
| F-0187 | php/more.php:2 | RSA/EC (openssl_*) | unknown | Plan ML-DSA/ML-KEM or hybrid |
| F-0188 | php/more.php:3 | RSA/EC (openssl_*) | unknown | Plan ML-DSA/ML-KEM or hybrid |
| F-0195 | python/app.py:9 | RSA | unknown | Plan ML-DSA or hybrid for signatures, ML-KEM or hybrid for key exchange |
| F-0204 | python/more.py:6 | Diffie-Hellman | unknown | Use X25519 now and hybrid ML-KEM when possible |
| F-0206 | python/more.py:8 | ECDH/X25519 | unknown | Use hybrid X25519MLKEM768 where the stack allows |
| F-0208 | python/more.py:10 | RSA-OAEP | unknown | Plan hybrid or ML-KEM |
| F-0219 | python/more.py:21 | X25519 + XSalsa20-Poly1305 (box) | unknown | Plan a hybrid or ML-KEM based design for long-lived data |
| F-0227 | ruby/app.rb:2 | RSA/EC/DH | unknown | Plan ML-DSA/ML-KEM or hybrid |
| F-0235 | rust/main.rs:3 | ECDSA/Ed25519/X25519 | unknown | Plan ML-DSA/ML-KEM or hybrid |
| F-0237 | rust/more.rs:1 | RSA | unknown | Plan ML-DSA or hybrid |
| F-0238 | rust/more.rs:2 | rustls TLS | unknown | Enable a hybrid ML-KEM group in the crypto provider if your rustls version offers one |
| F-0241 | secret-managers/vault.tf:2 | Vault Transit asymmetric key | unknown | Plan PQ key types when Vault offers them |
| F-0260 | web-servers/haproxy.cfg:2 | TLS 1.2 | unknown | Add a hybrid post-quantum group (X25519MLKEM768) with a classical fallback when your library supports it |
| F-0265 | web-servers/nginx.conf:5 | Classical curves only | unknown | Add X25519MLKEM768 first once the library supports it (OpenSSL 3.5+) |
| F-0266 | web-servers/nginx.conf:9 | TLS 12/13 | unknown | Add a hybrid post-quantum group (X25519MLKEM768) with a classical fallback when your library supports it |

- **public-key findings** protect keys that sign or encrypt for this system. An attacker could forge signatures or read protected keys once the algorithm is broken. They depend on certificates, stored keys and every party that checks or uses them. If they change: anything that has pinned or stored the old key. Run old and new keys side by side.
- **key-exchange findings** protect the secrecy of data sent over this channel. An attacker could record the traffic today and decrypt it later, once a quantum computer can break the key exchange. They depend on clients, servers, load balancers and CDNs that must agree on the same groups and versions. If they change: old clients that cannot negotiate the new groups. Test a hybrid group with a fallback first.
- **tls-config findings** protect traffic on connections that use this setting. An attacker could read or change traffic if the setting is weak or checks are off. They depend on clients, partners and monitoring that connect here. If they change: clients that only speak old TLS versions. Check logs for them first.

### P3: long-lived signing keys and CAs

| ID | Where | What | Exposure | Fix |
|---|---|---|---|---|
| F-0042 | dotnet/More.cs:2 | ECDSA | unknown | Plan ML-DSA or hybrid |
| F-0064 | go/more.go:10 | ECDSA/Ed25519 | unknown | Plan ML-DSA or hybrid |
| F-0094 | identity-tokens/saml.xml:2 | SAML RSA/ECDSA signature | unknown | Plan hybrid or PQ signatures when your IdP and SP support them |
| F-0100 | java/App.java:6 | RSA/ECDSA/EdDSA signature | unknown | Plan ML-DSA or hybrid |
| F-0133 | js/more.js:5 | ECDSA/Ed25519 | unknown | Plan ML-DSA or hybrid signatures for long-lived keys |
| F-0150 | keys-certs/cert.der | rsaEncryption | unknown | Parse it with openssl to find its type |
| F-0151 | keys-certs/cert.pem:1 | rsaEncryption | unknown | Check the expiry, the signer and the key type |
| F-0158 | keys-certs/ssh/id_ed_demo.pub:1 | SSH EC/Ed25519 public key | unknown | Keep for now. Plan PQ SSH when keys support it |
| F-0159 | keys-certs/ssh/id_rsa_demo.pub:1 | SSH RSA public key | unknown | Move to Ed25519 now. Plan PQ SSH when keys support it |
| F-0173 | mobile/More.kt:3 | Tink classical public-key | unknown | Plan PQ templates when Tink supports them |
| F-0205 | python/more.py:7 | ECDSA | unknown | Plan ML-DSA or hybrid for long-lived keys |
| F-0207 | python/more.py:9 | Ed25519 | unknown | Plan ML-DSA or hybrid for long-lived keys |
| F-0209 | python/more.py:11 | SSH key (paramiko) | unknown | Use Ed25519 now. Plan hybrid PQ SSH key exchange on the server side |
| F-0220 | python/more.py:22 | Ed25519 | unknown | Plan ML-DSA or hybrid for long-lived keys |
| F-0247 | supply-chain/.github/workflows/release.yml:8 | Sigstore / attestations | unknown | Track Sigstore PQ plans. Keep verification policies strict |
| F-0248 | supply-chain/.github/workflows/release.yml:9 | GPG signing | unknown | Plan PQ OpenPGP when tools support it |

- **signature findings** protect proof that data, tokens or software came from you. An attacker could forge a signature after the algorithm is broken. Impact grows with how long the key lives. They depend on verifiers: clients, partners, update systems. If they change: verifiers that do not know the new algorithm. Publish two keys during the change.
- **certificate findings** protect the identity of a server, client or CA. An attacker could impersonate it once the key or signature algorithm is broken. They depend on every client that trusts this certificate or its CA. If they change: clients that pin the certificate. Use overlapping trust during rotation.

### P4: short-lived tokens and signatures

| ID | Where | What | Exposure | Fix |
|---|---|---|---|---|
| F-0085 | identity-tokens/auth.js:3 | JWT RSA/ECDSA/EdDSA | unknown | Short-lived tokens are low priority. Plan ML-DSA tokens when libraries support them |
| F-0092 | identity-tokens/more.js:4 | WebAuthn / passkeys | unknown | Keep. Passkey signatures are per-login. Watch for PQ WebAuthn support |

- **token findings** protect sessions and API access. An attacker could forge or replay tokens if checks are weak. They depend on every service that accepts these tokens. If they change: tokens in flight. Publish two keys (kid) during a change.
- **signature findings** protect proof that data, tokens or software came from you. An attacker could forge a signature after the algorithm is broken. Impact grows with how long the key lives. They depend on verifiers: clients, partners, update systems. If they change: verifiers that do not know the new algorithm. Publish two keys during the change.

## 5. Docs versus code

8 doc claim(s) read, 2 mismatch(es).

| ID | Doc location | Mismatch |
|---|---|---|
| F-0030 | docs/README.md:4 | Docs claim authenticated AES. Code uses a weak cipher or mode. |
| F-0031 | docs/README.md:5 | Docs claim TLS 1.2 or higher. Code or config allows older versions. |

Every doc claim read (claims never fail `--ci`):

| ID | Doc location | Class | Claim |
|---|---|---|---|
| F-0028 | docs/README.md:3 | SAFE | Doc claims a password hash |
| F-0029 | docs/README.md:4 | SAFE | Doc claims AES |
| F-0032 | docs/README.md:5 | QUANTUM-VULNERABLE | TLS 1.3 |
| F-0033 | docs/README.md:6 | PQ-READY | Doc claims post-quantum crypto |
| F-0038 | docs/notes.md:1 | QUANTUM-VULNERABLE | Doc claims elliptic curves |
| F-0039 | docs/notes.md:1 | QUANTUM-VULNERABLE | Doc claims RSA |
| F-0040 | docs/notes.md:1 | WEAK | Doc mentions MD5/SHA-1 |
| F-0180 | noise/README.md:3 | WEAK | Doc mentions MD5/SHA-1 |

## 6. Crypto-agility check

This is what the files show. Items marked unknown need a person or a live check.

| Question | Answer |
|---|---|
| Algorithms set in config (not hard-coded) | 47 of 259 findings are in config files |
| Two keys published at once (JWKS with kid) | JWKS endpoint found |
| Versioned ciphertext headers | unknown (cannot be seen from findings; check the encryption code) |
| Multi-CA trust during rotation | unknown (check trust stores and mesh config) |
| PQ-capable libraries or policies present | 4 PQ-READY finding(s) |

## 7. Data lifetime

How long data must stay secret decides how urgent key-exchange findings are. Lifetime is **unknown** for every finding until the data owners answer.

45 finding(s) at P2 need a lifetime answer. Ask: does this data need to stay secret after 2030?

## 8. Third parties

| Host | Crypto controlled by | Seen in |
|---|---|---|
| api.vendor-a.test | vendor | python/app.py, third-parties/client.js |
| cache.vendor-a.test | vendor | databases/db.env.example |
| db.vendor-a.test | vendor | databases/db.env.example, databases/db2.env.example |
| id.vendor-b.test | vendor | identity-tokens/more.js |
| login.vendor-b.test | vendor | identity-tokens/auth.js, third-parties/client.js |
| m.vendor-a.test | vendor | databases/db2.env.example |
| replica.vendor-a.test | vendor | databases/db.env.example |

For each vendor, ask what post-quantum key exchange and signatures they offer. See references/standards-and-vendors.md.

## 9. Exposure ranking

Paths an attacker can record come first. Exposure is a guess from the file path unless a person confirms it.

| ID | Where | Exposure | Priority | What |
|---|---|---|---|---|
| F-0142 | k8s-mesh/ingress.yaml:5 | public-internet | P1 | TLS protocol list includes legacy versions |
| F-0144 | k8s-mesh/mesh.yaml:7 | private-network | P1 | Mesh mTLS disabled |
| F-0147 | k8s-mesh/mesh.yaml:24 | private-network | P1 | cert-manager RSA key size |
| F-0143 | k8s-mesh/linkerd.yaml:5 | private-network | P2 | Linkerd mTLS |
| F-0145 | k8s-mesh/mesh.yaml:15 | private-network | P2 | Mesh mTLS on |
| F-0146 | k8s-mesh/mesh.yaml:23 | private-network | P2 | RSA/ECDSA/Ed25519 (key algorithm setting) |
| F-0004 | cloud-kms/kms.tf:15 | unknown | P1 | TLS 10 |
| F-0008 | cpp/more.c:1 | unknown | P1 | RSA PKCS#1 v1.5 encryption |
| F-0011 | cpp/more.c:4 | unknown | P1 | Legacy TLS minimum |
| F-0012 | cpp/tls.c:1 | unknown | P1 | Legacy TLS method |
| F-0013 | cpp/tls.c:2 | unknown | P1 | TLS certificate checks off |
| F-0014 | cpp/tls.c:3 | unknown | P1 | MD5/SHA-1 |
| F-0015 | cpp/tls.c:4 | unknown | P1 | RSA |
| F-0016 | cpp/tls.c:5 | unknown | P1 | C rand() |
| F-0017 | dart/main.dart:1 | unknown | P1 | MD5/SHA-1 |
| F-0018 | dart/main.dart:2 | unknown | P1 | TLS certificate checks off |
| F-0019 | dart/main.dart:3 | unknown | P1 | dart:math Random |
| F-0022 | databases/db.env.example:1 | unknown | P1 | DB TLS not enforced (disable) |
| F-0023 | databases/db.env.example:2 | unknown | P1 | Database TLS off |
| F-0025 | databases/db.env.example:4 | unknown | P1 | Plain-text service URL |
| F-0026 | databases/db2.env.example:1 | unknown | P1 | DB TLS not enforced (preferred) |
| F-0027 | databases/db2.env.example:2 | unknown | P1 | Database certificate checks off |
| F-0034 | docs/app.py:5 | unknown | P1 | Fast hash used for passwords |
| F-0035 | docs/app.py:5 | unknown | P1 | MD5 |
| F-0036 | docs/app.py:6 | unknown | P1 | AES-ECB |
| F-0037 | docs/app.py:7 | unknown | P1 | Legacy TLS method |
| F-0041 | dotnet/More.cs:1 | unknown | P1 | SHA-1 |
| F-0044 | dotnet/More.cs:4 | unknown | P1 | RSA PKCS#1 v1.5 encryption |
| F-0045 | dotnet/More.cs:5 | unknown | P1 | TLS certificate checks off |
| F-0047 | dotnet/Program.cs:1 | unknown | P1 | MD5 |
| F-0048 | dotnet/Program.cs:2 | unknown | P1 | RSA |
| F-0049 | dotnet/Program.cs:3 | unknown | P1 | Legacy TLS version |
| F-0051 | dotnet/Program.cs:5 | unknown | P1 | System.Random |
| F-0052 | go/main.go:4 | unknown | P1 | MD5 |
| F-0054 | go/main.go:11 | unknown | P1 | TLS certificate checks off |
| F-0055 | go/main.go:12 | unknown | P1 | RSA/DH/DSA (under 2048 bits) |
| F-0056 | go/more.go:1 | unknown | P1 | SHA-1 |
| F-0057 | go/more.go:2 | unknown | P1 | DES/RC4 |
| F-0059 | go/more.go:4 | unknown | P1 | Legacy x/crypto algorithm |
| F-0063 | go/more.go:9 | unknown | P1 | RSA PKCS#1 v1.5 encryption |

...and 155 more WEAK or QUANTUM-VULNERABLE findings. The appendix lists any that appear nowhere else.

## 10. Compliance mapping

Guidance only. Not a compliance assessment or legal advice. IDs are explained in references/compliance-mapping.md.

| Reference | Findings | Finding IDs |
|---|---|---|
| CCCS-ITSM.40.001 | 63 | F-0001, F-0005, F-0006, F-0007, F-0009, F-0010, F-0020, F-0024 ... |
| CNSA-2.0 | 63 | F-0001, F-0005, F-0006, F-0007, F-0009, F-0010, F-0020, F-0024 ... |
| FIPS-140-3 | 132 | F-0004, F-0008, F-0011, F-0012, F-0013, F-0014, F-0015, F-0016 ... |
| GDPR-32 | 132 | F-0004, F-0008, F-0011, F-0012, F-0013, F-0014, F-0015, F-0016 ... |
| HIPAA-164.312-a2iv | 58 | F-0014, F-0016, F-0017, F-0019, F-0034, F-0035, F-0036, F-0041 ... |
| HIPAA-164.312-e2ii | 74 | F-0004, F-0008, F-0011, F-0012, F-0013, F-0015, F-0018, F-0022 ... |
| LAW25-S10 | 132 | F-0004, F-0008, F-0011, F-0012, F-0013, F-0014, F-0015, F-0016 ... |
| NIST-IR-8547 | 63 | F-0001, F-0005, F-0006, F-0007, F-0009, F-0010, F-0020, F-0024 ... |
| PCI-DSS-12.3.3 | 206 | F-0001, F-0004, F-0005, F-0006, F-0007, F-0008, F-0009, F-0010 ... |
| PCI-DSS-3.5.1 | 58 | F-0014, F-0016, F-0017, F-0019, F-0034, F-0035, F-0036, F-0041 ... |
| PCI-DSS-3.6-3.7 | 4 | F-0122, F-0152, F-0154, F-0176 |
| PCI-DSS-4.2.1 | 74 | F-0004, F-0008, F-0011, F-0012, F-0013, F-0015, F-0018, F-0022 ... |
| PIPEDA-4.7 | 132 | F-0004, F-0008, F-0011, F-0012, F-0013, F-0014, F-0015, F-0016 ... |

## 11. Ignored items

No findings are ignored.

**Skipped by the scanner (4):**

| Path | Why |
|---|---|
| large-repo/dist/ | vendored or generated folder |
| large-repo/gen/api_pb2.py | generated file |
| large-repo/src/auto.py | generated file |
| large-repo/vendor/ | vendored or generated folder |

## 12. Unknowns

| What is unknown | What would settle it |
|---|---|
| How long the data behind each key-exchange or TLS finding must stay secret | Ask the data owners, or check retention and legal-hold rules |
| Whether an attacker can record the traffic for findings with exposure 'unknown' | Check network diagrams, or run --test live checks on hosts you list in --hosts |
| Files and folders that were skipped (4). See the skipped list | Scan them on their own with --path if they hold your own code |
| Crypto set by vendors, cloud consoles or runtime settings that are not in files | Check vendor docs (see references/standards-and-vendors.md), or run --test live checks |

33 finding(s) have class UNKNOWN: F-0021, F-0030, F-0031, F-0046, F-0050, F-0060, F-0067, F-0086, F-0087, F-0091, F-0112, F-0124, F-0125, F-0128, F-0140, F-0148, F-0149, F-0155, F-0162, F-0163, F-0178, F-0179, F-0199, F-0218, F-0222, F-0240, F-0244, F-0245, F-0246, F-0249, F-0252, F-0254, F-0255.

## 13. Plan

Dates count from the scan date. Owners are blank: assign a person or team to each row.

| Step | Priority | Findings | Target date | Owner |
|---|---|---|---|---|
| Fix now | P1 | 136 | 2027-01-03 | unassigned |
| Plan hybrid post-quantum key exchange | P2 | 45 | 2027-06-02 | unassigned |
| Plan long-lived signing keys and CAs | P3 | 16 | 2027-12-04 | unassigned |
| Plan short-lived tokens and signatures | P4 | 2 | 2028-05-27 | unassigned |
| Resolve unknowns | review | 27 | 2027-02-02 | unassigned |


## Appendix: other findings

These findings are counted in section 1 but are not listed in an earlier section (SAFE, PQ-READY, no action needed, or cut from a long list).

| ID | Where | Class | Priority | What |
|---|---|---|---|---|
| F-0002 | cloud-kms/kms.tf:6 | SAFE | none | AES-256-GCM (symmetric key) |
| F-0003 | cloud-kms/kms.tf:10 | PQ-READY | none | ML_DSA_65 |
| F-0053 | go/main.go:6 | SAFE | none | SHA-2 |
| F-0058 | go/more.go:3 | SAFE | none | x/crypto password hashing |
| F-0066 | go/more.go:12 | SAFE | none | AES-GCM |
| F-0077 | iac/main.tf:26 | PQ-READY | none | Load balancer PQ TLS policy |
| F-0083 | identity-tokens/auth.js:1 | SAFE | none | JWT HMAC (HS256/384/512) |
| F-0088 | identity-tokens/auth.js:6 | SAFE | none | HMAC-SHA256 |
| F-0099 | java/App.java:5 | SAFE | none | AES-GCM |
| F-0102 | java/App.java:8 | SAFE | none | Spring password encoder |
| F-0116 | js/app.js:2 | SAFE | none | bcrypt |
| F-0118 | js/app.js:4 | SAFE | none | SHA-2 |
| F-0126 | js/hashing.js:8 | SAFE | none | HMAC-SHA256 |
| F-0135 | js/more.js:7 | SAFE | none | scrypt |
| F-0136 | js/more.js:8 | SAFE | none | PBKDF2 |
| F-0137 | js/more.js:9 | SAFE | none | Argon2 |
| F-0168 | mobile/Crypto.swift:3 | SAFE | none | AES-GCM / ChaChaPoly |
| F-0172 | mobile/More.kt:2 | SAFE | none | Tink AEAD |
| F-0184 | php/index.php:3 | SAFE | none | password_hash |
| F-0191 | php/more.php:5 | SAFE | none | Argon2 (sodium) |
| F-0198 | python/app.py:12 | SAFE | none | bcrypt |
| F-0211 | python/more.py:13 | SAFE | none | Argon2 |
| F-0212 | python/more.py:14 | SAFE | none | PBKDF2 |
| F-0213 | python/more.py:15 | SAFE | none | Fernet (AES-128-CBC + HMAC) |
| F-0216 | python/more.py:18 | SAFE | none | ChaCha20-Poly1305 |
| F-0217 | python/more.py:19 | PQ-READY | none | ML-DSA / SLH-DSA |
| F-0221 | python/more.py:23 | SAFE | none | XSalsa20/ChaCha20 AEAD |
| F-0229 | ruby/app.rb:4 | SAFE | none | bcrypt |
| F-0234 | rust/main.rs:2 | SAFE | none | AEAD cipher |
| F-0242 | secret-managers/vault.tf:6 | SAFE | none | Vault Transit symmetric key |
| F-0262 | web-servers/nginx-pq.conf:2 | PQ-READY | none | ML-KEM (FIPS 203) or hybrid |

