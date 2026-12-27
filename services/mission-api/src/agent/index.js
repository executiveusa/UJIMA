import { Router } from 'express';
import { agentAuth, requireTenantMatch } from './auth-middleware.js';
import { getAgentContext } from './context.js';
import { getAgentPolicy } from './policy.js';
import { createRun, completeRun, getRun } from './runs.js';
import { emitAgentEvent } from './events.js';
import { createArtifact } from './artifacts.js';
import { createAsset, getAsset } from './assets.js';
import { requestApproval } from './approvals.js';
import clientChatRouter from './client-chat-router.js';
import { getGroundworkFirstWeek, getGroundworkMission, startGroundworkStage, blockGroundworkStage, verifyGroundworkArtifact, completeGroundworkStage, collectGroundworkReadiness, collectGroundworkIdentity } from './groundwork.js';

const router = Router();
const auth = agentAuth();
const tenantMatch = requireTenantMatch();

// Browser-client chat uses the existing signed mission_token and derives
// tenant/user identity from that validated session. It intentionally does not
// accept an operator key, tenant id, or user id from browser-controlled input.
router.use('/client-chat', clientChatRouter);

router.get('/context/:tenantId', auth, tenantMatch, getAgentContext);
router.get('/policy/:tenantId', auth, tenantMatch, getAgentPolicy);

router.post('/runs', auth, createRun);
router.post('/runs/:id/complete', auth, completeRun);
router.get('/runs/:id', auth, getRun);

router.post('/events', auth, emitAgentEvent);
router.post('/artifacts', auth, createArtifact);
router.post('/assets', auth, createAsset);
router.get('/assets/:id', auth, getAsset);

router.post('/approvals/request', auth, requestApproval);

router.get('/groundwork/missions/:missionId', auth, getGroundworkMission);
router.get('/groundwork/missions/:missionId/first-week', auth, getGroundworkFirstWeek);
router.post('/groundwork/missions/:missionId/stages/:stageId/start', auth, startGroundworkStage);
router.post('/groundwork/missions/:missionId/stages/:stageId/block', auth, blockGroundworkStage);
router.post('/groundwork/missions/:missionId/evidence/:artifactId/verify', auth, verifyGroundworkArtifact);
router.post('/groundwork/missions/:missionId/stages/:stageId/complete', auth, completeGroundworkStage);
router.post('/groundwork/missions/:missionId/readiness/collect', auth, collectGroundworkReadiness);
router.post('/groundwork/missions/:missionId/identity/collect', auth, collectGroundworkIdentity);

export default router;

