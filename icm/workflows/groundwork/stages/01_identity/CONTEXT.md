# Stage 01: Identity

Confirm who the organization is and verify its exact EIN against public records.

## Inputs
- Tenant profile (`orgName`, `ein`, `region`, `legalStatus`)
- Runtime module: [groundwork-identity.js](../../../../../packages/core/src/groundwork-identity.js)

## Process
1. Normalize the EIN via `normalizeEin`.
2. Query the public ProPublica Nonprofit Explorer record via `lookupGroundworkIdentityByEin`.
3. Compare legal name, city/state, NTEE/subsection, and filing recency against the tenant profile.
4. Record mismatches and uncertainties as structured evidence without guessing.

## Outputs
- `output/identity-evidence.json` (canonical EIN verification artifact registered via `registerAgentArtifact`)

## Check
- Script/Verifier: `packages/core/tests/groundwork-identity.test.js` + independent verifier call to `verifyGroundworkEvidence`.
- Pass when: exact EIN match or explicit `not_found`/`mismatch` recorded with timestamped public-record source; zero self-verification.
