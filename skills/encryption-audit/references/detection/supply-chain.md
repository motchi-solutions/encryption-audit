# Supply chain

Reads lockfiles and manifests (`package-lock.json`, `requirements*.txt`, `poetry.lock`, `Cargo.lock`, `go.mod`, `Gemfile.lock`, `composer.lock`, `pom.xml`) for crypto libraries and versions, a short list of known-weak versions (each marked VERIFY below), Dockerfile base images and `OPENSSL_VERSION`, and CI files for signing (Sigstore, GPG), OIDC trust and unpinned actions.

**Files read:** `dockerfile`, `*.dockerfile`, `*.yml`, `*.yaml`, `*.sh`, `*.env`, `makefile`

| Rule ID | Class | What it finds | Fix |
|---|---|---|---|
| `SC-OPENSSL-VERSION` | QUANTUM-VULNERABLE | OpenSSL version. The OpenSSL version this build declares | Move to OpenSSL 3.5+ for default hybrid ML-KEM (VERIFY LTS) |
| `SC-IMAGE-UNPINNED` | UNKNOWN | Container image not pinned by digest. Base image can change without notice | Pin the image by @sha256 digest |
| `SC-ACTION-UNPINNED` | UNKNOWN | CI action not pinned to a commit. A CI step can change without notice | Pin the action to a full commit hash |
| `SC-CI-SIGSTORE` | QUANTUM-VULNERABLE | Sigstore / attestations. Artifact signing with Sigstore (classical keys by default: VERIFY) | Track Sigstore PQ plans. Keep verification policies strict |
| `SC-CI-GPG` | QUANTUM-VULNERABLE | GPG signing. Artifact or commit signing with GPG | Plan PQ OpenPGP when tools support it |
| `SC-CI-OIDC` | UNKNOWN | CI OIDC trust. CI jobs get cloud access with short-lived OIDC tokens | Check the subject and audience conditions on the cloud side |
| `SC-LIB` | UNKNOWN | Crypto library. A crypto library is in a lockfile or manifest. Its version is recorded | Keep libraries current. Check that algorithms are named in code findings |
| `SC-LIB-WEAK` | WEAK | Crypto library (known-weak version). A crypto library version with known problems (VERIFY each advisory) | Upgrade with the package manager (ask before running it) |
| `SC-NOHASH` | UNKNOWN | Dependencies without hash pins. Python requirements are not pinned with hashes | Use pip-compile --generate-hashes or a lockfile with hashes |

**Limits:** Known-weak versions are a short list, not a vulnerability database. Use your package manager's audit command for full coverage.

Rule IDs here are checked against the scanner by `tests/run-tests`. To add a rule, see [CONTRIBUTING.md](../../../../CONTRIBUTING.md).
