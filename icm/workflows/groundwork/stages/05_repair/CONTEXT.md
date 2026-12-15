# Stage 05: Repair

Execute bounded, authorized repairs and stop at human approval gates for sensitive wording or external side effects.

## Inputs
- Prior stage: [04_readiness](../04_readiness/CONTEXT.md)
- Design & claims rules: [Design Lock](../../_config/design-lock.md)
- Offer scope limits: [First Offer Package](../../_config/FIRST-OFFER.md)

## Process
1. Confirm written client authorization and rollback target before editing any live site or repo.
2. Execute one bounded reversible slice at a time:
   - **Starter (\$500)**: up to 5 XS/S fixes, 1 review round.
   - **Repair Sprint (\$2,500–\$5,000)**: fixed-scope 2–4 week sprint, 2 review rounds.
3. Pause for written owner (and counsel, where flagged) approval on any donation, tax-status, privacy, or safeguarding wording.
4. Capture before/after evidence (URLs, diffs, mobile screenshots, Lighthouse a11y >= 95).

## Outputs
- `output/repair-log.md` (exact commits/changes, before/after proof, rollback instructions)

## Check
- Every change has a rollback path, passes mobile/a11y checks, contains zero banned/fake claims, and holds explicit approval where required.
