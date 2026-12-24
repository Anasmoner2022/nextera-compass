import { byId,all } from './dom';
const form=byId('find') as HTMLFormElement;
const fields=all<HTMLInputElement|HTMLSelectElement>('#find input,#find select');
const clean=(term:string)=>term.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
const rows=all<HTMLLIElement>('#group-results li').map(el=>({el,search:clean(el.dataset.search!)}));
const input=byId('knowledge-query') as HTMLInputElement;
const clear=byId('clear-knowledge');
function render(){
  const filter=new URLSearchParams();
  for(const field of fields) if(field.value.trim())filter.set(field.name,field.value.trim());
  const q=clean(input.value).split(/\s+/);
  const code=clean(input.value).match(/^([a-z]{2}) ?(\d\d)$/);
  const domain=filter.get('domain'), scope=filter.get('scope'),project=filter.get('project');
  let count=0;
  const active=!!filter.size;
  for(const {el,search} of rows){
    const d=el.dataset;
    const inScope=!scope || (scope==='recommended'?d.extension==='yes':scope==='common'?!d.branch:d.branch===scope||d.extra===scope);
    const match=(!domain||domain===d.domain)&&inScope&&(!project||d.projects!.split(' ').includes(project))&&(code ? search.split(' ').includes(code[1]!+code[2]!) : q.every(w=>search.includes(w)));
    el.hidden=!match;
    if(match)count++;
  }
  byId('domains').hidden=active;
  byId('group-results').hidden=!active || !count;
  byId('no-groups').hidden=!!count;
  byId('found-heading').textContent=active?'Matching groups':'Browse by domain';
  byId('found-count').textContent=active?count+(count===1?' group':' groups'):'16 domains · 138 groups';
  clear.hidden=!active;
  history.replaceState(null,'',location.pathname+(active?'?'+filter:''));
}
function load(){
  const params=new URLSearchParams(location.search);
  for(const field of fields)field.value=params.get(field.name)??'';
  render();
}
form.addEventListener('input',render);
form.addEventListener('submit',e=>{
  e.preventDefault();
  render();
  document.querySelector<HTMLElement>('#group-results:not([hidden]) li:not([hidden]) a, #domains:not([hidden]) a')?.focus();
});
clear.addEventListener('click',()=>{form.reset();render();input.focus()});
window.addEventListener('popstate',load);
load();
