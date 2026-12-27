import { test, expect } from '@playwright/test';
test('public landing page renders and links to free Groundwork plan', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', {name:'Get my free Groundwork plan'})).toBeVisible();
});
test('public Groundwork preview does not require login or transmit form data', async ({page})=>{
  await page.goto('/groundwork');
  const traffic=[];
  page.on('request',r=>{if(r.method()==='POST')traffic.push(r.url())});
  await page.getByLabel('Organization or project name').fill('Example garden');
  await page.getByLabel('What do you need help with first?').selectOption('Find funding and grants');
  await page.getByLabel('Time available this week').selectOption('60');
  await page.getByRole('button',{name:'Build my free plan'}).click();
  await expect(page.getByRole('heading',{name:'Example garden'})).toBeVisible();
  await expect(page.getByText('Day 7',{exact:true})).toBeVisible();
  await expect(page.getByRole('button',{name:'Save my plan (.txt)'})).toBeVisible();
  expect(traffic).toEqual([]);
  await page.setViewportSize({width:375,height:812});
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
