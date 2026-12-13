# MAVRION CLASSIC — UX Flows and Mobile Screen Specification

**Status:** First-pass UX specification for prototype design  
**Primary device:** Android mobile browser  
**Languages:** English first; Turkish localization planned  
**Design goal:** Premium classic-automotive character with simple, trustworthy interactions.

## 1. Experience principles

- A visitor understands the purpose within a few seconds.
- Browsing works without creating an account or connecting a wallet.
- The interface feels like a premium automotive archive, not a speculative crypto trading site.
- Evidence and verification status are visible without technical knowledge.
- Every screen explains what is known, what is claimed, and what remains unverified.
- Fast loading, readable text, large touch targets and compressed images are mandatory.
- Do not use fake counters, fabricated users, invented partnerships, placeholder reviews presented as real, or misleading “verified” badges.

## 2. Primary navigation

Mobile navigation should remain compact:
1. Home
2. Vehicles
3. Collectibles
4. My Garage (sign-in required for personal saved items)
5. Menu (About, How verification works, Creator information, Help, Language)

A persistent primary action may be “Explore vehicles”. Do not put wallet connection in the primary navigation for the first MVP.

## 3. Visitor journey

### Screen A — Home
Purpose: Explain MAVRION CLASSIC and direct visitors to the two MVP areas.

Content:
- Brand mark and concise statement: “A digital home for classic automotive heritage and collecting.”
- Primary action: Explore vehicles.
- Secondary action: Discover collectibles.
- Three concise trust principles: evidence-led history, transparent review status, creator rights matter.
- Featured sample vehicle and featured sample artwork, clearly labeled as demonstrations if fictional.
- Short explanation: a digital passport organizes evidence; it does not automatically certify ownership or authenticity.

Acceptance:
- Visitor can reach vehicles and collectibles in one tap.
- No account or wallet is required to browse.
- Any sample data is visibly labeled as sample/demo.

### Screen B — Vehicle discovery
Purpose: Find vehicles by useful public details.

Content:
- Search by make, model, year and broad category.
- Filter by era, body style and passport completeness (not authenticity).
- Vehicle cards show approved public image, model/year, short description and a neutral passport status.
- Empty state explains how to add a vehicle or suggest a correction.

Acceptance:
- Filters work on a small screen.
- Search results never reveal restricted identifiers.
- “Passport complete” is not presented as “vehicle authentic”.

### Screen C — Vehicle profile / passport overview
Purpose: Understand the vehicle and the quality of its recorded history.

Content:
- Main image and public description.
- Vehicle facts with source/status labels.
- Summary of timeline events.
- Verification summary by claim status.
- Clear action to inspect history and evidence.
- Visible limitations statement.

Suggested page sections:
1. Overview
2. History & timeline
3. Evidence and review
4. Technical details
5. Corrections / report

Acceptance:
- Every factual claim with a verification status can be inspected.
- Status applies to a claim, not automatically to the whole vehicle.
- Private documents are never directly exposed by public page APIs.

### Screen D — Claim detail
Purpose: Show exactly why a claim has its current status.

Content:
- Claim wording.
- Status label: Owner supplied, Document checked, Expert attested, Disputed or Rejected.
- Evidence type and a safe public summary.
- Reviewer role or identity only where consent and policy allow.
- Review date and method.
- Scope statement: what the review did and did not establish.
- Correction or dispute action.

Acceptance:
- No ambiguous universal “verified” label.
- A reviewer cannot approve their own claim.
- Sensitive evidence requires authorized access.

### Screen E — Collectibles gallery
Purpose: Browse rights-aware digital automotive art.

Content:
- Curated collection cards.
- Artwork preview, title, creator, edition description and license summary.
- Collection labels such as MAVRION ORIGINALS or CREATOR MARKET.
- If not minted, say “Digital gallery item” or “Not minted”; never call it an NFT.

Acceptance:
- Creator attribution and license summary are easy to find.
- Users can browse without wallet connection.
- Rights or moderation issues can be reported.

### Screen F — Collectible detail
Purpose: Understand the artwork and what the buyer/viewer receives.

Content:
- Artwork preview.
- Creator profile.
- Edition information.
- License / permitted use in plain language.
- Rights declaration status and content reporting link.
- Explicit statement that a digital item does not itself transfer physical car ownership or copyright unless a separate valid agreement says so.

Acceptance:
- License is visible before any future purchase flow.
- No payment or minting is enabled in the MVP.
- Unlicensed third-party trademarks and imagery are not published.

