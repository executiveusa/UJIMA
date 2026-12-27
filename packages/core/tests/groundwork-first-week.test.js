import { describe, expect, it } from 'vitest';
import { buildGroundworkFirstWeek } from '../src/groundwork-first-week.js';
describe('Groundwork first-week preview', () => {
  it('asks only for missing canonical facts plus capacity', () => {
    const plan = buildGroundworkFirstWeek({profile:{orgName:'Example',region:'WA',mission:'Mentor youth',legalStatus:'unknown'},objective:'Find grants'});
    expect(plan.track).toBe('funding');
    expect(plan.questions.map(q=>q.field)).toEqual(['legalStatus','capacity']);
    expect(plan.days).toHaveLength(7);
    expect(plan.independentlyVerified).toBe(false);
    expect(plan.connectionRequired).toBe(false);
    expect(plan.lead.consentRequired).toBe(true);
  });
  it('does not expose unrelated fields or infer legal approval', () => {
    const plan = buildGroundworkFirstWeek({profile:{apiKey:'SECRET',legalStatus:{secret:'SECRET'},orgName:'Example'},objective:'Improve media'});
    expect(plan.track).toBe('visibility');
    expect(plan.questions.map(q=>q.field)).toContain('legalStatus');
    expect(JSON.stringify(plan)).not.toContain('SECRET');
    expect(plan.authority).toContain('no grant eligibility');
  });
  it('accepts a self-reported preview and explicit capacity without claiming verification', () => {
    const plan = buildGroundworkFirstWeek({profile:{orgName:'Garden',mission:'Feed neighbors',region:'Seattle',legalStatus:'fiscally sponsored'},objective:'Find funding',capacity:'60',source:'self_reported_preview'});
    expect(plan.source).toBe('self_reported_preview');
    expect(plan.weeklyMinutes).toBe(60);
    expect(plan.questions).toEqual([]);
    expect(plan.independentlyVerified).toBe(false);
    expect(plan.authority).toContain('no grant eligibility');
  });
  it('handles empty profiles without fabricating defaults', () => {
    const plan = buildGroundworkFirstWeek();
    expect(plan.organization).toBeNull();
    expect(plan.track).toBe('foundation');
    expect(plan.questions.map(q=>q.field)).toEqual(['orgName','mission','region','legalStatus','goal','capacity']);
  });
});
