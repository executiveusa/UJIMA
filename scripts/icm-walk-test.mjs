#!/usr/bin/env node
/**
 * UJIMA Core Engine Walk Test (Vibe Engineering + ICM Architect)
 *
 * Every agent working in executiveusa/UJIMA must pass this cold walk test:
 * 1. Pinned Vibe Engineering House manifest & standard exist (.vibe/).
 * 2. Root routing files (AGENTS.md, CONTEXT.md, ICMR.yaml) exist and name the
 *    Vibe lifecycle, SHIP/HOLD release authority, Groundwork workflow, and walk test.
 * 3. Groundwork ICM workflow has factory config, all 6 numbered stage contracts
 *    (Inputs / Process / Outputs / Check), STATUS.json on disk, and runtime code backing.
 * 4. Every relative markdown link inside icm/workflows/groundwork/ resolves on disk.
 * 5. Every stage contract stays within the ICM Architect ~8,000-token budget.
 */
import { access, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const ROOT = process.cwd();

const REQUIRED_PATHS = [
  '.vibe/manifest.json',
  '.vibe/VIBE_HOUSE_STANDARD.md',
  '.vibe/skills/vibe-engineering/SKILL.md',
  '_tools/links.py',
  'AGENTS.md',
  'CONTEXT.md',
  'ICMR.yaml',
  'icm/README.md',
  'icm/workflows/groundwork/CONTEXT.md',
  'icm/workflows/groundwork/_config/FIRST-OFFER.md',
  'icm/workflows/groundwork/_config/pricing.md',
  'icm/workflows/groundwork/_config/design-lock.md',
  'icm/workflows/groundwork/_config/kb/checklist.yaml',
  'icm/workflows/groundwork/_config/kb/legal-basics.yaml',
  'icm/workflows/groundwork/_config/kb/presence-directory.yaml',
  'icm/workflows/groundwork/_config/kb/nwk-lessons.md',
  'icm/workflows/groundwork/show-me-groundwork-offer.html',
  'packages/core/src/groundwork-identity.js',
  'packages/core/src/groundwork-readiness.js',
  'services/mission-api/src/agent/groundwork.js',
];

const GROUNDWORK_STAGES = [
  '01_identity',
  '02_trust',
  '03_discovery',
  '04_readiness',
  '05_repair',
  '06_proof',
];

const VIBE_LIFECYCLE = [
  'INTENT',
  'SPEC',
  'PLAN',
  'BUILD',
  'PROOF',
  'COUNCIL',
  'JUDGE',
  'SHIP',
  'OPERATE',
];

const REQUIRED_CONTRACT_HEADINGS = ['## Inputs', '## Process', '## Outputs', '## Check'];
const MAX_STAGE_TOKENS = 8000;

async function exists(relPath) {
  try {
    await access(path.join(ROOT, relPath));
    return true;
  } catch {
    return false;
  }
}

async function listMarkdownFiles(dirAbs) {
  const results = [];
  const entries = await readdir(dirAbs, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dirAbs, entry.name);
    if (entry.isDirectory()) {
      results.push(...(await listMarkdownFiles(full)));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(full);
    }
  }
  return results;
}

