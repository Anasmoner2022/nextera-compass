import { chromium } from '@playwright/test';
import { writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import os from 'node:os';

const root = 'http://127.0.0.1:4321';
const routes = ['/', '/journey/', '/projects/', '/knowledge/', '/checkpoints/', '/career/',
  '/projects/ascii-art-web/', '/projects/forum/', '/checkpoints/CP12/', '/career/options/'];
const browser = await chromium.launch();
const network = { offline:false, latency:150, downloadThroughput:1600000/8, uploadThroughput:750000/8 };
const viewport = {width:390,height:844};
const records = [];
const report = {started:new Date(), chromium:browser.version(), system:[os.platform(),os.release(),os.cpus()[0].model],
  network, viewport, dpr:2, cpuSlowdown:4, records };
try {
  for (let i=1; i<=3; i++) for (const path of routes) {
    const context=await browser.newContext({ viewport, deviceScaleFactor:2, isMobile:true,
      hasTouch:true, serviceWorkers:'block', locale:'en-US' });
    const page=await context.newPage();
    const cdp=await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
    await cdp.send('Network.emulateNetworkConditions',network);
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:report.cpuSlowdown});
    await page.addInitScript(()=>{
      let last=-Infinity, start=-Infinity, sum=0;
      window.metrics = {lcp:null,cls:0};
      new PerformanceObserver(list=>{
        for (const e of list.getEntries()) {
          window.metrics.lcp=e.startTime;
          window.metrics.element=e.element?.tagName;
        }
      }).observe({type:'largest-contentful-paint',buffered:true});
      new PerformanceObserver(list=>{
        for (const e of list.getEntries()) {
          if (e.hadRecentInput) continue;
          if (e.startTime-last>=1000||e.startTime-start>=5000) {
            start=e.startTime;
            sum=0;
          }
          last=e.startTime;
          sum+=e.value;
          window.metrics.cls=Math.max(window.metrics.cls,sum);
        }
      }).observe({type:'layout-shift',buffered:true});
    });
    const response=await page.goto(root+path,{waitUntil:'load'});
    if (response.status()!==200) throw Error(path);
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(1200);
    const metrics=await page.evaluate(()=>{
      const scripts=performance.getEntriesByType('resource').filter(r=>new URL(r.name).pathname.endsWith('.js'))
        .map(r=>[new URL(r.name).pathname,r.encodedBodySize]);
      const inline=[...document.scripts].filter(s=>!s.src&&(!s.type||['module','text/javascript'].includes(s.type))).map(s=>s.textContent).join('\n');
      return {...window.metrics,scripts,inline,htmlBytes:performance.getEntriesByType('navigation')[0].encodedBodySize};
    });
    if(!metrics.lcp||!metrics.scripts.length||metrics.scripts.some(([,bytes])=>!bytes)) throw Error(JSON.stringify(metrics));
    const {inline,...row}=metrics;
    row.jsBytes=metrics.scripts.reduce((total,[,bytes])=>total+bytes,inline?gzipSync(inline).length:0);
    if (path==='/projects/') {
      row.filterMs=await page.evaluate(async()=>{
        const input=document.querySelector('#query');
        if(document.querySelectorAll('li[data-item]:not([hidden])').length!==29)throw Error('Incomplete inventory');
        input.focus();
        const start=performance.now();
        input.value='P03';
        input.dispatchEvent(new InputEvent('input',{bubbles:true}));
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        const elapsed=performance.now()-start;
        if (document.querySelectorAll('li[data-item]:not([hidden])').length!==1)throw Error('Wrong P03 results');
        return elapsed;
      });
    }
    records.push({trial:i,path,encoding:response.headers()['content-encoding'],...row});
    console.log(i,path,row.lcp,row.cls,row.jsBytes,row.filterMs??'');
    await context.close();
  }
  const median = array=>array.sort((a,b)=>a-b)[1];
  report.medians=routes.map(path=>{
    const rows=records.filter(rec=>rec.path===path);
    const metrics=['lcp','cls','jsBytes',...(path==='/projects/'?['filterMs']:[])];
    const result=Object.fromEntries(metrics.map(m=>[m,median(rows.map(row=>row[m]))]));
    return {path,...result,withinBudget:result.lcp<=2500&&result.cls<=0.1&&result.jsBytes<=100000&&(result.filterMs??0)<=200};
  });
  console.table(report.medians);
  if (report.medians.some(row=>!row.withinBudget)) process.exitCode=1;
} finally {
  await browser.close();
  writeFileSync('review/m6a/performance.json',JSON.stringify({...report,ended:new Date()},null,2)+'\n');
}
