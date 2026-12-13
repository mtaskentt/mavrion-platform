# MAVRION CLASSIC — NFT Network and Marketplace Decision

**Status:** Research note; no network selected and no deployment approved.
**Decision rule:** Choose the chain based on collector access, wallet usability, marketplace distribution, cost, metadata durability and security — not because another MAVRION asset uses that chain.

## 1. Standards

- **TRON TRC-721:** TRON's NFT standard, interface-compatible with ERC-721. TRON documents a chain-specific safe-transfer receiver return value; ported contracts must use the TRON value rather than the Ethereum value.
- **TRON TRC-1155:** multi-token standard suitable for contracts that need to manage multiple fungible, non-fungible or semi-fungible item types.
- **EVM ERC-721 / ERC-1155:** widely used standards in EVM-compatible ecosystems. ERC-721 is suitable for individually identified collectibles; ERC-1155 can support multiple token types and editions in one contract.

Sources:
- TRON TRC-721: https://developers.tron.network/docs/trc-721
- TRON token standards overview: https://developers.tron.network/docs/token-standards-overview

## 2. Marketplace reach matters

OpenSea's current supported-chain help page lists networks including Ethereum, Polygon, Base, Arbitrum, Optimism, Avalanche, Zora and Solana. TRON is not included in the current list consulted for this decision.

Source:
- OpenSea supported blockchains: https://support.opensea.io/en/articles/8867082-which-blockchains-are-compatible-with-opensea

This does not mean TRON NFTs cannot be transferred or shown in other tools. It means MAVRION must not assume OpenSea discovery or trading for a TRON collection. A chain is not a marketplace.

## 3. Shortlist for evaluation

| Candidate | Strength to investigate | Main question / risk |
| --- | --- | --- |
| Base | EVM tooling and OpenSea support; Ethereum-aligned ecosystem | Confirm current minting costs, wallet onboarding and marketplace terms |
| Polygon PoS | EVM tooling and OpenSea support; established NFT ecosystem | Confirm current fees, collector demand and wallet experience |
| TRON | Fits an existing TRON-oriented community; TRC-721 and TRC-1155 standards exist | Identify a live marketplace with real collector activity; OpenSea is not currently listed as supporting TRON |
| Solana | OpenSea support and a distinct NFT ecosystem | Requires Solana-specific wallet, metadata and developer workflow |

This is a shortlist, not a ranking. Fees change with network conditions and product design. Do not promise a fixed mint cost without checking the exact transaction immediately before launch.

## 4. Recommended direction for the first release

1. Keep the product chain-agnostic for now.
2. Complete one original artwork and its rights package before selecting a chain.
3. Test collector discovery and wallet usability with a non-financial prototype.
4. Compare the same sample collection on at least two candidate networks using testnets or safe sandbox tooling.
5. Before mainnet, confirm marketplace support, metadata permanence, wallet compatibility, contract review, total fees and the exact holder licence.
6. Prefer publishing through an established marketplace initially over building a custom trading exchange. A MAVRION marketplace can be considered only after real creator and collector demand is demonstrated.

## 5. Questions that must be answered before selection

- Where are the first intended collectors located?
- Which wallets can they use comfortably on Android?
- Can the chosen marketplace actually display, list and trade NFTs on that network?
- What are the current mint, listing, transfer and creator royalty rules?
- Can metadata and artwork remain available if a hosting provider disappears?
- Can the creator correct metadata or respond to a rights dispute?
- What does the token holder receive, and what rights are explicitly excluded?
- What legal, consumer, tax and privacy requirements apply to the launch regions?

## 6. Non-negotiable safeguards

- Never expose seed phrases or private keys to MAVRION.
- Never custody user funds in the first prototype.
- Never promise secondary-market liquidity, resale value or investment returns.
- Do not store private vehicle documents or full VINs in public metadata or on-chain.
- Do not mint or offer any item for sale without explicit founder approval after rights, legal, fee and security review.

## 7. Current decision

**No chain selected. No wallet connected. No NFT minted. No sale or marketplace integration is live.**

The next step is a controlled testnet comparison after the first original artwork and metadata package exist.
