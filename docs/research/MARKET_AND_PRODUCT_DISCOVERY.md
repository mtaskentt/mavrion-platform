# MAVRION CLASSIC — Market & Product Discovery (v0.1)

**Date:** 13 December 2026  
**Status:** Early research. This is a working hypothesis, not a validated business plan.

## 1. Product thesis

MAVRION CLASSIC should become a global digital home for classic-automobile heritage and collecting, connecting:

1. **Digital collectibles (NFT):** licensed and original automotive art, limited collections, creator collections and collector-owned digital galleries.
2. **Vehicle identity and provenance (Web3):** evidence-backed digital vehicle profiles recording identity, documents, expert checks, restoration, events and history.
3. **Real-world asset (RWA) relationships:** only where a real vehicle or legally defined right is connected to a token through enforceable contracts, qualified partners and applicable compliance.

The three layers have distinct jobs. An NFT is not automatically a vehicle title, a share in a vehicle, copyright, or an investment contract. A blockchain record proves that a record was made and has not been altered; it does not independently prove that the original evidence was truthful.

## 2. Initial competitor map

This is a first-pass map based on public product pages. Features, operating status, legal structure and traction need direct verification before drawing final conclusions.

| Project | Publicly described focus | Lesson for MAVRION |
|---|---|---|
| [Oldtimers Offer](https://oldtimersoffer.com/) | Classic vehicle marketplace with a blockchain Digital Vehicle Passport minted as an XRPL NFT. | Vehicle listings and passport can be combined; we need stronger evidence provenance and collector experience. |
| [Retrorisen](https://retrorisen.com/faq) | Classic-car tokenization; describes NFTs representing shares in real cars and related club/collection experiences. | RWA plus community is already explored; legal ownership structure and investor protections must be examined carefully. |
| [Apex Collectiv](https://apexcollectiv.com/) | VIN-linked NFTs, provenance logs, service/transfer records, partner shops and community; public site describes it as in development. | Service-center and dealer attestations could make vehicle history more useful than a static NFT. |
| [Custodian](https://www.custodian.club/news/the-showroom-is-now-live) | Transferable digital car profiles and a marketplace for enthusiast vehicles. | Transferable provenance profiles have value even without tokenized ownership. |

### Competitive conclusion

We cannot claim this idea is unique. Digital vehicle passports, classic-car NFTs, fractional ownership concepts and enthusiast marketplaces already exist.

Potential differentiation to test:
- **One coherent collector journey:** discover a historic car, inspect its evidence-backed passport, collect licensed digital art, follow its provenance and—only where legally available—access a real-asset ownership offer.
- **Evidence transparency:** every passport field has a source, timestamp, submitter and verification level; unverified owner-submitted claims are visibly distinguished from expert-verified facts.
- **Creator rights built in:** original/licensed collections, clear display/resale/license terms and a takedown/dispute process.
- **Classic-car focus:** heritage, rarity, restoration, motorsport history, design and collector culture rather than a generic NFT marketplace.
- **Wallet-optional start:** users can explore collections and passports before being asked to connect a wallet.

## 3. Why the timing is worth investigating

- McKinsey's collectible-car analysis discusses digital and AI-supported valuation and a blockchain-secured digital passport concept using vehicle identification and image recognition to support authentication: [McKinsey — Collectible cars](https://www.mckinsey.com/industries/automotive-and-assembly/our-insights/collectible-cars-from-niche-market-to-growth-and-innovation-engine).
- The European Commission describes Digital Product Passports as digital containers for product/component/material information intended to improve traceability, transparency, repairability and circularity: [European Commission — Digital Product Passport](https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en).
- EU battery rules require a battery passport from 18 February 2027 for specified battery categories, including electric-vehicle batteries: [Regulation (EU) 2023/1542, Article 77](https://eur-lex.europa.eu/eli/reg/2023/1542/oj/eng). This is an adjacent signal for digital traceability, not a rule that automatically applies to classic-car passports.
- Regulation (EU) 2026/1738 provides for a Digital Circularity Vehicle Passport from 1 September 2032 for vehicles placed on the market under its scope. It is a future regulatory direction, not an immediate requirement for every historic vehicle: [EUR-Lex](https://eur-lex.europa.eu/eli/reg/2026/1738/oj/eng).

## 4. Users and jobs to be done

| User | Need | Possible MAVRION value |
|---|---|---|
| Classic-car collector/owner | Preserve and present vehicle history; share credible documentation; prepare for sale. | Digital garage and evidence-backed vehicle passport. |
| Prospective buyer | Understand provenance, restoration and uncertainty before contacting seller. | Structured passport, source labels and verification status. |
| Artist/designer | Publish and license automotive art to a relevant audience. | Creator storefront and rights-aware digital collections. |
| Digital collector | Discover, collect, display and transfer authentic digital works. | MAVRION ORIGINALS and creator marketplace. |
| Expert/restorer/club | Attest to work or historical knowledge and reach collectors. | Attributed expert records and partner profile. |
| Dealer/auction/event organizer | Present inventory and provenance in a consistent format. | Shareable vehicle profiles and future integrations. |

## 5. Recommended first MVP

Do **not** begin with fractional ownership, a custom blockchain, a token launch or a full marketplace with payments.

Build a mobile-first, wallet-optional prototype with two connected experiences:

### A. Classic Vehicle Passport (demo first)
- Vehicle profile: make, model, year, chassis/VIN displayed only with owner consent and privacy controls.
- Provenance timeline: ownership events, restoration, service, competition, exhibitions.
- Evidence attachments: document/photo references and source attribution.
- Verification states: Unsubmitted, Owner supplied, Document checked, Expert attested, Disputed.
- Each claim records who submitted it, when, what evidence supports it and who checked it.
- Explicit warning that blockchain anchoring does not prove the truth of off-chain evidence.

### B. Digital Collectibles Gallery
- MAVRION ORIGINALS collection pages and creator collection pages.
- Artwork metadata, edition size, creator attribution, rights/license summary and content provenance.
- Clear labels: Concept preview, Licensed artwork, On-chain NFT.
- No unauthorized manufacturer logos, copyrighted photographs, vehicle designs or third-party artwork.
- Use original commissioned art or properly licensed assets for the first collection.

### C. Shared collector profile
- Digital garage / collection shelf.
- Follow creators and collections.
- Save/favourite items.
- Wallet connection only when a real on-chain action is introduced.

## 6. Trust, legal and technical guardrails

- Never label a car “verified” without a defined verification procedure and retained evidence.
- Separate public facts from owner-submitted claims and expert attestations.
- Never put full VINs, identity documents, home addresses or private owner data on a public blockchain.
- Keep large media and sensitive documents off-chain with access controls; only publish minimal proofs/hashes when justified.
- NFT ownership must not be described as copyright or physical vehicle ownership unless a separate enforceable agreement grants those rights.
- RWA/fractional ownership may trigger securities, collective-investment, custody, consumer, AML/KYC, tax and cross-border rules. Obtain jurisdiction-specific legal advice and qualified partners before offering it.
- Smart contracts require threat modelling, independent review and testnet testing before any mainnet use.
- No private keys or seed phrases are ever requested from users.
- No token sale, paid mint, mainnet deployment or investment solicitation without explicit founder approval.

## 7. Validation plan before substantial coding

Run structured discovery with:
- 10–15 classic-car collectors/owners,
- 5–8 restorers, marque-club historians or appraisers,
- 5–8 automotive artists/designers,
- 3–5 dealers, auction/event operators or specialist marketplaces.

Ask about current documentation practices, trust gaps, provenance disputes, willingness to create/share a passport, digital collecting behaviour, licensing expectations and acceptable fees. Do not lead with “Would you buy an NFT?”; test the underlying problem first.

### Early success signals
- Owners agree to pilot a passport for real vehicles and provide evidence.
- At least a few independent experts/shops agree to attest to records.
- Artists provide rights-cleared works for a pilot collection.
- Collectors use the gallery/passport prototype and can explain its value without being prompted.
- A credible legal path is identified before any RWA offering.

## 8. Proposed delivery sequence

1. Research interviews and competitor verification.
2. Product requirements and data model.
3. Clickable mobile-first prototype using clearly labelled sample data.
4. Pilot with rights-cleared digital art and owner-consented vehicle records.
5. Security/privacy review and testnet NFT flow.
6. Partnerships and legal design for any RWA offering.
7. Mainnet and integration with the existing MAVRION NETWORK website only after testing and founder approval.

## 9. Immediate next deliverables

1. docs/product/PRODUCT_REQUIREMENTS.md — detailed MVP requirements and user flows.
2. docs/architecture/SYSTEM_ARCHITECTURE.md — proposed components, data model, security and chain-agnostic design.
3. docs/research/INTERVIEW_GUIDE.md — collector/owner/artist/expert discovery questions.
4. A static mobile-first prototype plan.

**Current state:** repository documentation only. No functioning marketplace, verified vehicle passport, NFT collection, RWA offer or mainnet deployment exists yet.
