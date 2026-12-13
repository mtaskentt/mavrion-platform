# MAVRION CLASSIC — System Architecture

**Status:** Proposed architecture for the first MVP  
**Product principle:** Build a useful, trustworthy collector product before adding tokenization or financial features.  
**Repository:** `mtaskentt/mavrion-platform`

## 1. Architecture decisions

1. **Chain-agnostic core.** Vehicle records, user accounts, evidence, creator rights, moderation, and collector profiles must work without a blockchain connection.
2. **Off-chain first.** Store structured records and private evidence in a conventional application database and controlled file storage. Use a blockchain only for narrowly defined proofs or collectible ownership when there is a clear user benefit.
3. **Mobile-first and low-bandwidth.** The first experience must work well on Android phones, modest connections, and small screens.
4. **Wallet-optional onboarding.** Visitors and collectors can explore without connecting a wallet. Wallet connection is an optional capability, not a prerequisite for using the passport demo.
5. **Evidence before claims.** The system records who submitted each claim, when it was submitted, what evidence supports it, who reviewed it, and its current verification status.
6. **No premature financial product.** Fractional ownership, custody, investment offers, token sales, and payment-enabled secondary trading are outside the MVP.

## 2. High-level system

The initial implementation should be a **modular monolith**, not a collection of microservices. This keeps hosting, operations, and maintenance affordable while preserving clear boundaries between product domains.

```text
Mobile / Desktop Web
        |
        v
Web Application (English first, Turkish next)
        |
        v
Application API
  |       |        |         |
  v       v        v         v
Identity Passport Collectibles Creator & Community
  |       |        |         |
  +-------+--------+---------+
                  |
        PostgreSQL database
                  |
        Private / public object storage
                  |
        Background jobs & audit log
                  |
        Integration adapters (optional)
           |          |          |
        Blockchain  Email     Analytics
        adapter     adapter   (privacy-aware)
```

The diagram describes logical boundaries, not a commitment to a specific hosting provider or blockchain.

## 3. Core application modules

### 3.1 Identity and access
- Email-based account creation and recovery.
- Role-based permissions: visitor, collector, vehicle owner, creator, invited verifier, moderator, administrator.
- Optional wallet linking in a later phase.
- Never request or store seed phrases or private keys.
- Strong administrator authentication and least-privilege access.

### 3.2 Vehicle Passport
A passport is a structured history of a vehicle, not an automatic certificate of authenticity.

Suggested record groups:
- Public vehicle profile: make, model, year or year range, broad specification, selected images.
- Private identifiers: VIN and sensitive ownership documents, access-restricted and never placed on a public chain.
- Provenance events: ownership-related evidence, import/export documents, registrations, auction records, exhibitions, restoration and maintenance.
- Evidence attachments: document or image, source, submission time, access level and retention policy.
- Verification history: reviewer, method, date, decision, notes and conflicts.

Every individual claim must carry its own status:
- Unsubmitted
- Owner supplied
- Document checked
- Expert attested
- Disputed
- Rejected

A verified document does not make every other claim in the passport verified. The UI must show the status and evidence scope clearly.

### 3.3 Digital Collectibles
- Collection pages, item pages, creator attribution and edition details.
- Rights and license statement for each artwork.
- Clear distinction between owning a digital token and owning copyright or a physical vehicle.
- Initially support gallery entries and demo collectibles without minting or payments.
- Minting can be added only after rights, metadata permanence, wallet support, fees and chain choice have been reviewed.

### 3.4 Creator and collector profiles
- Creator biography, portfolio and rights declarations.
- Collector profile and optional digital garage.
- Public/private visibility controls.
- Reporting, moderation and takedown process.

### 3.5 Administration and trust
- Review queues for passport claims and creator submissions.
- Immutable-style append-only audit events for important administrative actions.
- Dispute handling and correction history.
- Abuse reporting, rate limits and account suspension controls.
- No administrator should silently overwrite a historical verification decision; corrections should create a new event.

## 4. Data and storage boundaries

### PostgreSQL
Use a relational database for users, roles, vehicles, claims, evidence metadata, verification events, collections, items, rights declarations, reports and audit events.

### Object storage
Store uploaded images and documents separately from relational records.
- Private evidence must use access-controlled storage and short-lived access links.
- Public media must be rights-cleared and moderated.
- Generate optimized image sizes for mobile connections.
- Backups and restore tests are required before a real pilot.

### Data classification
- **Public:** approved profile details, public images, public collection metadata.
- **Private:** email, account settings, owner contact details.
- **Restricted:** full VIN, identity documents, registration certificates, contracts and other sensitive evidence.

Do not put personal data, full VINs, identity documents, private addresses, or confidential contracts on a public blockchain. Define retention and deletion rules before collecting sensitive evidence.

## 5. Blockchain integration boundary

The application core must not depend directly on a specific chain SDK. Define an adapter interface that can later support:
- Network and chain identification.
- Wallet address association (optional).
- Transaction submission and confirmation tracking.
- Token or NFT metadata references.
- Proof anchoring for selected passport record versions.

A chain adapter is not part of the first MVP unless a validated use case requires it. The product must remain usable if a blockchain is unavailable.

