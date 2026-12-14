# Self-hosted deployment runbook

This is a prepared deployment package, not a running server. The owner must provision a VPS, point DNS, and install secrets privately.

## Before starting
- Provision a maintained Linux VPS and restrict SSH to key-based access.
- Set up a custom domain for the website and point an API subdomain (for example `api.yourdomain.tld`) to the VPS public IP. For reliable browser sessions, serve the website and API on the same registrable domain (for example `yourdomain.tld` and `api.yourdomain.tld`). GitHub Pages' default `github.io` origin and an unrelated API domain are cross-site; browser third-party-cookie restrictions can block session cookies. Do not onboard members on that split-domain setup.
- Allow inbound TCP 80/443 and SSH only; do not open PostgreSQL or port 3000 publicly.
- Copy `.env.example` to `.env` on the VPS. Generate unique random values for `SESSION_SECRET` and `POSTGRES_PASSWORD`; never commit `.env`.
- Set `API_DOMAIN` to the API DNS name, `PUBLIC_APP_ORIGIN` to the exact website origin, and `FOUNDER_WALLET_ADDRESS` to the founder's confirmed public TRON address. Do not use a private key.
- Use `COOKIE_SAME_SITE=none` only with HTTPS; the supplied Caddy proxy terminates TLS.

## Start
```sh
docker compose up -d --build
docker compose ps
docker compose logs --tail=100 api
```

PostgreSQL initializes `migrations/001_initial.sql` only when its data volume is first created. For later schema changes, use a reviewed migration; never delete the database volume to rerun migrations.

Check `https://$API_DOMAIN/health`. The API is not production-ready until the checks below pass.

## Frontend
Build the website with `VITE_API_BASE_URL=https://$API_DOMAIN`. Configure the exact same website origin in `PUBLIC_APP_ORIGIN`. The API's CORS policy allows only that origin and credentials.

## Required release checks
- Wallet signature is verified against the exact server-stored challenge; challenge replay and expiry are rejected.
- Wrong origin, wrong address, wrong network, invalid signature, and cross-account profile access tests pass.
- Cookie, CSRF, CORS, rate-limit, and log-redaction tests pass.
- Backups are encrypted, stored separately, and a full restore is tested.
- Independent security and privacy/legal review is complete.

Do not invite real users or enable public profile publishing until the release checks are complete.
