// Read-only plan from canonical profile and mission; no account connection or new truth store.
const fields = [
  ['orgName', 'What is your organization called?'],
  ['mission', 'Who do you help, and how?'],
  ['region', 'Where do you work?'],
  ['legalStatus', 'Are you registered, fiscally sponsored, or still getting started?']
];
function clean(value) {
  if (typeof value !== 'string') return '';
  const s = value.trim().slice(0, 500);
  return /^(unknown|not sure|n\/a|tbd|pending|none)$/i.test(s) ? '' : s;
}

export function buildGroundworkFirstWeek({ profile = {}, objective = '', capacity = '', source = 'canonical_tenant_profile_and_mission' } = {}) {
  const facts = Object.fromEntries(fields.map(([key]) => [key, clean(profile?.[key])]));
  const goal = clean(objective);
  const missing = fields.filter(([key]) => !facts[key]).map(([field, question]) => ({ field, question }));
  if (!goal) missing.push({ field: 'goal', question: 'What would you like to accomplish first?' });
  // Capacity is deliberately not inferred from a profile field that is not canonical.
  const timeBudget = ['30','60','120','240'].includes(capacity) ? Number(capacity) : null;
  const questions = timeBudget ? missing : [...missing, { field: 'capacity', question: 'How much time can you set aside this week?' }];
  const track = /grant|funding|fundrais|donor|sponsor/i.test(goal) ? 'funding'
    : /visibility|media|marketing|website|google/i.test(goal) ? 'visibility' : 'foundation';
  const trackTasks = {
    funding: ['Define a realistic funding goal and criteria for eligible supporters.', 'Draft one case for support; check every claim.'],
    visibility: ['Check public profile eligibility and existing communication channels.', 'Draft one fact-checked story and media brief.'],
    foundation: ['Choose one program and one outcome to work toward.', 'Draft a one-page explanation of the program.']
  };
  return {
    schemaVersion: '1.0.0', status: 'draft', source: source === 'self_reported_preview' ? 'self_reported_preview' : 'canonical_tenant_profile_and_mission',
    independentlyVerified: false, connectionRequired: false, goal, organization: facts.orgName || null,
    track, questions, weeklyMinutes: timeBudget, nextAction: questions[0]?.question || 'Confirm who can approve fundraising and collect the one key document.',
    days: [
      { day: 1, task: 'Confirm the goal, capacity and who can approve commitments.' },
      { day: 2, task: 'Collect existing program facts and proof of legal or fiscal sponsor authority.' },
      { day: 3, task: trackTasks[track][0] },
      { day: 4, task: trackTasks[track][1] },
      { day: 5, task: 'List missing evidence, permissions and source checks.' },
      { day: 6, task: 'Prepare one useful draft for owner review; do not send or publish.' },
      { day: 7, task: 'Review the draft and agree on one next action.' }
    ],
    authority: 'Draft only; no grant eligibility, sponsorship, spending, publication or outreach authority inferred.',
    lead: { optional: true, prompt: 'Would you like a human review of your plan?', consentRequired: true }
  };
}
