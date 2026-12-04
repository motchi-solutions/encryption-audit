# Compliance mapping

**Guidance only. Not a compliance assessment or legal advice.** A finding that points to a requirement means "this may matter for that requirement". It does not mean you pass or fail it. Ask your assessor or counsel.

The scanner adds a `compliance` list to each finding (see `scripts/compliance_map.py`). Each ID is explained here, with a source and a date. Anything not confirmed from a source is marked VERIFY.

## How findings map

| Finding | References added |
|---|---|
| WEAK, in transit (key exchange, TLS, tokens, certificates, signatures, public keys) | PCI-DSS-4.2.1, HIPAA-164.312-e2ii, FIPS-140-3, GDPR-32, PIPEDA-4.7, LAW25-S10, PCI-DSS-12.3.3 |
| WEAK, stored data (symmetric, hash, MAC, passwords, random numbers, keys) | PCI-DSS-3.5.1, HIPAA-164.312-a2iv, FIPS-140-3, GDPR-32, PIPEDA-4.7, LAW25-S10, PCI-DSS-12.3.3 (plus PCI-DSS-3.6-3.7 for key material) |
| QUANTUM-VULNERABLE | NIST-IR-8547, CNSA-2.0, CCCS-ITSM.40.001, PCI-DSS-12.3.3 |
| UNKNOWN (keys, TLS settings, tokens) | PCI-DSS-12.3.3 |
| SAFE, PQ-READY | none |

## Reference IDs

| ID | What it asks (short) | Source | Status |
|---|---|---|---|
| `PCI-DSS-4.2.1` | Use strong cryptography and secure protocols to protect card data sent over open, public networks. | https://www.pcisecuritystandards.org/document_library/ | Wording not confirmed from the standard. **VERIFY** against PCI DSS v4.0.1 (current text is v4.0.1, published June 2024: secondary source, 2026-12-03). |
| `PCI-DSS-3.5.1` | Make stored account numbers unreadable with strong cryptography (for example keyed hashes or encryption). | https://www.pcisecuritystandards.org/document_library/ | Not found in search. **VERIFY** against the standard. |
| `PCI-DSS-3.6-3.7` | Protect cryptographic keys, and manage their life cycle. | https://www.pcisecuritystandards.org/document_library/ | Not found in search. **VERIFY** against the standard. |
| `PCI-DSS-12.3.3` | Keep an inventory of cipher suites and protocols in use, review it at least every 12 months, and have a plan to respond to changes in cryptographic risk. Reported as mandatory from 2025-03-31. | https://www.halock.com/are-you-keeping-an-inventory-of-cipher-suites-and-certificates-for-the-new-pci-dss | Secondary source. Last verified: 2026-12-03. **VERIFY** the date and wording in the standard. |
| `FIPS-140-3` | Use cryptographic modules validated under FIPS 140-3 and approved algorithms. Algorithm transitions are described in NIST SP 800-131A (Rev 2 is current; Rev 3 was a draft: 2024-10-21). | https://csrc.nist.gov/projects/cryptographic-module-validation-program/programmatic-transitions | Last verified: 2026-12-03. **VERIFY** whether SP 800-131A Rev 3 is final. |
| `HIPAA-164.312-a2iv` | Mechanism to encrypt and decrypt ePHI at rest. "Addressable": do it if a risk analysis finds it reasonable and appropriate, or document why not and use an equivalent measure. | https://www.hhs.gov/hipaa/for-professionals/faq/is-the-use-of-encryption-mandatory-in-the-security-rule/index.html | Last verified: 2026-12-03. |
| `HIPAA-164.312-e2ii` | Encrypt ePHI in transit when appropriate. Also addressable. | https://www.law.cornell.edu/cfr/text/45/164.312 | Last verified: 2026-12-03. |
| `GDPR-32` | Appropriate technical measures for security, which can include encryption of personal data, judged by risk. | https://eur-lex.europa.eu/eli/reg/2016/679/oj | Not searched in this build. **VERIFY** (Article 32(1)(a)). |
| `PIPEDA-4.7` | Safeguards that fit how sensitive the data is. Encryption is an example of a technological measure, and no specific standard is named. | https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/principles/p_safeguards/ | Last verified: 2026-12-03. |
| `LAW25-S10` | Quebec private-sector privacy law: take security measures that fit the sensitivity, purpose, amount and form of the data. | https://www.legisquebec.gouv.qc.ca/en/document/cs/P-39.1 | Not searched in this build. **VERIFY** the section number and wording. |
| `NIST-IR-8547` | Plan to move off quantum-vulnerable public-key algorithms. Reported dates: deprecated after 2030, disallowed after 2035. | https://www.helpnetsecurity.com/2026/10/28/nist-post-quantum-cryptography-migration-roadmap/ | Secondary source. Last verified: 2026-12-03. **VERIFY** in the NIST document (see [standards-and-vendors.md](standards-and-vendors.md)). |
| `CNSA-2.0` | NSA suite for national security systems: ML-KEM-1024 and ML-DSA-87, with dates by system type. | https://www.encryptionconsulting.com/education-center/what-is-cnsa-2-0/ | Secondary source. Last verified: 2026-12-03. **VERIFY** against the current NSA FAQ. |
| `CCCS-ITSM.40.001` | Canada's roadmap for moving Government of Canada non-classified systems to post-quantum cryptography. Target end-state 2035. | https://cyber.gc.ca/en/guidance/roadmap-migration-post-quantum-cryptography-government-canada-itsm40001 | Last verified: 2026-12-03. **VERIFY** interim dates (see standards file). |

## Using this in a report

Section 10 of the report lists the references that apply, grouped by finding. Always print this line under it:

> Guidance only. Not a compliance assessment or legal advice.

Do not write "compliant" or "non-compliant" anywhere. Say "may be relevant to".
