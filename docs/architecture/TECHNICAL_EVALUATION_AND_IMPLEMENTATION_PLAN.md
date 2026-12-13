# MAVRION CLASSIC — Technical Evaluation and Implementation Plan

**Status:** Planning document; no production stack or hosting provider has been selected.  
**Constraint:** Preserve the existing MAVRION NETWORK public website. All work remains in `mavrion-platform`.

## 1. Immediate objective

Build a small, testable, mobile-first web prototype for:
1. Home and product explanation.
2. Vehicle discovery.
3. Vehicle passport overview and claim-level evidence.
4. Digital collectibles gallery and item detail.
5. A simple collector garage concept.

The first prototype should use clearly labeled sample data. It must not accept real sensitive vehicle documents, payments, NFT minting, or investment funds.

## 2. Technology selection criteria

Score candidate technologies against:
- Free or very low-cost development and initial hosting.
- Reliable mobile performance on Android and slow connections.
- Ease of maintenance by a small team.
- PostgreSQL support and data export portability.
- Secure authentication and role-based access.
- Object storage for private evidence and public images.
- Ability to deploy a staging preview without touching the official MAVRION NETWORK site.
- Clear backup, restore and migration options.
- No mandatory blockchain dependency.

Do not select a tool solely because it is fashionable or advertises a generous free tier. Verify current limits, commercial-use terms, data location, backup support and upgrade costs before committing.

## 3. Candidate application stack

A practical candidate for evaluation:
- **Frontend:** TypeScript + React using a mainstream full-stack web framework.
- **Styling:** accessible responsive CSS with a small design-token system.
- **Backend:** framework server routes or a separate TypeScript API, depending on hosting and security needs.
- **Database:** PostgreSQL.
- **File storage:** S3-compatible object storage with private-by-default evidence.
- **Authentication:** established email-based authentication provider or a carefully implemented framework-native solution.
- **Testing:** unit tests for business rules, API authorization tests, and mobile browser tests.
- **Deployment:** separate preview/staging environment and production environment.

This is a candidate stack, not a final selection. A simple modular monolith is preferred over microservices for the first release.

## 4. Hosting evaluation checklist

Before selecting a host, compare at least two viable providers for:
- Free-tier or starter-tier limits and when billing begins.
- Data-center region and applicable privacy terms.
- Database backup and point-in-time recovery options.
- Private object storage and signed upload/download support.
- Environment variable and secret management.
- Preview deployments and rollback.
- Custom domain support and TLS.
- Logs, uptime visibility and incident notification.
- Export/migration path if the provider is left.

Never enter payment details or enable a paid service without founder approval. Avoid storing real personal data until the provider and security configuration have been reviewed.

## 5. Proposed repository structure

The exact framework may change, but keep source organized by domain:

```text
mavrion-platform/
  app-or-web/
    routes-or-pages/
    components/
    styles/
  src/
    modules/
      identity/
      vehicles/
      claims/
      evidence/
      verification/
      collectibles/
      creators/
      garage/
      moderation/
    shared/
      auth/
      validation/
      permissions/
      audit/
      storage/
  tests/
    unit/
    integration/
    e2e/
  docs/
    architecture/
    product/
    research/
  public/
    demo-assets/
  README.md
```

Do not add a framework-specific folder structure until the framework is selected.

## 6. Implementation milestones

### Milestone 0 — Repository and design foundation
- Inspect existing repository contents and default branch.
- Confirm README, product requirements, architecture and data model.
- Add design tokens and page-flow specification.
- Define contribution and secret-handling rules.
- Confirm the main MAVRION NETWORK repository is not part of deployment configuration.

Exit criteria: repository structure and design direction approved; no changes to main website.

### Milestone 1 — Static mobile prototype
- Build Home, Vehicles, Passport, Claim detail, Collectibles and Collectible detail.
- Use local fictional demo data and approved/original placeholder assets.
- Add English-first copy and language-ready structure.
- Test on 360px Android viewport.

Exit criteria: key browsing flows work without account or wallet; no fake live functionality.

### Milestone 2 — Data-backed development environment
- Select stack and hosting after cost/privacy review.
- Add development database and migrations.
- Implement accounts, roles and public vehicle/collectible records.
- Add server-side validation and authorization tests.

Exit criteria: development environment works; secrets are protected; backups and restore procedure tested.

### Milestone 3 — Evidence and review workflow
- Private evidence upload.
- Claim status lifecycle.
- Reviewer queue and conflict-of-interest controls.
- Audit events and correction/dispute process.

Exit criteria: reviewers can only act within their scope; sensitive evidence cannot be read by public users; all decisions are traceable.

### Milestone 4 — Closed pilot
- Invite a small, carefully selected group.
- Use consented and rights-cleared sample or real data.
- Monitor usability, errors, evidence quality and support requests.
- Collect feedback and narrow the scope.

Exit criteria: users can complete the target workflow safely and consistently; critical issues are resolved.

### Milestone 5 — Optional Web3 integration
- Only after a validated user need.
- Compare chain fees, wallet accessibility, metadata permanence, indexing, security and operational cost.
- Implement one adapter behind a stable interface.
- Conduct independent security review before handling valuable assets.

Exit criteria: users understand exactly what the token represents and what it does not represent.

## 7. Engineering quality gates

Every feature must pass:
- Mobile layout and accessibility check.
- Server-side permission check.
- Input validation and safe error handling.
- No secrets in source code or browser bundles.
- No sensitive personal data in public responses or logs.
- Unit or integration tests for important business rules.
- Documentation update.
- Staging verification before any release.
- Explicit founder approval before connecting a deployment to the official main website.

## 8. Security and release rules

- Never commit private keys, seed phrases, API secrets, passwords or production credentials.
- Use separate development and production credentials.
- Protect the default branch and review changes before merging where repository settings permit.
- Do not automatically deploy this repository to the official MAVRION NETWORK domain.
- Back up data before schema changes.
- Keep a rollback plan for each deployment.
- Do not use real customer data in screenshots, test fixtures or public demo environments.

## 9. Founder decisions needed before a live pilot

1. Confirm the first pilot region.
2. Confirm whether the pilot starts with curated sample vehicles or invited owner submissions.
3. Approve the technology and hosting comparison before paid sign-up.
4. Approve privacy, consent and data retention wording after appropriate review.
5. Approve any real-world expert verification partners.
6. Approve a separate deployment and test plan before any connection to the official site.

## 10. Current status

Completed planning documents:
- Market and product discovery.
- Product requirements.
- System architecture.
- Initial data model.
- Validation interview guide.
- UX flows and mobile screen specification.

Not yet implemented:
- Application source code.
- Database migrations.
- Authentication.
- File uploads.
- Reviewer dashboard.
- Production hosting.
- NFT minting or blockchain transactions.
- Real asset ownership or investment features.

The next engineering action is to inspect the repository root and select a framework and hosting approach based on the criteria above, then build the static mobile prototype in isolation.
