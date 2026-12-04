# Standards and vendor status

Every claim here has a "last verified" date and a source. "Last verified" means the date a search result or page was checked, not that a primary document was read in full. Anything marked **VERIFY** was not confirmed
from a primary source. Check it before you put it in a report. Most sources below are secondary summaries
found by web search on the verify date, so treat dates as "reported", not "certain".

Verify date for this file unless a line says otherwise: **2026-12-03**.

## NIST standards

| Item | Status | Source |
|---|---|---|
| FIPS 203 (ML-KEM, key exchange) | Approved 2024-08-13, effective 2024-08-14 (NIST announcement and Federal Register notice). Last verified: 2026-12-03 | https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards |
| FIPS 204 (ML-DSA, signatures) | Approved 2024-08-13, effective 2024-08-14 (NIST announcement and Federal Register notice). Last verified: 2026-12-03 | https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards |
| FIPS 205 (SLH-DSA, hash-based signatures) | Approved 2024-08-13, effective 2024-08-14 (NIST announcement and Federal Register notice). Last verified: 2026-12-03 | https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards |
| FIPS 206 (FN-DSA, from Falcon) | Still a draft in what I found. Final reported for late 2026 or early 2027. **VERIFY** at csrc.nist.gov. Last checked: 2026-12-03 | https://csrc.nist.gov/presentations/2025/fips-206-fn-dsa-falcon |
| HQC (backup key exchange) | Selected March 2025. Draft standard and final (reported 2027) not confirmed. **VERIFY**. Last checked: 2026-12-03 | https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption |
| NIST IR 8547 (transition) | Secondary sources report a final version on 2026-10-27. They say quantum-vulnerable public-key algorithms are deprecated after 2030 and disallowed after 2035. They also say AES, SHA-2 and SHA-3 are not expected to need replacement. Sources disagree on some details. **VERIFY** against the NIST document. Last checked: 2026-12-03 | https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/ |

How the skill uses this: ML-KEM, ML-DSA and SLH-DSA are the PQ-READY algorithms. FN-DSA and HQC are not
yet counted as PQ-READY in the scanner because their standards are not confirmed final.

## National and regional roadmaps

| Item | What it says | Source |
|---|---|---|
| NSA CNSA 2.0 | Use ML-KEM-1024 and ML-DSA-87. For web browsers, servers and cloud services: support and prefer CNSA 2.0 by 2025, use it exclusively by 2033. Network equipment: prefer by 2026, exclusive by 2030. Operating systems: prefer by 2027, exclusive by 2033. Dates changed between FAQ versions. **VERIFY** against the current NSA FAQ. Last checked: 2026-12-03 | https://www.encryptionconsulting.com/education-center/what-is-cnsa-2-0/ |
| Canada, Cyber Centre ITSM.40.001 | Roadmap for Government of Canada non-classified systems. Released June 2025. Departments submit an initial plan by April 2026 and report each year. End-state target is 2035. An interim 2031 date comes from a secondary source. **VERIFY** the phase dates in the PDF. Last checked: 2026-12-03 | https://cyber.gc.ca/en/guidance/roadmap-migration-post-quantum-cryptography-government-canada-itsm40001 |
| EU coordinated roadmap | Published 23 June 2025. Member States start by end of 2026, move high-risk and critical systems by end of 2030, and finish medium and low-risk systems by 2035. A follow-up deliverable is in progress. **VERIFY** exact wording. Last checked: 2026-12-03 | https://digital-strategy.ec.europa.eu/en/library/coordinated-implementation-roadmap-transition-post-quantum-cryptography |

These are government rules, not law for most private companies. They are still a good guide for planning dates.

## Spec and library facts used by the skill

