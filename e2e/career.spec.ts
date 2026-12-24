import { expect,test,type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { checkIds } from '../src/lib/advice';
import { OPTIONAL_KEY } from '../src/lib/optional';
import { HISTORY_KEY } from '../src/lib/history';
import { PROGRESS_KEY } from '../src/lib/progress';
import inventory from '../src/content/inventory.json' with {type:'json'};

const option=(id:string)=>'/career/options/?item='+id;
async function attest(page:Page,spare:string,ce=false){
  if(!ce)await page.locator('#campus').selectOption('confirmed');
  for(const key of ['evidence','resolved','protected',...ce?[]:['reserve']])
    await page.locator('#'+key).check();
  await page.locator('#spare').fill(spare);
}
async function compare(page:Page,positive=false){
  await page.locator('#planning-form button[type=submit]').click();
  await expect(page.locator('#decision')).toBeVisible();
  await expect(page.locator('#decision')).toHaveAttribute('data-suggest',String(positive));
}
test('mobile browsing, role profiles, extensions and keyboard search need no reports',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.goto('/');
  await page.getByRole('button',{name:'Open menu'}).click();
  await page.locator('#menu a[href="/career/"]').click();
  await expect(page.locator('.role-card')).toHaveCount(2);
  await expect(page.locator('.other-roles a')).toHaveCount(6);
  await expect(page.locator('.extension-list a')).toHaveCount(6);
  await expect(page.locator('.upgrade')).toHaveCount(11);
  await page.locator('.role-card').first().click();
  await expect(page.locator('h1')).toContainText('Backend');
  // Wait for hydration of the keyboard listener after navigating from Career.
  await expect(page.locator('body')).toHaveClass(/enhanced/);
  await page.keyboard.press('Control+k');
  await expect(page.locator('#search input')).toBeFocused();
  await page.locator('#search input').fill('CE-05');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/career\/CE-05\/$/);
  await expect(page.locator('#ai')).toContainText('No AI during checkpoints');
  await expect(page.locator('#ai a')).toHaveCount(9);
  await expect(page.locator('.cp-rules')).toContainText('12–18');
  expect(await page.evaluate(()=>localStorage.length)).toBe(0);
  await page.locator('main a[href="/knowledge/AI-08/"]').first().click();
  await page.locator('#optional a[href="/career/CE-05/"]').click();
  await page.locator('main a[href*="options/?"]').first().click();
  await expect(page.locator('#choice')).toHaveValue('CE-05');
  await expect(page.locator('#decision')).toBeHidden();
  await attest(page,'50',true);
  await compare(page);
});

test('elective evidence is editable and saved separately from core reports',async({page})=>{
  await page.goto('/projects/ascii-art-web/');
  await page.locator('#ask-defense').getByLabel('Can demonstrate').check();
  const record=()=>page.evaluate(k=>localStorage.getItem(k),PROGRESS_KEY);
  const old=await record();
  await page.goto('/knowledge/?project=OPT-02');
  await page.locator('#group-results a[href="/knowledge/DS-03/"]').click();
  await page.locator('#optional a[href="/projects/push-swap/"]').click();
  await expect(page.locator('#official a')).toHaveCount(2);
  await expect(page.locator('.cp-rules')).toContainText('01Edu · Open');
  const field=page.locator('#ask-review');
  await field.getByLabel('Need practice').check();
  await page.reload();
  await expect(field.getByLabel('Need practice')).toBeChecked();
  await field.getByRole('link').click();
  await expect(page.locator('#readings')).toBeInViewport();
  await field.getByLabel('Can demonstrate').check();
  await field.locator('button').click();
  await expect(field.getByLabel('Need practice')).toBeChecked();
  expect(await record()).toBe(old);
  await page.goto('/');
  await expect(page.locator('#gaps')).toBeHidden();
  await expect(page.locator('#reports')).toContainText('OPT-02');
});