function extractRelativeLinks(markdown) {
  const links = [];
  const regex = /\[[^\]]*\]\(([^)]+)\)/g;
  let match;
  while ((match = regex.exec(markdown)) !== null) {
    const raw = match[1].trim().split('#')[0].split('?')[0];
    if (!raw || /^(https?:|mailto:|tel:|#)/i.test(raw)) continue;
    links.push(raw);
  }
  return links;
}

async function runWalkTest() {
  const missingPaths = [];
  for (const rel of REQUIRED_PATHS) {
    if (!(await exists(rel))) missingPaths.push(rel);
  }

  let manifestOk = false;
  let vibeVersion = null;
  if (await exists('.vibe/manifest.json')) {
    try {
      const manifest = JSON.parse(await readFile(path.join(ROOT, '.vibe/manifest.json'), 'utf8'));
      vibeVersion = manifest.version || null;
      manifestOk = Boolean(manifest.version && manifest.sourceCommit && manifest.name === 'vibe-engineering');
    } catch {
      manifestOk = false;
    }
  }

  const agentsText = (await exists('AGENTS.md')) ? await readFile(path.join(ROOT, 'AGENTS.md'), 'utf8') : '';
  const houseText = (await exists('.vibe/VIBE_HOUSE_STANDARD.md'))
    ? await readFile(path.join(ROOT, '.vibe/VIBE_HOUSE_STANDARD.md'), 'utf8')
    : '';
  const combinedLaw = `${agentsText}\n${houseText}`;
  const lifecycleOk = VIBE_LIFECYCLE.every((stage) => combinedLaw.includes(stage));
  const releaseAuthorityOk = /SHIP/.test(combinedLaw) && /HOLD/.test(combinedLaw);
  const walkLawInAgents = agentsText.includes('npm run icm:walk') && agentsText.includes('icm/workflows/groundwork');

  const stageFailures = [];
  for (const stage of GROUNDWORK_STAGES) {
    const contractRel = `icm/workflows/groundwork/stages/${stage}/CONTEXT.md`;
    const statusRel = `icm/workflows/groundwork/stages/${stage}/STATUS.json`;
    if (!(await exists(contractRel))) {
      stageFailures.push({ stage, error: `Missing ${contractRel}` });
      continue;
    }
    if (!(await exists(statusRel))) {
      stageFailures.push({ stage, error: `Missing ${statusRel}` });
      continue;
    }
    const content = await readFile(path.join(ROOT, contractRel), 'utf8');
    const missingHeadings = REQUIRED_CONTRACT_HEADINGS.filter((h) => !content.includes(h));
    if (missingHeadings.length > 0) {
      stageFailures.push({ stage, error: `Missing sections: ${missingHeadings.join(', ')}` });
    }
    const approxTokens = Math.ceil(content.length / 4);
    if (approxTokens > MAX_STAGE_TOKENS) {
      stageFailures.push({ stage, error: `Stage contract exceeds ${MAX_STAGE_TOKENS} token budget (${approxTokens})` });
    }
    try {
      const statusJson = JSON.parse(await readFile(path.join(ROOT, statusRel), 'utf8'));
      if (!statusJson.status) {
        stageFailures.push({ stage, error: `STATUS.json missing status field` });
      }
    } catch {
      stageFailures.push({ stage, error: `Invalid JSON in ${statusRel}` });
    }
  }

  const brokenLinks = [];
  const gwRoot = path.join(ROOT, 'icm/workflows/groundwork');
  if (await exists('icm/workflows/groundwork')) {
    const mdFiles = await listMarkdownFiles(gwRoot);
    for (const mdFile of mdFiles) {
      const content = await readFile(mdFile, 'utf8');
      for (const link of extractRelativeLinks(content)) {
        const resolved = path.resolve(path.dirname(mdFile), link);
        try {
          await access(resolved);
        } catch {
          brokenLinks.push({ from: path.relative(ROOT, mdFile), link });
        }
      }
    }
  }

  const ok =
    missingPaths.length === 0 &&
    manifestOk &&
    lifecycleOk &&
    releaseAuthorityOk &&
    walkLawInAgents &&
    stageFailures.length === 0 &&
    brokenLinks.length === 0;

  const result = {
    ok,
    test: 'ujima-vibe-icm-walk',
    vibeVersion,
    checks: {
      requiredPaths: { ok: missingPaths.length === 0, missing: missingPaths },
      vibeManifest: { ok: manifestOk, version: vibeVersion },
      vibeLifecycleInLaw: lifecycleOk,
      releaseAuthorityInLaw: releaseAuthorityOk,
      walkLawInAgents,
      groundworkStages: { ok: stageFailures.length === 0, count: GROUNDWORK_STAGES.length, failures: stageFailures },
      relativeLinks: { ok: brokenLinks.length === 0, broken: brokenLinks },
    },
  };

  console.log(JSON.stringify(result, null, 2));
  if (!ok) process.exitCode = 1;
}

runWalkTest();