### Screen G — Sign in / account
Purpose: Allow users to save vehicles and participate.

Content:
- Email-based sign-up and sign-in.
- Clear privacy notice and account recovery.
- Language selection.
- No seed phrase, private key or wallet password requests.

Acceptance:
- Account creation is optional for browsing.
- Security and privacy information is accessible.
- Wallet linking is deferred.

### Screen H — My Garage
Purpose: Let a collector save and organize vehicles.

Content:
- Saved vehicles and collections.
- User-defined visibility.
- Relationship labels such as “Following”, “Favorite” or “Owner claim”.
- Clear warning that an owner-claim label is not proof of legal ownership.

Acceptance:
- User can remove a saved item.
- Private garage entries are not publicly exposed.
- No ownership badge is awarded merely because a user adds a vehicle.

### Screen I — Submit a vehicle / evidence
Purpose: Allow a user to submit a vehicle profile or supporting evidence.

Content:
- Explain who can submit and what evidence is useful.
- Collect only necessary public details.
- Keep sensitive identifiers and documents in a separate restricted workflow.
- Consent, rights and privacy notices before upload.
- Submission confirmation says “Submitted for review”, not “Verified”.

Acceptance:
- Server validates file type and size.
- Uploads are private by default until approved.
- User sees submission status and can request correction or withdrawal where applicable.

### Screen J — Reviewer workspace
Purpose: Let invited reviewers assess individual claims.

Content:
- Assigned review queue.
- Claim and evidence list.
- Conflict-of-interest declaration.
- Decision choices: document checked, expert attested, disputed, rejected, needs more evidence.
- Required scope statement and rationale.
- Review history.

Acceptance:
- Reviewer cannot review own submission.
- Every decision is audited.
- Reviewers see only the evidence necessary for their task.

## 4. Key user journeys

### Journey 1 — Browse and understand
Home → Vehicles → Vehicle profile → Claim detail → Back to profile.

Success: Visitor can explain which facts are owner-supplied and which have been reviewed.

### Journey 2 — Discover a collectible
Home → Collectibles → Collection → Collectible detail → Creator profile.

Success: Visitor can identify creator, edition and license without connecting a wallet.

### Journey 3 — Save a vehicle
Vehicle profile → Sign in → My Garage → Saved vehicle.

Success: User can save and later find a vehicle; saved status is not confused with ownership.

### Journey 4 — Submit evidence
Vehicle profile → Submit evidence → Consent and access settings → Upload → Submission receipt → Status page.

Success: User understands that submission is not verification and can track review progress.

### Journey 5 — Review a claim
Reviewer sign-in → Review queue → Claim detail → Evidence review → Decision and scope → Audit confirmation.

Success: A decision is recorded against one claim and its specific evidence set.

## 5. Visual direction

- Dark graphite / deep navy base with restrained metallic silver and electric-blue accents, reflecting the MAVRION brand identity.
- Classic automotive photography should be high quality and rights-cleared.
- Avoid excessive glow, coin imagery, price tickers, speculative language and crowded dashboards.
- Use editorial typography and generous spacing.
- Verification statuses must use text and icon/shape, not color alone.
- Provide a consistent image placeholder when no approved image is available.

## 6. Accessibility and mobile requirements

- Design from a 360px-wide Android viewport upward.
- Body text should remain comfortably readable without zooming.
- Buttons and controls should have large touch targets.
- All form controls need visible labels and understandable errors.
- Do not rely on hover.
- Optimize image delivery and lazy-load below-the-fold media.
- Preserve usable layouts on slow connections.
- Support screen readers with semantic headings and descriptive image text.

## 7. Prototype acceptance checklist

A first clickable prototype is ready for user testing when:
- All five core browsing screens (Home, Vehicles, Passport, Claim detail, Collectibles) are connected.
- The demo data is clearly marked as fictional/sample.
- A user can complete the five journeys above in prototype form.
- No flow implies that NFT ownership equals physical ownership.
- Verification scope and status are understandable to a non-crypto user.
- The experience is usable on an Android phone at 360px width.
- No real uploads, payments, minting or investment functions are falsely represented as operational.

## 8. Open design questions

- Which vehicle categories should appear first in the pilot?
- Should the first pilot begin with a small curated archive or owner-submitted vehicles?
- Which language should be available at pilot launch besides English?
- Which verification labels and explanations are clearest to non-specialists?
- What minimum public information is safe and useful for a vehicle page?
