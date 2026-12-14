# MAVRION CLASSIC — Membership implementation status

## Current work branch
`feature/self-hosted-security-foundation`

Review is tracked in draft PR #17:
https://github.com/mtaskentt/mavrion-platform/pull/17

## Frontend implementation added
- Global **Profilim / My Profile** and wallet-status controls in the top-right header. The existing seven main navigation tabs and their order are preserved.
- A shared app-level TRON wallet session is provided to Profile, Studio mint, NFT Pool, Collectors, Marketplace, and Founder Collection.
- Switching wallet providers uses the same shared session; disconnecting clears the shared connection.
- The Profile screen supports wallet connection, explicit signature-based membership verification, username, short bio, broad region, interests, and private/public visibility.
- Profile data loads from and saves to the authenticated API.
- Collectors can prefill their on-chain showcase name from the shared member profile.
- Wallet transaction signatures remain in the user's wallet. No private keys or recovery phrases are requested.

## Self-hosted API and database foundation added
- Fastify API with PostgreSQL schema and initial migration.
- Short-lived, one-time TRON Shasta sign-in challenges tied to the exact origin, wallet and network.
- The server verifies the exact stored message using TronWeb `verifyMessageV2`; the challenge is consumed on every verification attempt.
- Opaque server sessions are stored as hashes and issued in HttpOnly cookies.
- CSRF checks and exact-origin checks protect state-changing routes.
- Profile defaults to private. The server stores only alias, short bio, broad region, interests and visibility.
- Founder role can be assigned only from a server-side configured public wallet address; no browser-supplied role is trusted.
- Docker Compose, private PostgreSQL network, Caddy HTTPS proxy, environment template and deployment runbook are included.
- Initial API is deliberately restricted to TRON Shasta.

## API routes
- `GET /health`
- `POST /v1/auth/challenge`
- `POST /v1/auth/verify`
- `GET /v1/auth/csrf`
- `GET /v1/me`
- `PUT /v1/me/profile`
- `POST /v1/auth/logout`

## Not implemented / not yet live
- No VPS or server host has been provisioned. The API and PostgreSQL database are code/configuration only and are not running.
- The current GitHub Pages origin cannot run the API. A custom website domain plus API subdomain on the same registrable domain is required for reliable browser sessions; DNS and hosting must be configured by the owner.
- No real member can sign in or save a server profile until the API is deployed and `VITE_API_BASE_URL` is configured.
- Public profile directory/search, avatar uploads, user exports/deletion workflow, and profile activity feeds are not implemented.
- Server-side founder collection endpoints are not part of this initial release; the existing on-chain contract owner checks remain essential.
- No independent penetration test, privacy/legal review, backup restore drill, or production security audit has been completed.

## Release gates
1. Review and merge the draft PR only after the CI checks pass and the owner approves.
2. Provision the owner-controlled VPS and custom domain; install secrets privately.
3. Deploy the API and PostgreSQL; verify HTTPS, CORS and cookie behavior on Android browsers.
4. Test valid/invalid signatures, replay, expiry, wrong origin, wrong wallet, session expiry, CSRF and cross-member isolation.
5. Test backup encryption and full restore.
6. Complete independent security and privacy/legal reviews before onboarding real members.

## Safety boundary
Never request seed phrases or private keys. Never treat wallet connection alone as authentication. Never expose PostgreSQL publicly. Never deploy mainnet contracts, merge to `main`, or switch the live site without explicit owner approval.
