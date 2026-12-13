# MAVRION CLASSIC — Initial Data Model

**Status:** Proposed logical model; not a production database migration.  
**Goal:** Define the core records before implementing the application.

## 1. Modeling principles

- Use generated opaque IDs (UUIDs) for internal records.
- Do not use VINs, email addresses or wallet addresses as primary keys.
- Keep sensitive vehicle identifiers and documents in restricted records, separate from public profiles.
- Keep submitted claims separate from verification decisions.
- Preserve a history of changes to important records.
- Support deletion or restriction of personal data where legally required; do not promise immutable storage for personal information.
- A blockchain reference, if later added, is an optional external reference and never the source of truth for private application data.

## 2. Core entities

### User
Represents an account.
- id
- email (private, unique after normalization)
- display_name
- account_status
- preferred_language
- created_at
- updated_at

### RoleAssignment
Allows one user to hold more than one role.
- id
- user_id
- role (collector, owner, creator, verifier, moderator, administrator)
- scope_type / scope_id (optional limited scope)
- granted_by
- granted_at
- revoked_at

### Vehicle
Represents the public-facing vehicle profile.
- id
- public_slug
- make
- model
- model_year (nullable where uncertain)
- year_display_text (for ranges or disputed years)
- body_style
- short_description
- visibility
- created_by
- created_at
- updated_at

### VehiclePrivateIdentifier
Restricted vehicle identifiers. Store separately from public vehicle data.
- id
- vehicle_id
- identifier_type (VIN, chassis_number, engine_number, other)
- encrypted_value
- access_policy
- created_at
- updated_at

Do not expose this table through public API responses. Access should be logged and limited to explicitly authorized workflows.

### VehicleClaim
One factual assertion about a vehicle.
- id
- vehicle_id
- claim_type (identity, model_year, originality, ownership_event, restoration, bodywork, paintwork, design_detail, mechanical, competition_history, provenance, specification, other)
- claim_text
- submitted_by
- submitted_at
- current_status
- visibility
- supersedes_claim_id (optional)

The claim text must be precise enough that a reviewer can understand exactly what is being asserted.

### EvidenceItem
Metadata for a file or external reference supporting a claim.
- id
- claim_id
- evidence_type (document, image, invoice, registry_extract, expert_report, archive_reference, other)
- storage_object_key or external_reference
- submitted_by
- source_description
- submitted_at
- access_level
- rights_or_permission_status
- retention_category

Evidence bytes should live in object storage, not in the relational database. Sensitive evidence must be private by default.

### VerificationReview
A review decision about a specific claim and its evidence.
- id
- claim_id
- reviewer_user_id
- review_method
- decision (document_checked, expert_attested, disputed, rejected, needs_more_evidence)
- scope_statement
- rationale
- reviewed_at
- supersedes_review_id (optional)

A review applies only to the specified claim and evidence set. It must not imply that the whole vehicle or every passport field is authenticated.

### PassportEvent
A timeline entry for a vehicle.
- id
- vehicle_id
- event_type (identity, restoration, bodywork, paintwork, design, mechanical_maintenance, ownership, exhibition, competition)
- event_date (nullable / approximate allowed)
- event_description
- related_claim_id (optional)
- visibility
- created_by
- created_at

### CreatorProfile
A creator's public profile.
- id
- user_id
- biography
- portfolio_url (optional)
- public_contact_preference
- profile_status

### RightsDeclaration
Rights and license information for a submitted artwork or media item.
- id
- submitter_user_id
- asset_id
- rights_basis (original, licensed, commissioned, public_domain, other)
- license_summary
- permission_evidence_reference (restricted where needed)
- declared_at
- review_status

A declaration is not a legal guarantee. Admin review and takedown processes are still required.

### Collection
A curated set of digital works.
- id
- title
- description
- creator_user_id or MAVRION editorial owner
- collection_type (MAVRION_ORIGINALS, CREATOR_MARKET, editorial_showcase)
- publication_status
- created_at

### CollectibleItem
A digital gallery item; in the MVP it can exist without an NFT.
- id
- collection_id
- creator_user_id
- title
- description
- media_object_key
- rights_declaration_id
- edition_description
- tokenization_status (not_minted, planned, minted, withdrawn)
- publication_status
- created_at

Do not label an item “NFT” unless an actual token has been minted and its network and contract details can be independently checked.

### CollectorGarageEntry
A user's saved or displayed vehicle reference.
- id
- collector_user_id
- vehicle_id
- relationship_type (watching, owner_claimed, former_owner, favorite)
- visibility
- created_at

An “owner_claimed” relationship is a user assertion, not independent proof of legal ownership.

### Report
A user-submitted moderation or rights report.
- id
- reporter_user_id (nullable for guest reports if supported)
- target_type
- target_id
- reason
- description
- status
- created_at
- resolved_at

### AuditEvent
Security and accountability record for important actions.
- id
- actor_user_id (nullable for system events)
- action_type
- target_type
- target_id
- event_time
- request_context_reference
- change_summary (avoid copying sensitive document contents)

Audit events should be append-only at the application level. Access must be restricted and monitored.

### ExternalProof
Optional record of an external cryptographic proof.
- id
- target_type
- target_id
- snapshot_version
- hash_algorithm
- content_hash
- network_id
- transaction_reference
- proof_status
- anchored_at

Only public-safe canonical snapshots may be hashed and anchored. Never store private data or its easily guessable raw values on-chain.

## 3. Relationships

- User 1—many RoleAssignment
- User 1—many Vehicle records created
- Vehicle 1—many VehicleClaim
- VehicleClaim 1—many EvidenceItem
- VehicleClaim 1—many VerificationReview
- Vehicle 1—many PassportEvent
- User 1—0/1 CreatorProfile
- Collection 1—many CollectibleItem
- CollectibleItem 1—1 RightsDeclaration (before publication)
- User 1—many CollectorGarageEntry
- User 1—many Report and AuditEvent
- Vehicle or CollectibleItem 1—many optional ExternalProof records

## 4. Important integrity rules

1. A public vehicle profile must not reveal restricted identifiers.
2. A claim status must be derived from an explicit review or submitter action, not inferred from the existence of an uploaded file.
3. Reviewers cannot approve their own submitted claims.
4. Every review decision records reviewer, method, scope, date and rationale.
5. New evidence after a review may require a new review; old decisions remain in history.
6. Public display must distinguish owner-supplied, document-checked and expert-attested claims.
7. A collector garage entry does not prove ownership.
8. A collectible item cannot be published without a rights declaration and moderation state.
9. Tokenization metadata must be verified against the relevant network before displaying a minted status.
10. External proof failure or chain unavailability must not make the core passport inaccessible.

## 5. API boundary suggestions

Initial API resource groups:
- `/api/v1/accounts`
- `/api/v1/vehicles`
- `/api/v1/vehicles/{id}/claims`
- `/api/v1/claims/{id}/evidence`
- `/api/v1/claims/{id}/reviews`
- `/api/v1/vehicles/{id}/timeline`
- `/api/v1/creators`
- `/api/v1/collections`
- `/api/v1/collectibles`
- `/api/v1/garage`
- `/api/v1/reports`

These are proposed routes, not implemented endpoints. All authorization must be enforced server-side.

## 6. Decisions before migration scripts

- Confirm first pilot geography and applicable privacy requirements.
- Decide whether a passport may be created by an owner, a specialist, or both.
- Define the evidence access policy and retention schedule.
- Decide whether verification is performed only by invited specialists in the pilot.
- Define dispute, correction, appeal and takedown workflows.
- Review the model with a qualified privacy/security professional before collecting real identity or vehicle documents.
