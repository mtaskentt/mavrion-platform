# MAVRION CLASSIC — MVP Product Requirements (v0.1)

**Status:** Draft for founder review  
**Product stage:** Discovery / prototype  
**Primary device:** Mobile-first web application

## 1. Product goal

Validate whether classic-car collectors, owners, experts and automotive artists value one platform that combines:
- evidence-backed classic vehicle profiles,
- original and creator-published digital collectibles,
- collector profiles and digital garages.

RWA ownership products are explicitly out of MVP scope.

## 2. MVP users

- Visitor / collector
- Vehicle owner
- Artist / creator
- Expert / verifier (invitation-only prototype role)
- Platform administrator

## 3. MVP scope

### 3.1 Public discovery
- Home page explaining MAVRION CLASSIC without investment promises.
- Browse featured classic vehicles and digital collections.
- Search/filter by make, model, era and collection.
- Clearly label sample/demo records.

### 3.2 Vehicle passport
A vehicle page may show:
- make, model, year and country/region of origin;
- public-facing identifier or masked chassis number;
- photographs with source/license attribution;
- timeline entries for engine and mechanical work, bodywork and panel repairs, rust treatment, paint and colour changes, design/originality details, restoration, service, competition, exhibitions and ownership events;
- supporting evidence references;
- verification status for each individual claim;
- date last updated and responsible submitter/verifier.

No single global “verified” badge unless all displayed claims meet a published standard. Prefer claim-level status.

#### 3.2.1 Restoration and condition coverage
The passport must treat the following as first-class record areas, not as notes limited to engine/mechanical work:
- Engine and mechanical systems.
- Bodywork: panel condition, corrosion, structural repairs, replaced sections and repair methods.
- Paintwork: factory/original colour (when evidenced), colour changes, paint type, repainting, finish and condition.
- Design and exterior details: body style, trim, lighting, glass, wheels and period-correct or modified features.
- Interior, upholstery and electrical systems may be added as separate condition areas.

Each entry must record what was inspected or changed, date (or explicitly approximate/unknown date), workshop/person submitting it, supporting photos/documents/invoices, and claim-level verification status. A photo alone does not establish originality or repair quality.

## 3.3 Digital collectible
A collectible page may show:
- artwork/media preview;
- title, creator, collection, edition number and edition size;
- publication date and content identifier;
- license summary (personal display, commercial use, derivative rights, resale terms);
- rights/permission evidence reference;
- status: Concept preview, Licensed digital collectible, Testnet NFT, or Mainnet NFT.

Do not show a “Buy” action until a compliant payment and delivery flow exists. Demo items must not imply that they are for sale.

### 3.4 Creator profile
- Creator biography and portfolio.
- Published collections.
- Rights and attribution declaration.
- Submission status and moderation outcome.

### 3.5 Collector profile / digital garage
- Public display name and optional avatar.
- Saved vehicles and collectibles.
- Privacy controls for public/private shelves.
- No wallet required for browsing or saving in the prototype.

## 4. Excluded from MVP

- Fractional ownership or investment offers.
- Custody of physical cars, titles, funds or private keys.
- Mainnet minting or token sale.
- Secondary-market trading and fiat/crypto payments.
- AI authenticity verdicts or automated valuation claims.
- Public storage of full VINs, identity documents or personal information.
- Unlicensed vehicle photography, trademarks, logos or copyrighted artwork.

## 5. Trust and verification model

Each passport statement is an individual claim, not an assumed fact.

Required fields:
- claim type and value;
- source/evidence reference;
- submitter identity/role;
- submission timestamp;
- verifier identity/role, if any;
- verification method;
- status: Unsubmitted, Owner supplied, Document checked, Expert attested, Disputed, Rejected;
- correction/dispute history.

“Document checked” means the document was reviewed, not that every statement in it is guaranteed true. “Expert attested” must identify the scope and credentials of the attestation.

## 6. Content and rights moderation

Before publication:
- Confirm creator identity/contact channel.
- Record creator's rights declaration and license grant.
- Require evidence of permission for third-party photographs, logos, trademarks, vehicle designs and archival material where applicable.
- Provide reporting, takedown and dispute handling.
- Keep a record of collection edits and removals.

## 7. Non-functional requirements

- Responsive, low-bandwidth, Android-friendly interface.
- Accessible typography and simple English-first interface, with Turkish localization planned.
- Secure authentication; least-privilege access for staff and verifiers.
- Privacy by design and data minimization.
- Backups, audit logs and recovery procedures.
- No sensitive personal data or full vehicle identifiers on public chains.
- Use established standards and services where practical; do not build a proprietary blockchain.

## 8. MVP acceptance criteria

The prototype is ready for user testing when:
1. A visitor can browse at least five clearly labelled sample vehicle passports.
2. A visitor can browse at least one sample digital collection with creator, edition and license information.
3. Each vehicle claim visibly shows its source and verification status.
4. Demo data cannot be mistaken for real verified vehicles or live NFTs.
5. A creator submission can be reviewed and approved/rejected by an admin in a controlled prototype flow.
6. A user can save items to a private digital garage.
7. Core flows work on a typical Android phone and a slow connection.
8. No wallet, payment, token, or RWA ownership action is presented as live.

## 9. Decisions still requiring founder approval

- Initial launch languages and first target geography.
- Whether first pilot is vehicle passports or digital collectibles (both appear in prototype; choose one for pilot).
- Verification partners and minimum evidence standards.
- Content hosting and media storage provider.
- Whether wallet login is needed after MVP validation.
- Legal review scope for creator licenses, marketplace terms, privacy and future RWA.

## 10. Pilot metrics

- Number of collectors/owners interviewed.
- Number of owners willing to submit a vehicle for a passport pilot.
- Number of qualified experts/shops willing to verify specific claims.
- Number of artists willing to provide rights-cleared work.
- Completion rate for browsing a passport and understanding verification labels.
- Repeat visits, saves and genuine collection interest.
- Qualitative willingness to pay for a specific service (not hypothetical token price).
