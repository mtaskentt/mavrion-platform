# MAVRION NETWORK — Platform Integration Strategy

**Status:** Product and deployment boundary decision  
**Applies to:** MAVRION NETWORK main website and MAVRION CLASSIC development  
**Decision:** MAVRION CLASSIC is a product area within MAVRION NETWORK, not a separate public brand or independent primary website.

## 1. Brand and product hierarchy

- **MAVRION NETWORK** is the umbrella brand, public identity, and primary website.
- **MAVRION CLASSIC** is a product/service area within the MAVRION NETWORK ecosystem, focused on classic automotive heritage, collectors, vehicle passports and digital collectibles.
- MAVRION CLASSIC must use the MAVRION NETWORK brand system, navigation conventions, trust principles and communication standards.
- Do not create a second independent primary brand identity, homepage or public marketing domain for MAVRION CLASSIC.

## 2. Development repository versus public website

The separate GitHub repository `mtaskentt/mavrion-platform` is an engineering workspace. It is not intended to become a separately marketed website.

Development, testing and preview deployments may run independently while the product is unfinished. This separation protects the existing MAVRION NETWORK website from unfinished code and accidental regressions.

A development URL or preview environment must be labeled as internal, staging or preview. It must not be presented as the official MAVRION CLASSIC public destination.

## 3. Intended public experience

When the product is approved for release, the preferred experience is:
- A visitor enters through the official MAVRION NETWORK website.
- The main navigation or an ecosystem section introduces MAVRION CLASSIC.
- The visitor opens the Classic product area within the same MAVRION NETWORK brand experience.
- Shared header, footer, typography, colors, accessibility, language controls and trust/legal pages remain consistent.
- Product-specific pages can have their own layouts while clearly remaining part of MAVRION NETWORK.

Preferred URL direction, subject to hosting feasibility:
- Main site remains the canonical MAVRION NETWORK homepage.
- Classic area is served under the same site origin and a product path (for example, `/classic/`) where technically practical.
- A separate subdomain should be considered only if a technical requirement makes same-origin integration impractical, and only with founder approval. Even then it must remain visibly within MAVRION NETWORK, not a separate brand.

## 4. Integration architecture

The product should be built as a separable application module with a clean integration boundary:
- Reusable MAVRION NETWORK design tokens and brand assets.
- Shared navigation and footer contract.
- Product-specific routes and components for vehicles, passports, collectibles and profiles.
- Shared language strategy (English primary, Turkish localization).
- Shared privacy, terms, support and contact destinations where appropriate.
- Independent staging and testing until integration is approved.

Do not copy or rewrite the current homepage merely to build the product. Prefer a controlled integration point that leaves existing content and layout intact.

## 5. Release and protection rules

1. Do not change the official MAVRION NETWORK repository or live site during product prototyping.
2. Do not configure automatic deployment from `mavrion-platform` to the official website.
3. Do not change DNS, custom domains, repository Pages settings or production build configuration without explicit founder approval.
4. Do not merge or publish unfinished functionality.
5. Before integration, test on mobile devices, check links and language behavior, review security and privacy, and verify that existing homepage content still works.
6. Prepare a rollback plan and preserve a backup of the current live website before integration.
7. Integrate only after the founder reviews the working product and explicitly approves the release.

## 6. Acceptance criteria for integration

MAVRION CLASSIC is ready to appear under the main website only when:
- The product's MVP journeys work reliably.
- The experience is mobile-first and accessible.
- All demo content is either removed or clearly labeled.
- Privacy, terms, creator rights and verification limitations are visible.
- No feature implies that a digital collectible proves physical vehicle ownership.
- No unsupported authenticity, legal, investment or partnership claims are made.
- Security checks and backup/rollback tests are complete.
- The founder has approved the exact integration and release.

## 7. Non-goals

This strategy does not authorize:
- A separate public MAVRION CLASSIC primary website.
- A new domain or DNS change.
- Replacing the MAVRION NETWORK homepage.
- An immediate production release.
- Mainnet deployment, NFT minting, paid marketplace, fractional ownership or investment offerings.

**Core rule:** One umbrella brand, one official public home, multiple clearly organized product areas. MAVRION CLASSIC is part of MAVRION NETWORK.