| Item | Fact | Source |
|---|---|---|
| CycloneDX | Version 1.7 is the latest found (released October 2025). CBOM support started in 1.6. The 1.7 JSON schema was read on 2026-12-03 and confirms `cryptographic-asset` components with `cryptoProperties.assetType` of `algorithm`, `certificate`, `protocol` or `related-crypto-material`. `cbom.json` uses `specVersion` 1.7. Check for a newer version before each release of the skill. | https://cyclonedx.org/news/cyclonedx-v1.7-released and https://github.com/CycloneDX/specification/blob/master/schema/bom-1.7.schema.json |
| OpenSSL 3.5 | Released 2025-04-08. Adds ML-KEM, ML-DSA and SLH-DSA. Default TLS key shares include X25519MLKEM768 and X25519. OpenSSL 3.5 is an LTS release (**VERIFY** LTS end date). A mailing-list report says hybrid key generation failed on 3.5.5 with the default provider. That report is not confirmed. | https://openssl-library.org/news/openssl-3.5-notes |
| OpenSSH | A mailing-list post says OpenSSH 10 uses mlkem768x25519-sha256 by default. **VERIFY** in the OpenSSH release notes. | https://lists.openstack.org/archives/list/openstack-discuss@lists.openstack.org/message/JS33IX5TAD4RDSV6DXP2GKMDW7DKPDHV |
| Go | A Go-native ML-KEM exists (RHEL 10.2 ships Go 1.26 with it). The release in which `crypto/mlkem` and the default hybrid group first appeared is **VERIFY** (check the Go release notes). | https://access.redhat.com/node/7119430 |
| Java, .NET | .NET 10 and Windows CNG have ML-KEM and ML-DSA generally available (November 2025). Java JEP numbers and release are **VERIFY**. | https://techcommunity.microsoft.com/t5/microsoft-security-community/post-quantum-cryptography-apis-now-generally-available-on/ba-p/4469093 |
| Agent Skills format | `name`: up to 64 characters, lowercase letters, digits and hyphens, no leading or trailing hyphen, should match the folder name. `description`: required, up to 1024 characters. Body under about 500 lines is recommended. Last verified: 2026-12-03 | https://agentskills.io/specification |

## Cloud and CDN vendor status

Vendor status changes often. Always re-check before you tell a user "your vendor supports X".

| Vendor | Status found | Source |
|---|---|---|
| AWS CloudFront | Client-to-edge connections prefer hybrid PQ key exchange. No customer action, but clients must be new enough. Last verified: 2026-12-03 | https://aws.amazon.com/security/post-quantum-cryptography/aws-pq-readiness-confidentiality/ |
| AWS ALB and NLB | Opt-in. Choose a PQ-TLS security policy on the listener. Exact policy names: **VERIFY**. Last verified: 2026-12-03 | https://aws.amazon.com/about-aws/whats-new/2025/11/network-load-balancers-post-quantum-key-exchange-tls |
| AWS KMS, ACM, Secrets Manager | Hybrid ML-KEM TLS on endpoints since April 2025. Clients must be updated. Old Kyber support to be removed in 2026. KMS supports ML-DSA keys (Sign, Verify). AWS Private CA supports ML-DSA. CloudHSM ML-DSA was listed as preview: **VERIFY**. Last verified: 2026-12-03 | https://aws.amazon.com/blogs/security/ml-kem-post-quantum-tls-now-supported-in-aws-kms-acm-and-secrets-manager |
| Google Cloud KMS | ML-KEM, ML-DSA and SLH-DSA keys reported generally available. Last verified: 2026-12-03 | https://cloud.google.com/blog/products/identity-security/pqc-in-plaintext-google-clouds-post-quantum-cryptography-roadmap |
| Google Cloud load balancers | X25519MLKEM768 on client-to-load-balancer connections. The docs say it becomes default from October 2026, and can be deferred to October 2027 with a DEFERRED setting. The blog says opt-in. **VERIFY** which applies. No ML-DSA certificate support found. Last verified: 2026-12-03 | https://docs.cloud.google.com/load-balancing/docs/post-quantum-tls |
| Microsoft Windows and .NET | ML-KEM and ML-DSA in CNG, GA November 2025 (Windows Server 2025, Windows 11 24H2 and 25H2, .NET 10). TLS hybrid key exchange in Windows 11 via cumulative updates. Reported to allow ML-KEM-1024 only: **VERIFY**. Last verified: 2026-12-03 | https://techcommunity.microsoft.com/blog/post-quantum-crypto-tech-blog/windows-tls-1-3-and-post-quantum-crypto-faq/4556389 |
| Azure Key Vault, Front Door, App Gateway | Not found. Treat as **VERIFY / unknown**. | Check Microsoft Learn. |
| Cloudflare | Over 60% of client traffic used PQ key exchange by February 2026. PQ authentication to customer origins (Authenticated Origin Pulls, custom origin trust store) reported. Origin-side support is shown on Cloudflare Radar. Last verified: 2026-12-03 | https://blog.cloudflare.com/radar-origin-pq-key-transparency-aspa/ |
| Other vendors (Akamai, Fastly, Azure CDN, Oracle, IBM and so on) | Not checked. **VERIFY** per vendor when found in a scan. | n/a |

## Rules the skill takes from this

1. A finding is only "PQ-READY" when it uses a final NIST algorithm (ML-KEM, ML-DSA, SLH-DSA) or a hybrid group made of one.
2. Pre-standard names (Kyber, Dilithium, X25519Kyber768Draft00) are reported as UNKNOWN with a fix to move to the final names.
3. When a vendor status is **VERIFY**, the report says "vendor status unverified" and does not claim support or lack of support.
