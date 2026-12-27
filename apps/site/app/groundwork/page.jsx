'use client';
import { useEffect, useRef, useState } from 'react';
import { buildGroundworkFirstWeek } from '@asc3nd/core/groundwork-first-week';
import styles from './groundwork.module.css';

const initial = { orgName:'', mission:'', region:'', legalStatus:'unknown', objective:'', capacity:'' };
export default function GroundworkPreview() {
  const [form,setForm] = useState(initial);
  const [plan,setPlan] = useState(null);
  const result = useRef(null);
  useEffect(()=>{ if(plan) result.current?.focus(); },[plan]);
  function update(key,value) { setForm(previous => ({...previous,[key]:value})); }
  function build(event) {
    event.preventDefault();
    setPlan(buildGroundworkFirstWeek({profile:form,objective:form.objective,capacity:form.capacity,source:'self_reported_preview'}));
  }
  function download() {
    const body = ['Groundwork — your first week', 'Draft based on your answers, not verified eligibility.', plan.organization || 'Organization not provided', plan.goal, plan.weeklyMinutes ? 'Available minutes this week: '+plan.weeklyMinutes : 'Time budget: not set', 'Next: '+plan.nextAction, ...plan.days.map(d=>'Day '+d.day+': '+d.task), plan.authority].join('\n');
    const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));
    const link=document.createElement('a'); link.href=url;link.download='groundwork-first-week.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  return <main className={styles.page}>
    <a className={styles.skip} href="#intake">Skip to questions</a>
    <header className={styles.header}><a href="/" aria-label="Ujima home">UJIMA<span> / Groundwork</span></a><a href="/login">Sign in</a></header>
    <section className={styles.hero} aria-labelledby="heading">
      <div><p className={styles.eyebrow}>Groundwork by Ujima</p><h1 id="heading">Good work.<br/>A clear next step.</h1><p>Tell us what you're working on. Get a seven-day action plan for your nonprofit or community project, right here. No account needed.</p><a className={styles.start} href="#intake">Start my plan ↓</a></div>
      <div className={styles.typeArt} aria-hidden="true"><span>START</span><span>WHERE</span><span>YOU ARE.</span></div>
    </section>
    <section id="intake" className={styles.intake} aria-labelledby="intake-heading">
      <div><h2 id="intake-heading">Six short questions.</h2><p>It's fine if you're just getting started. Leave unknown facts blank. Don't include private donor or participant information.</p><p>Your answers stay in this page during this preview. Nothing is saved or sent by the form.</p></div>
      <form onSubmit={build} className={styles.form}>
        <label>Organization or project name<input maxLength={120} value={form.orgName} onChange={e=>update('orgName',e.target.value)} placeholder="e.g. Community garden"/></label>
        <label>Who do you help, and how?<textarea rows={3} maxLength={500} value={form.mission} onChange={e=>update('mission',e.target.value)} placeholder="A sentence about your mission"/></label>
        <label>Where do you work?<input maxLength={120} value={form.region} onChange={e=>update('region',e.target.value)} placeholder="City, region or country"/></label>
        <label>How is your project set up?<select value={form.legalStatus} onChange={e=>update('legalStatus',e.target.value)}><option value="unknown">Not sure yet</option><option value="registered">Registered nonprofit (self-reported)</option><option value="fiscally sponsored">Fiscally sponsored project (self-reported)</option><option value="getting started">Getting started / not registered</option></select></label>
        <label>What do you need help with first?<select required value={form.objective} onChange={e=>update('objective',e.target.value)}><option value="">Choose a goal</option><option value="Find funding and grants">Find funding or grants</option><option value="Grow donor support">Grow donor support</option><option value="Improve visibility and marketing">Get the word out</option><option value="Get organized and ready">Get organized</option></select></label>
        <label>Time available this week<select value={form.capacity} onChange={e=>update('capacity',e.target.value)}><option value="">Not sure</option><option value="30">30 minutes</option><option value="60">1 hour</option><option value="120">2 hours</option><option value="240">4 hours</option></select></label>
        <button type="submit">Build my free plan</button>
      </form>
    </section>
    {plan && <section className={styles.result} tabIndex={-1} ref={result} aria-labelledby="result-title">
      <p className={styles.eyebrow}>Your first week · Draft</p><h2 id="result-title">{plan.organization || 'Your project'}</h2><p>{plan.goal}{plan.weeklyMinutes ? ' · '+plan.weeklyMinutes+' minutes available this week':''}</p>
      <div className={styles.next}><strong>Start here</strong><p>{plan.nextAction}</p></div>
      {plan.weeklyMinutes && <p>Use these as prompts, not seven mandatory appointments. Do what fits your time.</p>}
      <ol>{plan.days.map(d=><li key={d.day}><span>Day {d.day}</span><strong>{d.task}</strong></li>)}</ol>
      <p>{plan.authority}</p><button type="button" onClick={download}>Save my plan (.txt)</button>
    </section>}
    <footer className={styles.footer}><a href="/">Ujima</a><span>Collective work. Shared responsibility.</span></footer>
  </main>;
}
