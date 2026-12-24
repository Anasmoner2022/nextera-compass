import {describe,it,expect} from 'vitest';
import {checkIds, offRoute, priority, readiness} from '../src/lib/advice';
import {projects,paths} from '../src/lib/inventory';
import {createHistoryStore} from '../src/lib/history';
import {createProgressStore} from '../src/lib/progress';

const phase = { paths, projects:projects.map(p=>({...p,url:'/projects/'+p.slug+'/'})), guidePrompts:{P03:{renderer:'P02',defense:'Defense'}} };
function setup(id:string) {
  const history = createHistoryStore(projects.map(p=>p.id),checkIds);
  const guide = createProgressStore(Object.keys(phase.guidePrompts.P03));
  history.setCurrent(id);
  const finish = () => {history.report(id,'work','done'); history.report(id,'audit','done')};
  return {history,guide,finish,action:()=>priority(phase,guide.value.path,history.value,{P03:guide.value.answers})};
}
describe('Advisory route choices',()=>{
  it('offers either branch after P06 and keeps other reports excluded',()=>{
    const {history,finish,guide,action}=setup('P06');
    finish();
    expect(action().href).toBe('/journey/#compare');
    guide.setPath('A');
    expect(action().href).toContain('net-cat');
    history.setCurrent('P07A');
    history.report('P07A','work','done');
    guide.setPath('B');
    expect(action().href).toContain('current-project');
    history.setCurrent('P06');
    expect(action().href).toContain('tetris-optimizer');
    expect(history.value.reports.P07A?.work).toBe('done');
    expect(offRoute('OPT-12',phase,'A')).toBe(false);
  });
  it('distinguishes the B sequence and gate from A',()=>{
    const {history,finish,guide,action}=setup('P07B');
    finish();
    expect(action().href).toContain('my-ls-1');
    guide.setPath('B');
    expect(action().href).toContain('my-ls-1');
    history.setCurrent('P08B');
    history.report('P08B','work','done');
    expect(action().href).toContain('#report');
    history.report('P08B','audit','done');
    expect(action().title).toContain('gate');
  });
  it('requires all common checks and prioritizes specific gaps over unknowns',()=>{
    const {history,finish,action}=setup('P09');
    finish();
    expect(action().href).toContain('#check-collections');
    history.answer('queue','practice');
    expect(action().href).toContain('check-queue');
    for(const id of checkIds.slice(0,-1)) history.answer(id,'demonstrate');
    expect(readiness('gate',history.value.checks).canSuggestNext).toBe(true);
    expect(action().href).toContain('check-shared-state');
    history.answer('stack','practice');
    expect(readiness('gate',history.value.checks).canSuggestNext).toBe(false);
    expect(action().href).toContain('check-stack');
  });
  it.each(['A','B'] as const)('keeps Forum checks independent of project status on %s',path=>{
    const {history,finish,guide,action}=setup('P10');
    guide.setPath(path);
    finish();
    expect(action().body).toContain('unreported');
    history.answer('shared-state','practice');
    expect(action().body).toContain('Practice');
    history.answer('shared-state','demonstrate');
    expect(action().href).toContain('#buffer');
  });
  it('keeps P03 prerequisite and gaps visible after both reports',()=>{
    const {finish,guide,action}=setup('P03');
    finish();
    expect(action().href).toContain('ask-renderer');
    guide.answer('defense','practice');
    expect(action().href).toContain('ask-defense');
    guide.answer('defense','demonstrate');
    guide.answer('renderer','demonstrate');
    expect(action().href).toContain('stylize');
  });
  it('never uses optional activity to infer a core requirement',()=>{
    const {finish,action}=setup('OPT-12');
    finish();
    expect(action().href).toBe('/journey/');
  });
});
