import { assess,type Choice,type Request,type Snapshot,type createOptionalStore } from '../lib/optional';
import { byId } from './dom';

export function bindPlanner(preference:ReturnType<typeof createOptionalStore>,refresh:()=>void){
  const form=byId('planning-form') as HTMLFormElement;
  const select=byId('choice') as HTMLSelectElement;
  const campus=byId('campus') as HTMLSelectElement;
  const input=(id:string)=>byId(id) as HTMLInputElement;
  const button=byId('decline');
  const result=byId('decision');
  let state:Snapshot;
  let choice:Choice|undefined;
  function changeItem(id:string){
    form.reset();
    select.value=id;
    const raw=select.selectedOptions[0]?.dataset.choice;
    choice=raw ? JSON.parse(raw) : undefined;
    result.hidden=true;
    byId('item-details').hidden=!choice;
    if(!choice){select.value='';return}
    const ce=choice.id.startsWith('CE-');
    byId('item-cost').textContent=choice.hours.join('–')+' additional hours'+(ce?'':' plus peer review');
    byId('item-prior').textContent=choice.prerequisite;
    byId('item-warning').hidden=choice.compatibility==='Compatible';
    byId('item-warning').textContent=choice.reason;
    byId('choice-link').setAttribute('href',choice.href);
    byId('campus-rule').hidden=ce;
    byId('review-rule').hidden=ce;
    byId('evidence-label').textContent=ce?'I can show the required common and path-specific foundation evidence, including individual transfer and defense.':
      'I can demonstrate the listed prerequisites and required current learning.';
  }
  changeItem(new URLSearchParams(location.search).get('item')??'');
  select.addEventListener('change',()=>{
    changeItem(select.value);
    history.replaceState(null,'',location.pathname+(choice?'?item='+choice.id:''));
  });
  form.addEventListener('input',()=>{result.hidden=true});
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const decision=assess(choice,state,{
      requested:true,declined:preference.declined,
      campus:campus.value as Request['campus'],evidence:input('evidence').checked,
      gaps:input('resolved').checked,protectedTime:input('protected').checked,
      review:input('reserve').checked,spare:input('spare').valueAsNumber,
    });
    result.hidden=false;
    result.dataset.suggest=String(decision.suggest);
    byId('decision-title').textContent=decision.suggest?'Optional suggestion':'Hold off for now';
    byId('decision-message').textContent=decision.message;
    const link=byId('decision-link');
    link.hidden=!decision.href;
    link.setAttribute('href',decision.href??'/journey/');
    link.textContent=decision.label??'';
    result.focus();
  });
  button.addEventListener('click',()=>{
    preference.set(!preference.declined);
    changeItem('');
    history.replaceState(null,'',location.pathname);
    refresh();
    button.focus();
  });
  window.addEventListener('storage',e=>{
    if(!e.key||e.key.startsWith('nextera-compass:'))location.reload();
  });
  return {
    clear:()=>changeItem(''),
    render(next:Snapshot){
      if(state&&state.path!==next.path)changeItem(choice?.id??'');
      state=next;
      result.hidden=true;
      form.hidden=preference.declined;
      const project=state.phase.projects.find(p=>p.id===state.history.current);
      byId('planner-current').textContent=(state.path?'Path '+state.path:'Path not selected')+' · '+(project?project.title:'No current project');
      button.hidden=preference.mode==='incompatible';
      byId('choice-state').textContent=button.hidden?'An earlier preference is unreadable. Suggestions stay off. Export your data before deciding whether to reset it.':preference.declined?'Suggestions are off. You can still browse all options.':'Suggestions appear only when you request a comparison.';
      button.textContent=preference.declined?'Allow comparisons again':'Decline all optional suggestions';
    }
  };
}
