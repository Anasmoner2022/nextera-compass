import { catalogMatch, type Filters } from '../lib/filter';
import { byId,all } from './dom';
import type { CatalogItem } from '../lib/catalog';

const form = byId('catalog-filters') as HTMLFormElement;
const more = byId('more-filters') as HTMLDetailsElement;
const rows = all('li[data-item]').map(el => ({el, item:JSON.parse(el.dataset.item!) as CatalogItem}));
const controls = all<HTMLInputElement|HTMLSelectElement>('#catalog-filters [name]');
function apply(updateUrl=true) {
  const filters:Filters = Object.fromEntries(controls.filter(c=>c.value).map(c=>[c.name,c.value]));
  let count = 0;
  for (const {el,item} of rows) {
    el.hidden = !catalogMatch(item,filters);
    if (!el.hidden) count++;
  }
  byId('catalog-count').textContent = count === rows.length ? count+' projects' : count+' of '+rows.length+' projects';
  byId('empty').hidden = count !== 0;
  const n=controls.filter(c=>more.contains(c) && c.value).length;
  more.querySelector('summary span')!.textContent = 'More filters'+(n ? ' ('+n+')' : '');
  if (updateUrl) {
    const url = new URL(location.href);
    url.search = new URLSearchParams(filters).toString();
    history.replaceState(history.state,'',url);
  }
}
function restore() {
  const params=new URLSearchParams(location.search);
  for(const c of controls) {
    c.value=params.get(c.name)??'';
    if (!c.value) c.value='';
    if (more.contains(c) && c.value) more.open=true;
  }
  apply(false);
}
form.addEventListener('submit',e=>{e.preventDefault();apply()});
form.addEventListener('input',()=>apply());
byId('clear-filters').addEventListener('click',()=>{
  form.reset();
  apply();
  byId('query').focus();
});
window.addEventListener('popstate',restore);
restore();
