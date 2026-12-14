# MAVRION CLASSIC — Self-Hosted Security Baseline

Status: architecture and implementation requirements. This document is not evidence that a server is provisioned, running, audited, or ready for real users.

## Decision

MAVRION CLASSIC will use a self-managed backend and database. No hosted identity/database provider is required by this architecture. The existing static website remains separate and must continue to work while the backend is developed.

Initial target stack:
- Backend: Node.js LTS + TypeScript + Fastify.
- Database: PostgreSQL, private network only.
- Deployment: Docker Compose on a dedicated Linux VPS.
- HTTPS/reverse proxy: Caddy with automatic TLS.
- Secrets: server-side environment or secret files with restrictive permissions; never committed to Git.
- Media: private filesystem/object storage first; public media only after explicit publication and review.

This stack is a design choice, not a deployed service.

## Identity and wallet authentication

- Wallet connection alone is not authentication.
- The server issues a random, single-use challenge containing the exact site origin, TRON network, wallet address, nonce and expiry.
- The user signs the challenge in their wallet. The server verifies the signature and address using a maintained, reviewed TRON signature-verification library.
- Challenges expire after five minutes, are single-use, and are consumed on every signature verification attempt, including failed attempts.
- Sessions use Secure, HttpOnly, SameSite cookies; rotate session identifiers after authentication; enforce CSRF protection on state-changing cookie-authenticated requests.
- Never ask for, receive, store, log, or transmit seed phrases or private keys.
- Do not add password/email authentication until there is a clear product need and a separate security review.

## Data minimization

Do not collect identity documents, phone numbers, home addresses, full VINs, private ownership documents, payment-card data, or wallet secrets for ordinary profiles.

Public wallet addresses are personal data in some contexts. Explain their public-chain nature and obtain clear consent before displaying them on public profiles.

Private drafts and evidence remain private by default. Public publishing is a deliberate user action and must be reversible where technically possible.

## Authorization

- Derive the user identity from a verified server session, never from a client-supplied owner ID.
- Deny by default. Every endpoint has an explicit authentication and authorization rule.
- Users may access only their own private records.
- Public reads are limited to records explicitly published and approved.
- Admin functions require separate admin identity, MFA, least privilege, and audit logging.
- Founder-only collection controls must be enforced on the server, not merely hidden in the UI.
- Database application role is not a superuser and has no schema/role administration privileges.
- Database network port is never exposed to the public internet.

## Required application protections

- Strict request schema validation and output shaping.
- Parameterized database queries only.
- Rate limits for authentication challenges, uploads, search, imports, and write endpoints.
- Request body and upload size limits; MIME sniffing and file signature checks; quarantine uploads before publication.
- Security headers, restrictive CORS allowlist, TLS-only production, and no wildcard credentialed CORS.
- CSRF protection for cookie-authenticated writes.
- Content Security Policy compatible with the actual frontend; avoid unsafe inline script allowances where possible.
- Structured logs with request IDs; never log cookies, authorization headers, signatures, secrets, private documents, or full sensitive payloads.
- Dependency lockfile, automated vulnerability scanning, supported Node/PostgreSQL versions, and regular patching.
- Generic authentication errors to reduce account/address enumeration.
- No production debug mode, stack traces, or public admin/database consoles.

## Database and recovery

- PostgreSQL is private to the application network.
- Encrypt VPS disks where supported and encrypt backup archives before they leave the server.
- Backups must be stored separately from the production VPS, with restricted credentials and retention policy.
- Test restoration into a clean environment before accepting real user data.
- Use migrations, foreign keys, unique constraints, and transactions for ownership and edition allocation.
- Maintain append-only audit events for privileged actions and sensitive state changes.
- Provide user data export and account deletion workflows, subject to legally required retention.

## Launch gates — all required

1. Backend and database run on a dedicated host with firewall rules and TLS.
2. Secrets are installed directly on the host, not pasted into chat or committed to Git.
3. Authentication challenge replay, wrong-origin, wrong-network, expired nonce, and invalid-signature tests pass.
4. User A cannot read, change, delete, or publish User B's private records.
5. Founder-only actions are rejected by the server for every non-founder account.
6. Rate limits, upload validation, CSRF, CORS, security headers, and logging redaction are tested.
7. Backup is encrypted and a full restore has been tested.
8. Independent security review and privacy/legal review are completed before onboarding real users.
9. The live website is switched to the API only after staging tests and explicit approval.

## Explicit non-goals for the first release

- No custody of crypto assets or private keys.
- No mainnet minting, marketplace payments, escrow, or RWA investment collection.
- No storage of full vehicle ownership documents or full VINs.
- No public user-generated media until moderation, rights declaration, and abuse-reporting controls exist.

## Honest status

A secure design is not the same as a secure deployed service. No security level can be guaranteed. MAVRION must not claim "military-grade", "unhackable", audited, or production-secure without independent evidence.
