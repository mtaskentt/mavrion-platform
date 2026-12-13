# MAVRION WEB3 & NFT SECURITY BASELINE

**Status:** Pre-implementation security requirements  
**Scope:** MAVRION CLASSIC digital collectibles and future wallet features  
**Release state:** No wallet connection, contract deployment, minting or sale is authorized by this document.

## 1. Security objectives

MAVRION must protect collectors from misleading asset claims, unauthorized transactions, compromised creator/admin accounts, malicious metadata and unsafe wallet interactions.

The platform must never ask for a seed phrase or private key. Signing happens in the user's wallet; MAVRION receives only the public address and the result needed for the requested action.

## 2. Wallet connection principles

- Browsing, reading vehicle passports and viewing collection pages must work without a wallet.
- Request wallet connection only when a feature genuinely needs it.
- Explain the exact action before opening a wallet prompt.
- Never request a signature as a hidden login or vague verification step.
- Distinguish message signatures from transactions that can move assets or spend funds.
- Show network name, account address and transaction purpose before user confirmation.
- Detect wrong-network and account-change states; stop the action and explain how to recover.
- Do not store private keys, seed phrases or wallet recovery material.
- Do not infer a user's legal identity or physical-asset ownership from wallet control alone.

## 3. Smart-contract scope

For a first collectible release, prefer a widely used, well-documented NFT standard and minimal contract behavior. Avoid custom transfer taxes, hidden mint authority, upgrade mechanisms or complex royalty logic unless there is a documented requirement and independent review.

Before any mainnet deployment:
- define the exact collection owner and admin permissions;
- document whether supply is fixed or additional minting is possible;
- define pause, freeze, burn and upgrade behavior, if any;
- make privileged functions discoverable and publicly documented;
- test access control, reentrancy exposure, signature handling and edge cases;
- verify source code and compiler settings on the relevant explorer;
- obtain independent security review appropriate to contract complexity;
- publish the contract address only after deployment and verification.

A marketplace royalty setting is not a universal guarantee that every secondary sale will pay royalties. Public wording must reflect the selected marketplace and standard's actual behavior.

## 4. Metadata and media security

- Validate media type, file size and file content; do not trust file extensions alone.
- Strip EXIF and other unnecessary embedded metadata from public images.
- Scan uploaded files and isolate processing from the application server.
- Use versioned metadata and a documented recovery/pinning process.
- Verify media and metadata checksums before publication.
- Prevent user-submitted HTML or scripts from executing in collection pages.
- Keep private evidence in access-controlled storage, never in public token metadata.
- Provide a takedown and dispute workflow for rights complaints.

## 5. Application and account security

- Enforce server-side authorization for every private record and administrative action.
- Use least-privilege roles for creator, reviewer and administrator.
- Require strong authentication for privileged accounts and support multi-factor authentication where available.
- Log sensitive administrative changes without logging secrets or private documents.
- Rate-limit authentication, uploads, mint preparation and public endpoints.
- Protect against CSRF, XSS, injection, insecure direct object references and unsafe redirects.
- Keep secrets in managed server-side secret storage; never commit API keys or credentials to the repository.
- Maintain dependency scanning, pinned versions, code review and automated tests.

## 6. Transaction safety and user disclosures

Before a transaction is requested, show:
- the network and contract;
- the asset or token identifier, if known;
- the action (mint, transfer, approve, list, or other);
- any known network fee and marketplace fee;
- permissions being granted, including token approvals;
- whether the action is reversible.

Do not describe an approval as a transfer. Explain that broad token approvals may allow a contract to move assets and should be limited where the wallet and standard support it.

## 7. Threat model

| Threat | Minimum mitigation |
|---|---|
| Fake MAVRION site or collection | Publish canonical links and verified contract addresses; warn against lookalikes. |
| Compromised admin account | MFA, least privilege, approval separation and audit logs. |
| Malicious creator upload | File validation, malware scanning, isolated processing and moderation. |
| Metadata replacement or loss | Versioning, checksums, durable storage and recovery tests. |
| Phishing signature | Human-readable signing purpose; no vague signature prompts. |
| Wrong network or contract | Chain and contract verification before every write action. |
| False vehicle provenance | Evidence source, verification level, reviewer scope and dispute state displayed. |
| Misleading NFT ownership claim | Plain-language licence and explicit physical-ownership disclaimer. |
| Unauthorized mint or supply change | Minimal contract permissions, public source verification and independent review. |

## 8. Required test gates

### Prototype gate
- Wallet-free browsing works.
- Demo content is visibly labeled.
- No secrets or personal documents are collected.
- Public/private data boundaries are tested.

### Testnet gate
- Wallet connect/disconnect and account/network changes work.
- Message signing and transaction prompts are clearly distinguished.
- Mint, transfer and metadata reads are tested with test assets.
- Contract permissions and failure cases are covered.
- Metadata integrity and recovery are tested.

### Mainnet gate
- Legal and rights reviews are complete.
- Contract source is verified and independently reviewed.
- Admin security and incident response are ready.
- Fees, supply, licence, marketplace and user disclosures are final.
- Founder explicitly approves the specific deployment and release.

## 9. Incident readiness

Prepare a public contact route, internal incident owner, severity definitions, evidence-preservation process, user notification plan and documented steps for pausing affected features. Never promise that an on-chain transaction can be reversed.

## 10. Non-negotiable rule

No mainnet deployment, minting, paid listing, custody, investment offer or RWA tokenization proceeds from this specification alone. Each requires implementation, testing, legal review where applicable and separate explicit approval.
