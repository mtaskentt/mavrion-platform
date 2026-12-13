# MAVRION CLASSIC — Membership implementation status

## Current branch
`feature/self-hosted-security-foundation`

## Delivered in this branch
- Added a global **My Profile / Profilim** entry in the header, separate from the seven existing main navigation tabs.
- Added a Profile screen with Trust Wallet and TronLink connection actions.
- Reused the existing local collector profile draft on the Profile screen.
- Added Turkish and English labels.
- Kept all work off `main`; the live GitHub Pages site is unchanged.

## What this does not yet provide
- Wallet connection is not authentication.
- The Profile screen does not yet obtain a server-issued challenge or verify a wallet signature.
- Profile fields are still saved in browser localStorage on the current device.
- There is no deployed API, PostgreSQL database, server session, or account recovery flow.
- Existing Studio, NFT Pool, Collectors, and Marketplace components still manage their own wallet adapter state. They are not yet consuming one shared authenticated member session.
- The founder-only permissions are not yet enforced by a deployed backend.

## Required next implementation phases
1. Build the shared app-level wallet/member context and migrate each section to consume it without changing existing blockchain transaction flows.
2. Implement the self-hosted Fastify API, PostgreSQL migrations, one-time TRON signature challenges, verified sessions, CSRF protections, rate limits, and authorization tests.
3. Move profile persistence from localStorage to authenticated API endpoints. Keep private drafts private by default.
4. Add server-side role checks for founder-only actions and explicit public publishing controls.
5. Run typecheck/build and security tests; deploy only to a user-controlled staging host after the host exists and credentials are installed privately.
6. Review the staging system and obtain explicit approval before any production integration or merge.

## Safety boundary
Never request wallet seed phrases or private keys. Never treat a connected address as proof of a logged-in member. Never expose the PostgreSQL port publicly. Never merge this branch or switch the live site without explicit user approval.
