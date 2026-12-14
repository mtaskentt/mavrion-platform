# MAVRION CLASSIC self-hosted API

This is a first-party API service prepared for deployment on a VPS controlled by MAVRION. It is not currently running. GitHub Pages hosts only the static frontend; it does not run this API or PostgreSQL.

## Stack
- Node.js 22.23.5 (TronWeb 6.5.2 engine requirement)
- Fastify API
- PostgreSQL with SQL migration
- Docker Compose and Caddy HTTPS reverse proxy

## Current routes
- `GET /health`
- `POST /v1/auth/challenge`
- `POST /v1/auth/verify`
- `GET /v1/auth/csrf`
- `GET /v1/me`
- `PUT /v1/me/profile`
- `POST /v1/auth/logout`

## Authentication
The server creates a short-lived, one-use challenge tied to the wallet address, exact site origin and Shasta network. The user signs the exact message with the connected wallet. The API recovers the signer with TronWeb `verifyMessageV2` and compares it to the requested address. A verified signature creates a random opaque session token stored only as a SHA-256 hash and sent in an HttpOnly cookie. State-changing profile and logout requests require an origin-bound CSRF token.

Never request or transmit a seed phrase or private key. Wallet connection is not authentication until the signature is verified by this API.

## Install
Follow [DEPLOYMENT.md](./DEPLOYMENT.md). Keep `.env` on the VPS only. PostgreSQL is private to the Docker network; only Caddy publishes ports 80 and 443. The initial migration is mounted into the PostgreSQL initialization directory.

## Not production-ready until
- Typecheck and build pass on the actual VPS.
- Signature, replay, expiry, wrong-origin, wrong-address and cross-account tests pass.
- CORS, cookie, CSRF, rate-limit and log-redaction tests pass.
- Encrypted backup and full restore are tested.
- Independent security and privacy/legal reviews are complete.
