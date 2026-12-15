# Stage 04: Readiness

Score funding, accessibility, privacy, ownership, and operations gaps, and produce the 30/60/90 roadmap.

## Inputs
- Prior stages: [01_identity](../01_identity/CONTEXT.md), [02_trust](../02_trust/CONTEXT.md), [03_discovery](../03_discovery/CONTEXT.md)
- Runtime module: [groundwork-readiness.js](../../../../../packages/core/src/groundwork-readiness.js)
- Offer scope: [First Offer Package](../../_config/FIRST-OFFER.md)

## Process
1. Run `buildGroundworkReadinessEvidence` on the sanitized tenant profile.
2. Merge Identity, Trust, and Discovery evidence into a 20-category scorecard and 30/60/90-day priority plan.
3. Generate the 1-page Funder Checklist and tag XS/S items eligible for the \$500 Starter offer (max 5 fixes) vs Repair Sprint scope.
4. Preserve explicit limitations (profile completeness is not proof of tax-exempt status or legal compliance).

## Outputs
- `output/readiness-evidence.json` (canonical readiness artifact)
- `output/roadmap-30-60-90.md` + `output/funder-checklist.md`

## Check
- Automated test: `packages/core/tests/groundwork-readiness.test.js` + human review of roadmap before sending to client.
