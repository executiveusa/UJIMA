# Stage 03: Discovery

Check Google, search results, public registries, and local listings for accuracy and consistency.

## Inputs
- Prior stages: [01_identity](../01_identity/CONTEXT.md), [02_trust](../02_trust/CONTEXT.md)
- Directory reference: [Presence Directory](../../_config/kb/presence-directory.yaml)

## Process
1. Check how the organization appears in brand-name web search, Google Business Profile, Candid, Charity Navigator, and applicable state registries.
2. Detect name/address/hours/mission mismatches, broken links, or accidental `noindex` directives.
3. Record only public information; never publish or share named-org findings externally.

## Outputs
- `output/discovery-findings.json` (listing coverage matrix + mismatch log)

## Check
- Independent reviewer confirms each listing status is backed by an observed source URL or query result, with zero fabricated claims.
