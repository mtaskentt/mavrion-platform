# MAVRION CLASSIC self-hosted backend

This directory is reserved for the first-party MAVRION CLASSIC API. The API is not yet implemented or deployed.

## Intended runtime

- Node.js LTS + TypeScript + Fastify
- PostgreSQL on a private Docker network
- Caddy reverse proxy for HTTPS
- Wallet-signature challenge authentication for TRON wallets
- Server-side authorization and audit events

## Safety rule

Do not connect the public frontend to this directory until the API, database migrations, authentication, authorization tests, rate limits, CSRF/CORS policy, logging redaction, backup/restore, and staging deployment are complete.

Never commit the env file, database passwords, session secrets, TLS private keys, wallet private keys, or seed phrases. Do not use a frontend environment variable for a server secret.

See the security baseline in docs for required controls and launch gates.
