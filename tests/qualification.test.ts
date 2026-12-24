import { describe, expect, it } from 'vitest';
import inventory from '../src/content/inventory.json';
import { inventorySchema } from '../src/lib/inventory';
import { guides, guideSchema } from '../src/lib/guide';
import { knowledge } from '../src/lib/knowledge';
import { createProgressStore } from '../src/lib/progress';

describe('M6A frozen scope', () => {
  it('rejects a case-only route collision and foreign phases', () => {
    const duplicate = structuredClone(inventory);
    duplicate.projects.find(p=>p.id==='OPT-02')!.slug='git';
    expect(inventorySchema.safeParse(duplicate).error?.issues.some(e=>e.message==='Duplicate project slug')).toBe(true);
    expect(inventorySchema.safeParse({...inventory,phase:2}).success).toBe(false);
  });

  it('rejects invalid levels and attempts to insert scoring records', () => {
    const guide = guides.P06!;
    for (const depth of ['L0','L6','L15']) {
      const topics=guide.topics.map((t,i)=>i?t:{...t,depth});
      expect(guideSchema.safeParse({...guide,topics}).error?.issues.some(e=>e.message==='Invalid depth')).toBe(true);
    }
    for(const patch of [{scores:[]},{aliases:{missing:'unavailable'}},{verified:true}])
      expect(guideSchema.safeParse({...guide,...patch}).success).toBe(false);
  });

  it('retains group search aliases as text on existing records and disallows unknown mapping targets', () => {
    for(const g of knowledge) {
      expect(g.aliases.length).toBeGreaterThan(0);
      for(const alias of g.aliases) expect(g.keywords).toContain(alias);
      for(const id of [...g.related,...g.prior])
        expect(knowledge.some(other=>other.id===id)).toBe(true);
    }
  });

  it('preserves a response from a different prompt revision for export only', () => {
    const old=JSON.stringify({schemaVersion:1,source:'self-reported',project:'P03',path:'B',
      contentRevision:1,promptRevision:2,answers:{renderer:'demonstrate'}});
    const neverWrite=()=>{ throw Error('Unexpected write'); };
    const store=createProgressStore(['renderer'],()=>({getItem:()=>old,setItem:neverWrite,removeItem:neverWrite}));
    expect(store.mode).toBe('incompatible');
    expect(store.value.answers).toEqual({});
    expect(store.value.path).toBeNull();
    store.answer('renderer','practice');
    expect(JSON.parse(store.exportJSON())).toMatchObject({preservedData:old,answers:{renderer:'practice'}});
  });
});
