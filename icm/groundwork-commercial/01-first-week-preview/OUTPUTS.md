# Slice output
GET /api/agent/groundwork/missions/:missionId/first-week
Returns draft plan based on canonical profile + mission objective. Does not modify profile, task stage, approvals or provider accounts. Profile remains in existing repository; capacity remains an unanswered question until approved canonical capture is implemented. Native client/session path and hosted public MCP are future slices.
Proof: boundary guard passed on connector-fetched files; 11 focused native Node assertions passed; new Vitest unit and HTTP integration tests authored. Full repository checkout was blocked by TLS certificate verification; no bypass. Full CI and independent review pending.
