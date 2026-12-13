# MAVRION CLASSIC — Shasta TRC-721 workflow

Status: TRC-721 source, wallet-driven testnet deployment/mint UI, and CI compilation are implemented. No contract has been deployed by this repository change and no NFT has been minted yet.

## Contract behaviour

- Standard: TRC-721, using OpenZeppelin Contracts for TRON 5.6.0.
- Collection name: MAVRION CLASSIC.
- Symbol: MCLASSIC.
- Mint permission: collection owner only; the wallet that deploys the collection becomes its owner.
- Token IDs start at 0 and increase by one.
- Each token stores an individual metadata URI through TRC721URIStorage.
- The contract does not host artwork or metadata; the URI must already be publicly retrievable.
- No physical vehicle ownership, copyright transfer, fractional ownership, investment or revenue rights are created.

## Pinned build

- TRON Solidity compiler: 0.8.25
- Optimizer: enabled, 200 runs
- OpenZeppelin Contracts for TRON: 5.6.0
- TronBox: 4.10.0
- TronWeb: 6.5.2
- TRON wallet adapters: Trust 1.3.0 and TronLink 1.3.0

Run:

```sh
npm install
npm run contracts:compile
npm run contracts:artifact
```

The compiler artifact is transformed into a browser import at `src/chain/mavrionClassicArtifact.ts`. This generated file is not committed; `npm run dev` and `npm run build` generate it first.

## Testnet-only wallet flow

The MAVRION CLASSIC screen uses only `https://api.shasta.trongrid.io` and Shasta TRONSCAN links.

1. Open the product inside Trust Wallet's in-app DApp browser, or use a dedicated TronLink account switched to Shasta.
2. Connect the wallet. The app never asks for a private key or recovery phrase.
3. Deploy the collection from the connected wallet. The wallet signs the unsigned Shasta transaction; the app broadcasts it to the Shasta node.
4. Wait for a successful transaction receipt and verify the deployed runtime bytecode against the compiled MAVRION CLASSIC bytecode.
5. Publish an NFT metadata JSON and its image to a publicly accessible HTTPS or IPFS location.
6. Paste the metadata URI and mint. Only the collection owner can mint.
7. The app waits for the receipt, then independently reads back `ownerOf(tokenId)` and `tokenURI(tokenId)` before reporting success.

BTFS storage may require BTT/WBTT funding and renewal; a BTFS CID alone does not guarantee long-term availability. Verify retrieval before minting. Trust Wallet's external-browser jump may not inject its TRON provider. Open the site directly inside Trust Wallet's in-app browser. If Trust Wallet cannot sign a Shasta transaction, use a dedicated TronLink Shasta test account. Trust Wallet's adapter does not implement programmatic chain switching, so the testnet flow must be verified in the actual wallet environment.

## Fees and keys

The app builds transactions for Shasta only. Its fee limits are maximum caps (deployment: 1,000 test TRX; mint: 100 test TRX), not fixed charges. Only use Shasta test TRX, review each wallet prompt and cancel if anything unexpected appears. No private key or seed phrase is stored in this repository or sent to the app.

The TronBox config is compilation-only; there is no CLI deploy key or Mainnet network target. Mainnet deployment must be a separate, explicit decision after review.

## Required before public production use

- Durable public media and metadata storage with availability monitoring.
- End-to-end Trust Wallet and TronLink Android tests on Shasta.
- Source verification on Shasta TRONSCAN.
- Independent security review of the contract and wallet transaction flow.
- Rights and provenance review for every published work.
- Marketplace compatibility checks for metadata and TRC-721 display.
- Cloud accounts, access controls and backup strategy if server-side user data is introduced.

A successful wallet prompt is not proof of success. Only a successful chain receipt and independent owner/metadata read-back count as a confirmed mint.