### Proof anchoring model
If later introduced:
1. Create a versioned snapshot of the exact public-safe record fields.
2. Canonicalize and hash that snapshot.
3. Store the snapshot and supporting evidence under the applicable access controls.
4. Anchor only the hash and minimal non-sensitive reference data on-chain.
5. Provide a way to independently verify that a retrieved snapshot matches the anchored hash.

A blockchain timestamp or hash proves that particular data existed in a particular form; it does **not** prove the underlying vehicle claim is true.

### NFT and rights model
A token may represent a digital collectible under its stated license. It does not automatically transfer:
- Copyright or reproduction rights.
- Trademark rights.
- Ownership of a physical vehicle.
- A share in a vehicle or a right to investment returns.

Use only original works or assets with documented licenses and permissions. Do not reproduce manufacturer logos, protected photographs, or recognizable commercial artwork without appropriate rights clearance.

## 6. Security and privacy baseline

- HTTPS everywhere; secure session handling and protected secrets.
- Role-based authorization enforced on the server, not only hidden in the interface.
- Input validation, upload type/size limits, malware scanning where available, and rate limiting.
- Audit important actions: login security events, evidence access, claim decisions, rights changes and administrator actions.
- Encrypt sensitive data in transit and at rest where supported by the chosen hosting stack.
- Keep production secrets out of GitHub and client-side code.
- Separate development, test and production environments.
- Dependency updates and vulnerability checks.
- Document backup frequency, recovery objectives and restore procedure.
- Privacy notice, consent, data access/correction/deletion workflow and incident response plan before a public pilot.

## 7. API and interface principles

- Version the API from the beginning (for example, `/api/v1`).
- Use stable internal IDs; do not use wallet addresses or VINs as primary identifiers.
- Paginate lists and optimize media for mobile.
- Return explicit verification status and evidence scope with each claim.
- Make errors understandable and avoid exposing private record details.
- Support English as the primary interface language and Turkish localization without duplicating business logic.
- Meet basic accessibility expectations: readable contrast, keyboard navigation and clear form labels.

## 8. Suggested technology choices (not yet locked)

| Layer | Initial direction | Why |
|---|---|---|
| Web UI | TypeScript-based responsive web application | Maintainable, mobile-first experience |
| Server | TypeScript API in the same application initially | One deployable unit and clear module boundaries |
| Database | PostgreSQL | Reliable relational data and audit-friendly records |
| Media | S3-compatible object storage | Separate public media from private evidence |
| Background work | Small job queue only when needed | Avoid unnecessary infrastructure |
| Blockchain | Adapter interface; no chain selected for MVP | Preserve independence and avoid premature fees |
| Hosting | Select after a cost, region, privacy and backup comparison | Avoid vendor lock-in and surprise operating costs |

These are recommendations for evaluation, not deployed components or final vendor decisions.

## 9. MVP deployment shape

Start with:
- One web application.
- One API/application runtime.
- One PostgreSQL database.
- One object-storage bucket with private/public separation.
- Basic monitoring, backups and an administrator account.
- Separate staging and production configuration.

Do not begin with Kubernetes, multiple microservices, a custom blockchain, a token launch, or a complex cross-chain bridge.

## 10. Delivery sequence

### Phase A — Product foundation
- Confirm first pilot geography and language priorities.
- Define data model and privacy classification.
- Create clickable mobile-first prototype.
- Validate the passport workflow with collectors and specialists.

### Phase B — Working MVP
- Accounts and roles.
- Public discovery and collector profiles.
- Vehicle passport creation and evidence submission.
- Claim-level verification and reviewer queue.
- Digital collectibles gallery with rights declarations.
- Reporting, moderation, audit trail and backups.

### Phase C — Controlled pilot
- Invite a small group of owners, collectors, creators and independent specialists.
- Measure completed passports, evidence quality, review time, repeat visits and creator interest.
- Publish limitations and corrections transparently.

### Phase D — Optional Web3 capabilities
Only after user demand and legal/rights review:
- Wallet linking.
- Digital collectible minting.
- Selective proof anchoring.
- Additional chain adapters if there is a clear need.

### Phase E — Real-world asset models
Fractional ownership or investment-linked rights require jurisdiction-specific legal analysis, licensed/qualified partners where required, custody and transfer controls, investor disclosures, AML/KYC assessment, tax treatment and consumer protection review. This phase is not approved by this architecture and must not be marketed as available.

## 11. Open decisions requiring founder approval

1. First pilot geography and applicable privacy/consumer laws.
2. Whether the first pilot focuses on vehicle passports or creator collectibles.
3. Which independent experts or restoration businesses could review evidence.
4. Hosting region and provider after cost/security comparison.
5. Account verification level and wallet-linking timing.
6. Evidence retention, dispute and takedown policies.
7. Legal review scope before any paid collectible or real-asset feature.

## 12. Definition of done for the architecture

The architecture is ready to guide implementation when:
- The founder approves the first pilot scope and geography.
- Data classification and claim verification rules are agreed.
- A prototype can demonstrate the passport and gallery journeys on an Android phone.
- The selected stack has a documented cost estimate, backup plan and security baseline.
- The product can operate without a blockchain connection.
- No interface implies that an unverified claim, NFT, or blockchain hash proves physical ownership or authenticity.
