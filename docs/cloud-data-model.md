# MAVRION CLASSIC — Cloud Data Model

Status: provider-neutral data contract. This document does not mean a cloud database or account system is deployed.

## Design goals

- Keep private drafts private by default.
- Support multiple devices without making the browser the source of truth.
- Preserve portable JSON backup and restore.
- Keep NFT chain state separate from creator-entered draft data.
- Make every public-facing verification claim traceable to a review event.
- Never store wallet secrets, seed phrases, private keys, full VINs, or private source documents in public records.

## Core entities

### users
- id: UUID, primary key, issued by the authentication provider.
- display_name: optional public alias.
- created_at, updated_at: server timestamps.
- account_status: active | suspended | deletion_pending.

Email and authentication credentials belong to the identity provider, not this application table.

### collections
- id: UUID, primary key.
- owner_user_id: UUID, foreign key to users.
- name: required, length-limited.
- creator_alias: required display alias.
- category: controlled category enum.
- description: optional, length-limited.
- planned_edition_size: positive integer with a product-defined upper bound.
- visibility: private | unlisted | public; default private.
- lifecycle_status: draft | submitted_for_review | approved | archived.
- created_at, updated_at: server timestamps.

A collection's owner is immutable through ordinary client updates. Ownership changes require a dedicated audited operation.

### collectible_items
- id: UUID, primary key.
- collection_id: UUID, foreign key to collections.
- owner_user_id: UUID, denormalized for row-level authorization and checked against collection ownership by the server.
- title: required, length-limited.
- description: optional, length-limited.
- edition_number: positive integer.
- artwork_object_id: nullable foreign key to media_objects.
- metadata_object_id: nullable foreign key to media_objects.
- rights_declaration_id: nullable foreign key to rights_declarations.
- lifecycle_status: draft | submitted_for_review | approved_for_mint | metadata_pinned | mint_pending | minted_unconfirmed | minted | listed | transferred | failed.
- created_at, updated_at: server timestamps.

Unique constraints:
- (collection_id, edition_number)
- (collection_id, normalized_title) where product policy requires unique titles.

The server allocates edition numbers transactionally. Never rely on a browser-generated number when multiple devices or creators can write concurrently.

### media_objects
- id: UUID, primary key.
- owner_user_id: UUID.
- storage_provider: provider identifier.
- object_key: private storage key.
- content_type: verified MIME type.
- byte_size: positive integer within policy.
- sha256: content hash calculated server-side.
- public_content_uri: nullable; populated only after publication/pinning succeeds.
- upload_status: pending | quarantined | scanned | approved | rejected.
- created_at, updated_at: server timestamps.

Do not expose private object keys. Signed upload/download URLs must be short-lived and authorized.

### rights_declarations
- id: UUID, primary key.
- owner_user_id: UUID.
- collectible_item_id: UUID.
- declaration_type: creator_owned | licensed | other_authorized_basis.
- declaration_text_version: version identifier.
- accepted_at: server timestamp.
- evidence_reference: optional private reference; never automatically public.
- review_status: not_reviewed | approved | rejected.
- reviewed_by, reviewed_at: nullable reviewer fields.
- review_note_private: private and access-restricted.

A checkbox is a declaration, not proof of copyright or a substitute for review.

### vehicle_passport_drafts
- id: UUID, primary key.
- owner_user_id: UUID.
- make, model, model_year, broad_region, description.
- visibility: private by default.
- verification_status: owner_supplied | under_review | verified | rejected.
- created_at, updated_at: server timestamps.

Keep full VIN/chassis identifiers and ownership documents out of this general table. If ever required, design a separate encrypted, access-controlled vault after a privacy and legal review.

### evidence_references
- id: UUID, primary key.
- owner_user_id: UUID.
- vehicle_passport_id: UUID.
- evidence_kind: controlled enum.
- source_label: non-sensitive reference only.
- description: length-limited.
- review_status: submitted_not_verified | accepted | rejected.
- created_at, updated_at: server timestamps.

An evidence reference is not the source document and is not proof of authenticity.

### chain_assets
- id: UUID, primary key.
- collectible_item_id: UUID.
- network_id: controlled network identifier.
- contract_address: nullable until independently confirmed.
- token_id: nullable until independently confirmed.
- metadata_uri: nullable until content retrieval is verified.
- mint_transaction_hash: nullable until submitted.
- owner_wallet_address: nullable; public chain data only.
- chain_status: not_minted | pending | confirmed | failed.
- confirmed_block_reference: nullable.
- last_reconciled_at: nullable.
- created_at, updated_at: server timestamps.

Unique constraint: (network_id, contract_address, token_id) when all values are present.

The application must read back the chain state before marking an item minted or transferred.

### audit_events
- id: UUID, primary key.
- actor_user_id: nullable for system events.
- subject_type, subject_id.
- event_type.
- event_payload: minimized JSON; no secrets or private documents.
- occurred_at: server timestamp.
- request_id: correlation identifier.

Audit events are append-only. Corrections are new events, not edits to historical events.

## Authorization rules

1. Unauthenticated visitors can read only explicitly public, approved records.
2. A signed-in user can read and change only records they own.
3. Public visibility is opt-in and requires the applicable review gates.
4. Reviewers receive only the minimum records needed for their task.
5. Client-supplied owner IDs are never trusted; derive the actor from the authenticated server session.
6. Every write validates referenced records and ownership on the server.
7. Collection deletion is blocked or handled through a deliberate archival workflow when chain assets or dependent records exist.
8. Rate-limit uploads, imports, metadata generation, and mint requests.
9. Database row-level security must be enabled for every user-owned table before client access is enabled.
10. Administrative access is audited and protected by multi-factor authentication.

## Migration from the current local prototype

1. Keep current localStorage draft format and JSON exports working.
2. Add a versioned import endpoint that validates the complete payload server-side.
3. On account creation, offer an explicit import action; never upload local drafts silently.
4. Preview the import and show counts, conflicts, skipped records, and any validation errors.
5. Preserve local data until the server confirms a successful import and the user verifies the result.
6. Provide a fresh export of cloud records in a versioned portable format.
7. Test duplicate imports, interrupted uploads, account deletion, recovery, and cross-device access.

## Minimum acceptance tests before cloud launch

- User A cannot read, update, or delete User B's private records by changing request IDs.
- Public endpoints never return private media keys, evidence, reviewer notes, or personal data.
- Duplicate imports are idempotent and conflicting records are reported.
- Two concurrent edition allocations cannot create the same edition number.
- A failed upload or import leaves the original local backup intact.
- A public collection cannot expose an artwork whose rights review is still pending.
- Account deletion and data export are exercised end-to-end.
- No cloud feature is labelled active until deployed and tested in the target environment.
