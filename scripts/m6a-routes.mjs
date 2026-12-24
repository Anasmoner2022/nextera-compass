import {chromium} from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const base='http://127.0.0.1:4321';
const pages=fs.readdirSync('dist',{recursive:true}).filter(name=>name.endsWith('index.html')).sort()
  .map(file=>['/'+file.split(path.sep).join('/').replace('index.html',''),file]);
const ids=new Map(),links=[],bad=[],records=[],external=new Set();
const browser=await chromium.launch();
const ctx=await browser.newContext({viewport:{width:320,height:780},reducedMotion:'reduce',serviceWorkers:'block'});
const p=await ctx.newPage();
const requests=new Set();
let current;
p.on('pageerror',e=>bad.push([current,e.message]));
p.on('request',r=>{
  const url=new URL(r.url());
  requests.add(r.url());
  if (url.origin!==base||url.search||r.method()!=='GET') bad.push([current,'unexpected request',r.url()]);
});
p.on('response',r=>{if(r.status()>=400)bad.push([current,'response',r.url(),r.status()])});
p.on('requestfailed',r=>bad.push([current,'failed request',r.url()]));
try {
 if(pages.length!==222)bad.push(['route count',pages.length]);
 for(const [url,file] of pages){
   current=url;
   const resp=await p.goto(base+url);
   if(resp.status()!==200 || !(await resp.body()).equals(fs.readFileSync(path.join('dist',file))))bad.push([url,'bytes differ']);
   await p.waitForSelector('body.enhanced');
   const result=await p.evaluate(async()=>{
     await document.fonts.ready;
     const main=document.querySelector('main');
     const ids=[...document.querySelectorAll('[id]')].map(el=>el.id);
     const hrefs=[...document.querySelectorAll('a')].map(el=>[el.getAttribute('href'),el.rel]);
     const width=document.documentElement.scrollWidth;
     document.querySelectorAll('main details').forEach(d=>d.open=true);
     return {ids,hrefs,width,expanded:document.documentElement.scrollWidth,
       lang:document.documentElement.lang,headers:main.querySelectorAll('h1').length,
       preview:/draft|group-level preview/i.test(main.innerText),saves:localStorage.length,
       referrer:document.querySelector('meta[name=referrer]')?.content,
       score:/\d+\s*%/.test(main.innerText)};
   });
   const {ids:keys,hrefs,...metrics}=result;
   ids.set(url,new Set(keys));
   if(keys.length!==new Set(keys).size)bad.push([url,'duplicate ID']);
   if(metrics.width>320||metrics.expanded>320||metrics.headers!==1||metrics.lang!=='en'||metrics.saves||metrics.score||metrics.referrer!=='no-referrer')bad.push([url,metrics]);
   if(!metrics.preview&&!['/','/journey/','/projects/'].includes(url))bad.push([url,'preview label']);
   for (const [href,rel] of hrefs) {
     if(!href){bad.push([url,'empty href']);continue}
     if(href.startsWith('https://')) {
       external.add(href);
       if(!rel.includes('noreferrer')||!rel.includes('noopener'))bad.push([url,'external rel',href]);
     } else links.push([url,href]);
   }
   records.push({url,internal:hrefs.filter(([s])=>s?.startsWith('https:')===false).length,...metrics});
   if(records.length%50===0)console.log('Visited',records.length);
 }
 for(const [url,href] of links){
   const target=new URL(href,base+url);
   if(target.origin!==base||!ids.has(target.pathname)||target.hash&&!ids.get(target.pathname).has(decodeURIComponent(target.hash.slice(1))))bad.push([url,href]);
 }
} finally {
 await browser.close();
 const summary={browser:browser.version(),pages:records.length,internal:links.length,external:external.size,
   previewText:records.filter(r=>r.preview).length,uniqueRequests:requests.size,issues:bad.length};
 console.log(summary,bad.slice(0,6));
 fs.writeFileSync('review/m6a/routes.json',JSON.stringify({summary,bad,records,requests:[...requests].sort()},null,2)+'\n');
}
if(bad.length)process.exitCode=1;
