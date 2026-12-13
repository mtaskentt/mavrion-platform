# MAVRION DIGITAL COLLECTIBLE METADATA STANDARD

**Status:** Draft schema and publishing checklist  
**Applies to:** MAVRION ORIGINALS and approved CREATOR MARKET works  
**Current state:** No artwork is approved, minted or for sale.

## 1. Purpose

Use one consistent metadata record for every digital artwork, regardless of the eventual blockchain or marketplace. The product database remains the source of truth before minting. A blockchain token, if later created, references a reviewed and versioned metadata package.

## 2. Required fields

| Field | Requirement | Notes |
|---|---|---|
| `schema_version` | Required | Start at `1.0`; change only through documented migration. |
| `asset_id` | Required | Stable MAVRION internal identifier; not a wallet address. |
| `collection_id` | Required | Stable collection identifier. |
| `title` | Required | Final approved title. |
| `description` | Required | Factual, plain-language description; no investment claims. |
| `creator` | Required | Named creator or studio and attribution basis. |
| `created_at` | Required | ISO 8601 date/time, with timezone. |
| `publication_status` | Required | `concept`, `artwork_ready`, `rights_review`, `approved`, `published`, `withdrawn`. |
| `rights_status` | Required | `not_reviewed`, `creator_declared`, `documented`, `disputed`, `cleared`. |
| `license` | Required | Human-readable licence identifier and accessible terms URL before publication. |
| `media` | Required | Media type, immutable/versioned URI when published, checksum and alt text. |
| `edition` | Required | `not_defined` until approved; then edition model and supply. |
| `mint` | Required | `not_minted` until verified on-chain; then network, standard, contract and token ID. |
| `sale_status` | Required | `not_for_sale` until separately approved. |
| `disclosures` | Required | AI assistance, third-party assets and explicit rights limitations. |

## 3. Example draft record

This example is deliberately a non-published concept. Placeholder values must not be used as a real token's metadata.

```json
{
  "schema_version": "1.0",
  "asset_id": "mavrion-originals-art-of-the-drive-001",
  "collection_id": "mavrion-originals-art-of-the-drive",
  "title": "The Last Grand Tour",
  "description": "A proposed original artwork concept about travel, motion and classic motoring heritage. Final artwork has not yet been created.",
  "creator": {
    "display_name": "MAVRION ORIGINALS",
    "attribution_status": "planned"
  },
  "created_at": null,
  "publication_status": "concept",
  "rights_status": "not_reviewed",
  "license": {
    "license_id": null,
    "terms_uri": null,
    "summary": "No token-holder licence has been approved."
  },
  "media": {
    "media_type": "image",
    "uri": null,
    "checksum_algorithm": null,
    "checksum": null,
    "alt_text": "Concept only; final artwork does not exist yet."
  },
  "edition": {
    "model": "not_defined",
    "supply": null
  },
  "mint": {
    "status": "not_minted",
    "network": null,
    "token_standard": null,
    "contract_address": null,
    "token_id": null,
    "transaction_uri": null
  },
  "sale_status": "not_for_sale",
  "disclosures": {
    "ai_assistance": "not_assessed",
    "third_party_assets": "not_assessed",
    "physical_vehicle_ownership": false,
    "copyright_transfer": false,
    "investment_or_revenue_rights": false
  }
}
```

## 4. Publication validation

A record cannot move to `approved` unless:
- the final media file exists and has been reviewed;
- creator attribution and written rights basis are recorded;
- all third-party assets are documented and licensed for the intended use;
- similarity, trademark and design-right checks are completed;
- the token-holder licence is final and accessible;
- the edition policy is approved;
- the description and alt text are accurate;
- private or personal data are absent;
- legal, consumer and platform requirements are reviewed.

A record cannot move to `published` or `minted` merely because a metadata file exists. A mint status must be based on an independently checkable transaction and contract/token identifier.

## 5. Integrity and versioning

- Generate a checksum from the final media bytes and record the algorithm.
- Version metadata explicitly; preserve prior versions for audit.
- Do not silently replace published artwork or metadata.
- If a correction is required, publish a new version and explain the change.
- For immutable token metadata, evaluate content-addressed storage or a durable pinning strategy before minting.
- A checksum establishes file integrity relative to a known digest; it does not establish authorship or legal rights.

## 6. Vehicle association

If an artwork is associated with a real vehicle, use a non-sensitive internal vehicle reference and an explicit relationship label such as `inspired_by`, `depicts_with_permission` or `commissioned_for`. Do not publish full VIN, registration plate, owner identity or private documents. The relationship label must not imply physical ownership or manufacturer endorsement.

## 7. Marketplace adapter

Keep marketplace-specific fields outside the canonical record. Each adapter maps the canonical metadata to the target marketplace's required format and records any fields that cannot be represented. Do not distort MAVRION's rights disclosures to fit a marketplace template.

## 8. Release rule

This standard is a draft implementation specification. It does not authorize artwork publication, minting, payment collection or sale. Each action requires its own review and explicit approval.
