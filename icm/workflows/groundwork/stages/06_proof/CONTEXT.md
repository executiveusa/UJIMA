# Stage 06: Proof

Independently verify every repair and claim, record the durable evidence receipt, and deliver the client handoff.

## Inputs
- Prior stage: [05_repair](../05_repair/CONTEXT.md)
- Runtime verifier API: [groundwork.js](../../../../../services/mission-api/src/agent/groundwork.js)
- Pricing & continuity: [Pricing Baseline](../../_config/pricing.md)

## Process
1. Run an independent verifier (never the builder) to call `verifyGroundworkEvidence` on every stage artifact.
2. Verify live target behavior on mobile (320–430px) and desktop after deployment.
3. Emit a Judge verdict (`SHIP` or `HOLD`) bound to the exact revision SHA and evidence hash.
4. Deliver the client handoff packet (report, 1-page Funder Checklist, before/after proof, disclaimer footer) and log lessons learned back into tenant ICM.

## Outputs
- `output/proof-receipt.json` (independent verification receipt + `SHIP`/`HOLD` verdict)
- `output/client-handoff.md`

## Check
- `services/mission-api/tests/groundwork-agent-api.test.js` passes; builder !== verifier; zero unresolved P0/P1 findings; rollback verified.
