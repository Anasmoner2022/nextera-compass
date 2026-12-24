import {chromium,expect} from '@playwright/test';
import {readFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';

// Never modify dist or a real profile. Replay the prior archive at the exact
// same origin in this disposable context only, then return to the local RC.
const base='http://127.0.0.1:4321';
const archive='review/m6a/M5-accepted.zip';
const manifest=JSON.parse(readFileSync('review/m6a/manifest.json','utf8'));
expect(createHash('sha256').update(readFileSync(archive)).digest('hex')).toBe(manifest.rollbackSha256);
const archived=JSON.parse(execFileSync('python',['-c',`
import zipfile,sys,json,base64
z=zipfile.ZipFile(sys.argv[1])
print(json.dumps({p[4:]:base64.b64encode(z.read(p)).decode() for p in z.namelist()
 if p.startswith('dist/') and (not p.endswith('html') or p in [
 'dist/projects/ascii-art-web/index.html','dist/projects/push-swap/index.html',
 'dist/career/options/index.html','dist/checkpoints/CP12/index.html','dist/journey/index.html'])}))
`,archive],{encoding:'utf8',maxBuffer:8*1024*1024}));
const browser=await chromium.launch();
const page=await browser.newPage({reducedMotion:'reduce'});
const go=async path=>{
  const response=await page.goto(base+path);
  expect(response.status()).toBe(200);
  await expect(page.locator('body')).toHaveClass(/enhanced/);
  await expect(page.locator('#storage-warning')).toBeHidden();
};
const dump=()=>page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).sort()));
const field=page.locator('#ask-renderer').getByLabel('Need practice');
const mark=page.locator('#topic-1 [data-save-practice]');
async function verify(){
  await go('/journey/');
  await expect(page.locator('[data-route-choice][value=B]')).toBeChecked();
  await go('/projects/ascii-art-web/');
  await expect(field).toBeChecked();
  await expect(page.locator('#work')).toHaveValue('working');
  await go('/projects/push-swap/');
  await expect(page.locator('#ask-review').getByLabel('Need practice')).toBeChecked();
  await go('/checkpoints/CP12/');
  await expect(mark).toHaveAttribute('aria-pressed','true');
  await go('/career/options/');
  await expect(page.locator('#planning-form')).toBeHidden();
  await expect(page.locator('#decline')).toContainText('Allow comparisons');
}
try {
  await go('/journey/');
  await page.locator('[data-route-choice][value=B]').check();
  await go('/projects/ascii-art-web/');
  await field.check();
  await page.locator('#work').selectOption('working');
  await go('/projects/push-swap/');
  await page.locator('#ask-review').getByLabel('Need practice').check();
  await go('/checkpoints/CP12/');
  await mark.click();
  await go('/career/options/');
  await page.locator('#decline').click();
  const before=await dump();
  expect(Object.keys(before)).toHaveLength(5);
  const types={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',woff2:'font/woff2',svg:'image/svg+xml'};
  let replayed=0;
  await page.route(base+'/**',route=>{
    const path=new URL(route.request().url()).pathname.replace(/\/$/,'/index.html');
    if(!archived[path])throw Error(path);
    replayed++;
    return route.fulfill({body:Buffer.from(archived[path],'base64'),contentType:types[path.split('.').pop()]});
  });
  await verify();
  expect(await dump()).toEqual(before);
  console.log('M5 served from the checked rollback archive.',replayed,'responses. Five keys unchanged.');
  await page.unroute(base+'/**');
  await verify();
  expect(await dump()).toEqual(before);
  console.log('Returned to',manifest.buildId,'with byte-identical synthetic state in Chromium',browser.version());
} finally {await browser.close()}
