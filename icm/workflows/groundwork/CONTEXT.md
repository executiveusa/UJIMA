# Groundwork Workflow — UJIMA Program Catalog

> **One folder, one job.** Groundwork is UJIMA's flagship nonprofit readiness, audit, and repair workflow (consolidated from the standalone toolkit — not a separate app).

## Purpose
Verify what a funder, donor, or partner sees first about a nonprofit or social-purpose organization, fix urgent authorized gaps, and prove every fix with independent evidence.

## Factory References (Stable Across Runs)
- [First Offer Package](_config/FIRST-OFFER.md) — Hormozi-structured Groundwork offer ladder (Free Scan → \$500 Starter → Full Audit → Repair Sprint → Monthly Care)
- [Pricing Baseline](_config/pricing.md) — Fixed-fee tiers and sliding scale (owner approval required)
- [Design Lock](_config/design-lock.md) — Claims ledger, banned words, accessibility and brand tokens
- [107-Item Checklist](_config/kb/checklist.yaml) — Applicability-tagged nonprofit audit criteria
- [Legal Basics Questions](_config/kb/legal-basics.yaml) — 38 questions for counsel (not legal advice)
- [Presence Directory](_config/kb/presence-directory.yaml) — 41 public registries and listings
- [NWK Launch Lessons](_config/kb/nwk-lessons.md) — Lessons from a real youth-nonprofit launch
- [Visual Offer Board](show-me-groundwork-offer.html) — ELI5 visual summary for founders and operators

## Execution Sequence (6 Proof-Gated Stages)
1. [01_identity](stages/01_identity/CONTEXT.md) — Verify legal identity and exact EIN public record (ProPublica)
2. [02_trust](stages/02_trust/CONTEXT.md) — Check website trust signals, privacy, safeguarding, board, and donation paths
3. [03_discovery](stages/03_discovery/CONTEXT.md) — Check Google, Candid, Charity Navigator, search results, and listing consistency
4. [04_readiness](stages/04_readiness/CONTEXT.md) — Score 20 categories, surface funding/a11y/ownership gaps, build 30/60/90 plan
5. [05_repair](stages/05_repair/CONTEXT.md) — Execute bounded authorized repairs (Starter up to 5 XS/S fixes, or Repair Sprint)
6. [06_proof](stages/06_proof/CONTEXT.md) — Independent verification (builder never self-verifies), evidence receipt, and client handoff

## Runtime Backing (Code Is Truth)
- Identity verifier: `packages/core/src/groundwork-identity.js`
- Readiness scorer: `packages/core/src/groundwork-readiness.js`
- Durable stage & verifier API: `services/mission-api/src/agent/groundwork.js`
- Public entry UI: `apps/site/app/page.jsx`

## Non-Negotiable Rules
- Public info only for free scans. Never publish findings about a named organization.
- Not legal, tax, or accounting advice. Flag legal items `LEGAL REVIEW REQUIRED`.
- Fixed fees only; never contingent on winning a grant; zero percent-of-award pricing.
- Builder does not self-verify (`verifyGroundworkEvidence` requires an independent verifier).
- Every agent working here must pass `npm run icm:walk`.
