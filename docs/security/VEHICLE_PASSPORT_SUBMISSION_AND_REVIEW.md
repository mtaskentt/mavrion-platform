# Vehicle Passport Submission and Evidence Review Workflow

**Status:** Product and security specification — not implemented.
**Scope:** MAVRION CLASSIC vehicle identity, provenance, restoration and maintenance history.

## 1. Core trust rule

A submitted statement is not a verified fact. Every claim must preserve its origin, evidence, review state and verification level as separate fields. A blockchain anchor can make a later change detectable; it cannot independently establish that an off-chain statement or document is genuine.

## 2. User journey

1. An owner or authorized representative starts a draft passport.
2. The form asks only for information needed for the selected claim. Public display must not require a full VIN or personal identity document.
3. The submitter adds a claim, date or approximate date, explanation and supporting evidence.
4. The system previews exactly what will be public and what will remain private.
5. The submitter confirms their right to provide the material and the accuracy of the information.
6. The record enters submitted; it is not shown as verified.
7. A qualified reviewer checks the evidence and records a decision, method, date and reviewer identity.
8. A claim becomes document_checked or expert_attested only after the corresponding review actually happens.

## 3. Claim and evidence states

### Evidence status
- submitted: received; no independent review completed.
- under_review: assigned to a reviewer.
- accepted: reviewer accepted this evidence for the stated claim and documented the method.
- rejected: evidence was not accepted; retain a reason that does not expose private data.

### Verification level
- owner_supplied: statement supplied by owner/submitter; not independently verified.
- document_checked: a reviewer checked supporting documents and recorded what was checked.
- expert_attested: a suitably qualified expert inspected the relevant subject or evidence and recorded scope and method.

Do not promote a claim merely because a file was uploaded or a transaction was written to a blockchain.

## 4. Data separation and privacy

### Public record may contain
- Make, model, year and broad region, where appropriate.
- A non-sensitive public record ID.
- A redacted or masked identifier reference, if useful.
- Claim text, verification level, evidence type and review date.
- A public evidence digest or integrity reference, only after privacy review.

### Private or restricted storage only
- Full VIN/chassis number and registration identifiers.
- Original registration, insurance, purchase, customs or identity documents.
- Owner name, contact details, address, signatures and payment details.
- Reviewer notes containing personal or confidential information.

Never commit real user data, VINs, uploaded documents, access tokens or private keys to this public repository. Never write personal data or original documents to a public blockchain. A hash can still be personal data when it can be linked to an identifiable person or record; review before publishing.

## 5. Review and dispute controls

- Reviewers must declare conflicts of interest.
- Record reviewer role/credentials and exact review scope; do not imply broad vehicle authentication from a narrow document check.
- Keep an auditable history of status changes; corrections append a new event rather than silently overwrite a prior decision.
- Provide a dispute/correction route for owners and affected third parties.
- Temporarily flag a disputed claim while it is investigated.
- Provide a takedown and appeal process for unlawful or rights-infringing material.
- Separate platform moderation from technical verification.

## 6. MVP boundaries

The first prototype remains static and uses fictional demonstration data only. No accounts, file uploads, payments, live verification, minting, ownership transfer, fractional investment or RWA offers are enabled.

Before a private pilot, select secure backend and storage, define access controls and retention periods, obtain privacy/legal review for target jurisdictions, and recruit qualified independent reviewers. Do not collect sensitive vehicle documents until those controls exist.

## 7. Acceptance checklist

- [ ] Public/private field separation is documented and tested.
- [ ] Every claim has a submitter, timestamp, source and verification level.
- [ ] Every evidence item has a status and reviewer decision history.
- [ ] A record cannot display verified merely because evidence was uploaded.
- [ ] Public preview is shown before submission.
- [ ] Dispute, correction and takedown paths are specified.
- [ ] No full VIN or personal documents are present in public fixtures, logs or chain data.
- [ ] Demo content is visibly labeled as fictional or illustrative.
