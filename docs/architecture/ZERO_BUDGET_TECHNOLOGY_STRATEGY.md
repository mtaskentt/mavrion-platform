# MAVRION CLASSIC — Zero-Budget Technology Strategy

**Status:** Proposed implementation baseline  
**Date:** 2026-12-13  
**Constraint:** No startup capital; Android-first founder workflow  
**Parent brand:** MAVRION NETWORK  
**Development repository:** `mtaskentt/mavrion-platform`

## 1. Non-negotiable principles

1. Prefer open standards and open-source software over proprietary dependencies.
2. Treat free tiers as temporary capacity, not a promise of permanent free hosting.
3. Keep the core product portable: exportable data, documented schemas, replaceable storage and identity adapters.
4. Do not require a wallet to browse the product or use the first passport prototype.
5. Do not put personal data, full VINs, identity documents, ownership documents or private contact details on a public blockchain.
6. No paid minting, token launch, fractional ownership, custody or payment processing in the MVP.
7. No service is described as live until it is deployed, tested and usable.

## 2. Proposed first implementation

| Layer | Initial choice | Why |
|---|---|---|
| Web application | React + TypeScript + Vite | Mature ecosystem, component reuse, broad hosting portability |
| Styling | Plain CSS / CSS Modules initially | Lightweight, accessible, no paid design system |
| PWA | Web App Manifest + service worker after core UI | Installable mobile experience and graceful offline shell |
| Data contracts | TypeScript types + JSON Schema | Validation and portability |
| Prototype data | Versioned JSON fixtures | No database bill and deterministic demos |
| Local persistence | IndexedDB only for non-sensitive prototype drafts | Works on-device; not a production multi-user database |
| Tests | Vitest + Testing Library + Playwright | Open-source test coverage |
| Quality checks | ESLint + TypeScript checks + GitHub Actions | Catch errors before publishing; free quota subject to GitHub terms |
| Preview hosting | GitHub Pages for static prototype, if repository settings permit | No server bill for a static demo |
| Images | Rights-cleared optimized local assets for prototype | Avoid dependence on paid image APIs |
| Blockchain | Adapter interface only; no chain selected for MVP | Avoid premature lock-in and transaction costs |

Versions will be selected and pinned when the application scaffold is created. Re-check current free-tier terms before relying on any hosted service.

## 3. Backend and storage decision — deliberately deferred

A public multi-user product needs server-side authorization, backups, abuse controls and secure file handling. A browser-only prototype cannot safely provide those guarantees.

Before connecting real users or private documents, compare:
- a managed PostgreSQL service with a genuinely usable free tier;
- a self-hosted PostgreSQL deployment only if reliable hosting and maintenance can be provided at no cost;
- a minimal API layer with documented REST/OpenAPI contracts.

Do not select a provider solely because its entry tier is advertised as free. Check quotas, inactivity pauses, bandwidth, storage, backup/export, data region, terms and migration path. Keep the database behind repository/service interfaces so it can be replaced.

## 4. Data and privacy boundaries

### Public records
- Public vehicle display name and general model information.
- Public description and rights-cleared media.
- Explicitly approved, non-sensitive provenance claims and their verification status.
- Public creator/collection information chosen by the creator.

### Restricted records
- Full VIN and registration identifiers.
- Identity and contact documents.
- Purchase, ownership and insurance documents.
- Private owner contact information.
- Internal moderation notes and security logs.

Restricted records must never be placed in public JSON fixtures, client bundles, public repository history or public blockchain transactions.

## 5. Blockchain integration boundary

The first release does not need a blockchain. Define an interface only for future use:
- anchor a cryptographic digest of a carefully reviewed public record;
- verify a digest and display transaction evidence;
- support multiple network adapters without making the application depend on one chain.

A blockchain transaction proves that a digest was recorded; it does not prove that the underlying vehicle claim is true. Human/document verification remains a separate process.

## 6. Zero-budget operating rules

- Build locally and use GitHub for source control.
- Keep the public repository free of secrets and private user data.
- Never commit API keys, passwords, seed phrases or private keys.
- Use sample data clearly labelled as demonstration data.
- Avoid paid AI APIs, paid analytics, paid NFT minting and paid infrastructure during MVP.
- Add a cost review before enabling any feature that can incur usage charges.
- Maintain a full export path for product data before depending on a hosted provider.

## 7. Delivery gates

### Gate A — Static prototype
- Responsive mobile-first interface.
- Sample vehicle passport and evidence timeline.
- Digital collectibles gallery using original or properly licensed artwork.
- No login, payments or real private records.
- Automated build and basic accessibility checks.

### Gate B — Private pilot
Only after founder approval and provider/legal review:
- server-side accounts and role permissions;
- private document upload with strict access controls;
- audit trail and backup/restore test;
- invited owners and verifiers;
- privacy notice and deletion workflow.

### Gate C — Public product
Only after security review, operational monitoring, moderation, support and legal review.

### Gate D — Optional Web3 features
Only after product demand and legal/technical review. Blockchain remains optional and modular.

## 8. Current decision

Proceed with **React + TypeScript + Vite**, sample JSON data, and a static mobile-first prototype. Do not provision paid infrastructure or deploy financial/RWA functionality. Keep final integration under the MAVRION NETWORK main website subject to founder approval.
