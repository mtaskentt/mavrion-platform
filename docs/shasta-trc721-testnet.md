# MAVRION CLASSIC — Shasta TRC-721 contract

Status: source and compiler configuration only. No contract is deployed by this repository change.

## Contract behaviour

- Standard: TRC-721, using the official OpenZeppelin Contracts for TRON 5.6.0 library.
- Collection name: MAVRION CLASSIC.
- Symbol: MCLASSIC.
- Mint permission: collection owner only.
- Token IDs: start at 0 and increase by one.
- Each token receives its own metadata URI through TRC721URIStorage.
- The contract does not host artwork or metadata; the URI must already be publicly retrievable.
- The contract does not create physical vehicle ownership, copyright transfer, fractional ownership, investment or revenue rights.

## Reproducible build

Pinned toolchain:
- TRON Solidity compiler: 0.8.25
- Optimizer: enabled, 200 runs
- OpenZeppelin Contracts for TRON: 5.6.0
- TronBox: 4.10.0
- TronWeb: 6.5.2

Run:

```sh
npm install
npm run contracts:compile
```

The generated artifact is written to `build/contracts/MavrionClassic.json`. Build output is not committed.

## Shasta deployment — deliberately manual

Only use a dedicated Shasta test account. The deployment command requires `SHASTA_PRIVATE_KEY` to be set in the local shell. Never paste a private key or seed phrase into ChatGPT, GitHub issues, source files, browser forms, or project documentation.

```sh
export SHASTA_PRIVATE_KEY="<dedicated Shasta test-account key>"
npm run contracts:deploy:shasta
unset SHASTA_PRIVATE_KEY
```

This repository has no Mainnet network configuration. Do not add one or deploy to Mainnet without a separate explicit founder approval.

After deployment, verify on Shasta TRONSCAN:
1. Contract address and deployment transaction.
2. Collection name and symbol.
3. Owner address.
4. Source code using the exact compiler and optimizer settings above.
5. Mint one test NFT with a public metadata URI.
6. Read back `ownerOf(0)` and `tokenURI(0)`; confirm both the transaction receipt and metadata retrieval.

A wallet prompt or submitted transaction is not proof of mint success. Record the confirmed transaction hash, contract address, token ID, owner and retrieved metadata URI.

## Important limitation

This is a testnet contract implementation, not a complete production minting service. Public media/metadata storage, mobile wallet integration, independent chain reconciliation, rights review, and marketplace compatibility must be completed and tested before public release.
