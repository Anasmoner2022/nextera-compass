// A bookmark for an independent practice task. No grade, result or project answer.
export const PREPARATION_KEY='nextera-compass:preparation:v1';
type LocalData=Pick<Storage,'getItem'|'setItem'|'removeItem'>;
type Mode='saved'|'memory'|'incompatible';
// Change contentRevision before reordering or replacing bookmarked activities.
const version={schemaVersion:1,contentRevision:1,source:'self-reported'} as const;

export function createPreparationStore(
  counts:readonly number[],
  getStorage:()=>LocalData=()=>window.localStorage,
){
  const allowed=new Set(counts.flatMap((n,i)=>Array.from({length:n},(_,j)=>
    'CP'+String(i+1).padStart(2,'0')+'#topic-'+(j+1))));
  const saved=new Set<string>();
  let mode:Mode='saved';
  let snapshot:string|null=null;
  try{
    snapshot=getStorage().getItem(PREPARATION_KEY);
    if(snapshot!==null){
      const v:unknown=JSON.parse(snapshot);
      if (v && typeof v==='object' && Object.keys(v).length===4 &&
          Object.entries(version).every(([key,value])=>v[key as keyof typeof v]===value) &&
          'practice' in v && Array.isArray(v.practice) && new Set(v.practice).size===v.practice.length &&
          v.practice.every(k=>typeof k==='string' && allowed.has(k))) {
        v.practice.forEach(k=>saved.add(k));
      } else mode='incompatible';
    }
  }catch{mode=snapshot===null?'memory':'incompatible'}
  const data=()=>({...version,practice:[...saved]});
  function persist(clear=false){
    try{
      const storage=getStorage();
      const latest=storage.getItem(PREPARATION_KEY);
      if(latest!==snapshot && !(clear && latest===null)) {
        if(mode!=='incompatible')mode='memory';
        return false;
      }
      if(clear){
        storage.removeItem(PREPARATION_KEY);
        snapshot=null;
      } else {
        const raw=JSON.stringify(data());
        storage.setItem(PREPARATION_KEY,raw);
        snapshot=raw;
      }
      mode='saved';
      return true;
    }catch{
      if(mode!=='incompatible')mode='memory';
      return false;
    }
  }
  return {
    get mode(){return mode},
    get size(){return saved.size},
    has:(key:string)=>saved.has(key),
    toggle(key:string){
      if(!allowed.has(key))return;
      if(saved.has(key)) saved.delete(key);
      else saved.add(key);
      if(mode==='saved')persist();
    },
    exportData(){return mode==='incompatible'?{...data(),preservedData:snapshot}:data()},
    reset(){saved.clear();return persist(true)},
  };
}
