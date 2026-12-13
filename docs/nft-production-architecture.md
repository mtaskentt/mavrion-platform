# MAVRION CLASSIC — NFT Production Architecture

Status: implementation plan; not a live minting service.

## 1. Current product boundary

The current Studio creates local collection and artwork drafts. It can export metadata JSON, artwork files, and portable collection packages. Drafts are stored in the current browser profile on the current device.

The current product does **not**:
- connect a wallet;
- upload artwork or metadata to public storage;
- mint or transfer tokens;
- list assets for sale;
- establish copyright, physical-vehicle ownership, or investment rights.

These labels must remain explicit in the interface until the corresponding operation is genuinely completed and independently verifiable.

## 2. Proposed first NFT network

Initial implementation target: **TRON**, subject to a separate testnet compatibility review before any public release.

Candidate token standard: **TRC-721** for unique, individually identified collectibles. Do not deploy a contract or promise marketplace compatibility until the implementation has been tested against the selected wallet, explorer, and marketplace interfaces.

Keep network-specific code behind adapters so the Studio and collection data model are not coupled to one chain.

## 3. Target architecture

1. **Creator interface** — collection setup, artwork preview, edition policy, rights declaration, and clear draft/minted/listed states.
2. **Account and session layer** — authenticated creator identity; no private keys or seed phrases are ever collected or stored by MAVRION.
3. **Application API** — validates requests, authorizes collection changes, rate-limits writes, and records an append-only audit trail.
4. **Database** — stores users, collections, collectible records, review decisions, content references, and chain transaction references. Enforce ownership and access rules server-side.
5. **Media and metadata storage** — upload original media and immutable metadata to content-addressed storage. Store the resulting content identifier and verify the retrieved bytes before minting. Never fabricate an IPFS/content URI.
6. **Wallet adapter** — request transaction approval from the user's wallet; the wallet signs. The application must never request a seed phrase or private key.
7. **Chain adapter** — network-specific contract calls, transaction submission, confirmation polling, and explorer links.
8. **Indexer / reconciliation** — independently read the chain after confirmation and reconcile token ID, owner, contract, metadata URI, and transaction hash with the application record.

## 4. Collection and token lifecycle

Use explicit states; do not infer one state from another:

- `local_draft`: exists only in the creator's browser.
- `submitted_for_review`: sent to the service; not approved.
- `approved_for_mint`: rights and content checks passed; still not minted.
- `metadata_pinned`: artwork and metadata are uploaded and retrieval-verified.
- `mint_pending`: wallet transaction requested or submitted.
- `minted_unconfirmed`: transaction submitted but not yet independently confirmed.
- `minted`: chain data independently verified.
- `listed`: a real marketplace listing is confirmed.
- `transferred`: a new owner is independently confirmed from chain data.

A failed, rejected, or dropped transaction must have a recoverable failure state. Never display “Minted” based only on a button click or transaction submission.

## 5. Metadata requirements

For each token, preserve a stable metadata document with:
- `name`
- `description`
- `image` (a real, retrievable content URI)
- `attributes` (collection, creator display name, category, edition number, planned edition size)
- a MAVRION extension identifying schema version and the linked vehicle passport draft identifier, if any.

Do not put private identity data, full VINs, private documents, or unreviewed ownership claims in public metadata. Keep application-only review notes outside public token metadata.

## 6. Security and trust requirements

- Never collect or store wallet seed phrases or private keys.
- Require explicit wallet approval for every on-chain transaction.
- Verify file type from file bytes, enforce size limits, and scan uploads before public hosting.
- Validate authorization on the server; never trust browser-supplied creator IDs or ownership claims.
- Use immutable audit events for rights declarations, review decisions, metadata versions, and chain references.
- Show the exact network, contract address, token ID, transaction hash, and explorer link after independent confirmation.
- Provide a clear report/takedown process for disputed or infringing content.
- Keep private vehicle documents off-chain and out of public metadata.

## 7. Delivery gates

### Gate A — product data foundation
- Define server-side collection, artwork, creator, review, and vehicle-reference records.
- Add authenticated accounts and per-user access controls.
- Add cloud backup/export and recovery.
- Preserve current local export/import compatibility.

### Gate B — content publication
- Add secure media upload and content-addressed storage.
- Generate and validate final metadata.
- Verify media and metadata retrieval before allowing mint.

### Gate C — testnet minting
- Select and verify the TRON wallet flow and TRC-721 implementation.
- Deploy only to a test network after explicit approval.
- Test mint, metadata retrieval, ownership read-back, transfer, failure, and retry paths.
- Do not use mainnet funds or publish a sale without separate approval.

### Gate D — public release
- Complete independent security review, legal/rights workflow, privacy review, and marketplace compatibility checks.
- Publish only the features that have passed these checks.

## 8. Compatibility promise

The current local JSON backup remains a portable export format. Future cloud and chain features must be additive and versioned; importing an older backup must not silently mint, publish, or expose private records.
