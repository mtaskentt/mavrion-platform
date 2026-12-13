# MAVRION — PROVENANCE, NFT & RWA LINKING MODEL

**Status:** Technical design specification  
**Scope:** MAVRION CLASSIC  
**Purpose:** Connect real-world vehicle records, digital collectibles and future Web3 assets without confusing their legal or technical meaning.

## 1. Core model

MAVRION uses one internal product graph with four distinct record types:

1. **Vehicle Record** — an internal identity for a physical vehicle.
2. **Evidence Record** — a claim and its supporting material, source, date and review state.
3. **Digital Collectible** — an original artwork or licensed digital edition.
4. **Token Record** — a later on-chain representation of a specific collectible or credential.

A future regulated real-world ownership instrument, if legally approved, is a separate fifth record type. It must never be inferred from a Vehicle Record, Evidence Record or ordinary NFT.

## 2. Relationship graph

```text
Vehicle Record
  ├── Evidence & History Records
  │     ├── owner-submitted
  │     ├── document-checked
  │     └── expert-attested
  ├── Related Digital Collectibles
  │     └── Collectible Metadata + Licence
  │             └── Optional Token Record
  └── Future Legal Ownership Instrument
        └── Separate agreement, issuer and compliance process
```

Every relationship is explicit and typed. A collectible may be inspired by or associated with a vehicle; that association alone does not prove ownership, endorsement, authenticity or rights in the physical vehicle.

## 3. Evidence lifecycle

Each evidence item must carry:
- a unique internal identifier;
- the related vehicle identifier;
- a claim category (identity, bodywork, paint, design, mechanical, interior, restoration, maintenance or event);
- a concise claim and event date, where known;
- submitter role and submission timestamp;
- evidence type and private storage reference;
- review status and verification level;
- reviewer identity/role and review timestamp, when applicable;
- correction, dispute and supersession history.

Allowed verification labels:
- **Owner supplied:** submitted by an owner or contributor; not independently checked.
- **Document checked:** a reviewer inspected specified documents; scope and limitations are shown.
- **Expert attested:** a qualified reviewer attested to a defined claim; credentials and scope are shown.

Verification applies only to the stated claim and evidence scope, not automatically to the entire vehicle.

## 4. Privacy-preserving proof design

- Keep full VINs, registration plates, identity documents, addresses, signatures and original evidence files off-chain.
- Use private access-controlled storage for sensitive evidence.
- Where a public proof is justified, publish only a cryptographic digest of a finalized, non-sensitive evidence package and the minimum public metadata required.
- Record the hash algorithm, canonicalization/version, timestamp and record version.
- A hash proves that a later file matches a previously committed digest; it does not prove that the file is true, authentic or independently verified.
- Never place a hash of low-entropy personal data on a public chain if it could be guessed or correlated.
- Support correction and revocation notices. An immutable historical proof must not prevent the current record from clearly showing a dispute or correction.

## 5. Collectible lifecycle and token binding

A digital collectible progresses through:
1. concept;
2. original artwork production;
3. rights and similarity review;
4. creator and licence approval;
5. metadata preparation;
6. quality and security review;
7. founder release approval;
8. optional testnet validation;
9. optional mainnet mint and marketplace publication.

The token record, if minted, must point to a stable metadata identifier and disclose:
- creator and provenance;
- media and metadata version;
- edition number and total edition size, if fixed;
- exact licence granted to the holder;
- whether AI tools materially assisted creation;
- network, contract and token identifier;
- what the token does and does not represent.

No token may silently inherit rights to a physical vehicle, vehicle title, revenue, copyright or investment returns.

## 6. Future RWA boundary

A real-world ownership or fractional-rights product requires its own legal and operational model, including:
- identifiable issuer and accountable operator;
- enforceable agreements defining the exact right;
- title, custody and transfer process;
- jurisdiction and consumer-law review;
- financial-regulatory, AML/KYC, tax and sanctions assessment as applicable;
- dispute, default, insolvency and exit procedures;
- independent professional partners where required.

Until those conditions are met, MAVRION may build and test vehicle records and provenance workflows, but must not market them as tokenized ownership or solicit investment.

## 7. Chain-agnostic implementation

The core database must not depend on a specific blockchain. A network adapter may later provide:
- wallet connection and message signing;
- testnet mint and transfer;
- contract and token lookup;
- transaction status and explorer links;
- metadata and proof verification.

Network selection must compare marketplace distribution, wallet support, fees, security, standards, developer tooling, metadata durability and user experience. No proprietary chain is required.

## 8. Acceptance criteria

The integrated product is ready for technical test when:
- a vehicle can link to multiple evidence records and collectibles;
- each claim displays its source and verification state;
- users can distinguish owner-submitted from independently reviewed information;
- a collectible displays its licence and vehicle association clearly;
- no private vehicle or owner data is exposed in public metadata;
- a proof verifier can check digest integrity and record version;
- corrections and disputes remain visible;
- no ordinary NFT is presented as physical ownership;
- the experience works on a mobile screen without requiring a wallet to browse.

## 9. Release boundary

This specification is a product and technical design, not a live ownership service. It does not authorize minting, payments, custody, investment offers or mainnet deployment. Those require separate implementation, testing, legal review and explicit founder approval.

**Design principle:** one connected experience; separate, clearly defined rights; verifiable evidence; privacy by default.
