# MAVRION CLASSIC

**MAVRION NETWORK — Beyond Every Network**

MAVRION CLASSIC is an independently developed, mobile-first experience for classic-automobile culture. It brings together digital collectibles, evidence-led vehicle passports and a carefully staged Web3 path.

## One connected product

- **Discover:** explore classic vehicles and collector-focused sample records.
- **Vehicle passport:** organize identity, condition, restoration, design, mechanical and provenance records with source and review status.
- **Digital collections:** create original artwork drafts, organize editions and export collection metadata and backups.
- **Collector studio:** prepare creator and collection information before any public release.
- **Shasta test mint:** connect a compatible wallet, deploy the collection contract and mint test NFTs on the TRON Shasta testnet.

The experience defaults to English and includes Turkish. It is designed for mobile screens as well as desktop.

## Important status and limitations

- Sample vehicles and sample records are illustrative demo content, not verified real-world records.
- Locally created artwork and collection drafts remain in the current browser until exported; this is not yet a cloud-synced public marketplace.
- The NFT workflow is **testnet-only**. A public HTTPS, IPFS or BTFS metadata URI and image must exist before minting.
- Testnet NFTs have no promised monetary value and are not mainnet assets.
- An NFT or digital vehicle passport does not by itself transfer copyright, physical vehicle title, fractional ownership or investment rights.
- No mainnet deployment, public NFT sale, payment processing or RWA offering is enabled or authorized by this prototype.

## Originality, rights and trust

MAVRION's interface, product language and workflows are independently authored for this project. Third-party libraries may be used under their respective licences; their use does not imply ownership of those libraries. Artwork, photographs, logos and documents must be created by MAVRION or used with documented permission. Do not copy proprietary code, designs or media from other platforms.

Evidence, submitted claims and independent verification are distinct. A blockchain can make a record tamper-evident; it cannot establish that an off-chain statement is true. Sensitive owner information and full vehicle documents should not be placed on a public blockchain.

## Development and deployment

This repository is the separate development environment for MAVRION CLASSIC. The main MAVRION NETWORK website remains unchanged while this product is tested. The intended final experience is one unified public website, with CLASSIC integrated into the main site only after technical review and explicit approval.

Install dependencies and run locally:

```bash
npm ci
npm run dev
```

Production build:

```bash
npm run build
```

The build compiles the TRON contract artifact and builds the web application. Passing a build does not replace wallet testing, security review, legal review or public metadata hosting.

## Security

Never share a wallet seed phrase or private key. Only approve wallet prompts you understand. Use Shasta testnet for development; do not switch to mainnet for testing.