test('current P01 evidence, variable review time, JS conflicts, reversible decline and export',async({page})=>{
  await page.goto('/projects/go-reloaded/');
  await page.locator('.project-pin').click();
  await page.locator('#work').selectOption('done');
  for(const radio of await page.locator('[data-prompt] input[value=demonstrate]').all())await radio.check();
  await page.goto(option('OPT-01'));
  await attest(page,'20');
  await compare(page);
  await expect(page.locator('#decision')).toContainText('audit');
  await page.goto('/projects/go-reloaded/#report');
  await page.locator('#audit').selectOption('done');
  await page.goto(option('OPT-01'));
  await attest(page,'19');
  await compare(page);
  await expect(page.locator('#decision')).toContainText('fall short');
  await page.locator('#spare').fill('20');
  await page.locator('#reserve').uncheck();
  await compare(page);
  await expect(page.locator('#decision')).toContainText('separate time');
  await page.locator('#reserve').check();
  await compare(page,true);
  await page.locator('#campus').selectOption('js');
  await expect(page.locator('#decision')).toBeHidden();
  await compare(page);
  await expect(page.locator('#decision')).toContainText('Defer until after the JavaScript piscine');
  const before=await page.evaluate(k=>localStorage.getItem(k),HISTORY_KEY);
  await page.locator('#decline').click();
  await page.reload();
  await expect(page.locator('#planning-form')).toBeHidden();
  await expect(page.locator('#choice-state')).toContainText('off');
  expect(await page.evaluate(k=>localStorage.getItem(k),HISTORY_KEY)).toBe(before);
  await page.goto('/projects/Git/');
  await expect(page.locator('#practice')).toBeVisible();
  await page.locator('#ask-review').getByLabel('Need practice').check();
  await page.locator('.sidebar .nav-foot button').click();
  const [download]=await Promise.all([page.waitForEvent('download'),page.locator('#export').click()]);
  let json='';
  for await(const chunk of await download.createReadStream())json+=chunk.toString();
  expect(JSON.parse(json)).toMatchObject({optional:{declined:true},electives:{'OPT-01':{answers:{review:'practice'}}}});
  await page.keyboard.press('Escape');
  await page.goto(option('CE-04'));
  await page.locator('#decline').click();
  await expect(page.locator('#choice')).toHaveValue('');
  expect(await page.evaluate(k=>localStorage.getItem(k),OPTIONAL_KEY)).toBeNull();
  await page.locator('#decline').click();
  await page.locator('.sidebar .nav-foot button').click();
  await page.locator('#reset').click();
  await page.locator('#delete-data').click();
  await expect(page.locator('#choice')).toBeVisible();
  expect(await page.evaluate(()=>localStorage.length)).toBe(0);
});

test('synthetic private Forum evidence supports a requested comparison on one path only',async({page})=>{
  await page.goto('/');
  await page.evaluate(({key,checks,route})=>{
    const phase=JSON.parse(document.querySelector('#phase-data')!.textContent!);
    const revision={source:'self-reported',schemaVersion:1,contentRevision:1,promptRevision:1};
    const reports=Object.fromEntries(route.map(id=>[id,{work:'done',audit:'done'}]));
    localStorage.setItem(key,JSON.stringify({...revision,current:'P10',week:null,reports,
      checks:Object.fromEntries(checks.map(c=>[c,'demonstrate']))}));
    for(const project of route){
      const answers=Object.fromEntries(Object.keys(phase.guidePrompts[project]).map(k=>[k,'demonstrate']));
      localStorage.setItem('nextera-compass:'+project.toLowerCase()+':v1',JSON.stringify({...revision,project,path:project==='P03'?'A':null,answers}));
    }
  },{key:HISTORY_KEY,checks:checkIds,route:inventory.paths.A});
  await page.goto(option('CE-02'));
  await attest(page,'16',true);
  await compare(page,true);
  await page.locator('.sidebar .path-picker').click();
  await page.getByRole('radio',{name:'Path B'}).check();
  await page.locator('#journey').getByText('Done').click();
  await expect(page.locator('#decision')).toBeHidden();
  await expect(page.locator('#evidence')).not.toBeChecked();
  await attest(page,'16',true);
  await compare(page);
  await expect(page.locator('#decision')).toContainText('P07B');
  for(const id of ['OPT-11','OPT-13','OPT-16']){
    await page.locator('#choice').selectOption(id);
    await expect(page.locator('#item-warning')).toBeVisible();
    await attest(page,'90');
    await compare(page);
    await page.locator('#decision-link').click();
    await expect(page.locator('#official')).toBeInViewport();
    await page.goto(option(id));
  }
});

test('blocked storage leaves browsing available and suppresses suggestions',async({page})=>{
  await page.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('disabled')}}));
  await page.goto(option('OPT-01'));
  await attest(page,'40');
  await compare(page);
  await expect(page.locator('#decision')).toContainText('unavailable');
  await page.locator('#choice-link').click();
  await expect(page.locator('h1')).toHaveText('Git');
});

for(const [width,urls] of [[1440,['/career/','/career/backend-internship/','/projects/atm-management-system/']],
  [390,['/career/CE-05/',option('OPT-01'),'/projects/groupie-tracker-search-bar/']]] as const){
  test('career and elective automated accessibility at '+width,async({page})=>{
    test.setTimeout(100_000);
    const errors:string[]=[];
    page.on('pageerror',err=>errors.push(err.message));
    for(const url of urls){
      await page.setViewportSize({width,height:850});
      await page.goto(url);
      await expect(page.locator('body')).toHaveClass(/enhanced/);
      if(url.includes('/options/'))await compare(page);
      if(url.includes('/projects/'))await page.locator('#ask-review').getByLabel('Need practice').check();
      const scan=await new AxeBuilder({page}).analyze();
      expect.soft(scan.violations.map(v=>[url,v.id,v.nodes[0]?.target,v.nodes[0]?.failureSummary])).toEqual([]);
      await page.setViewportSize({width:320,height:780});
      expect.soft(await page.evaluate(()=>document.documentElement.scrollWidth),url).toBeLessThanOrEqual(320);
    }
    expect(errors).toEqual([]);
  });
}
