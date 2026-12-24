import approved from '../content/m4/baseline.json';
import scopes from '../content/guide-groups.json';
import { projects } from './inventory';

// Master §§6.1–6.2 and 7. Keep teaching owners and the narrower exam references distinct.
export const domains = approved.domains;
export const groupIds = domains.flatMap(d => Array.from({length:d.count},(_,i)=>d.id+'-'+String(i+1).padStart(2,'0')));
if (domains.length !== 16 || new Set(groupIds).size !== 138 ||
    [scopes,approved.owners].some(source=>Object.keys(source).length!==138 || groupIds.some(id=>!Object.hasOwn(source,id)))) {
  throw new Error('Group lookup and Master domain counts disagree');
}

export function expandRefs(refs:string):string[] {
  const ids = refs.split(', ').flatMap(token=>{
    const match = /^([A-Z]{2}-)(\d\d(?:–\d\d)?(?:\/\d\d(?:–\d\d)?)*)$/.exec(token);
    if (!match) throw new Error('Malformed reference '+token);
    return match[2]!.split('/').flatMap(range=>{
      const [low,high=low] = range.split('–').map(Number);
      if (!low || !high || high<low) throw new Error('Malformed range '+range);
      return Array.from({length:high-low+1},(_,i)=>match[1]+String(i+low).padStart(2,'0'));
    });
  });
  if (new Set(ids).size!==ids.length || ids.some(id=>!groupIds.includes(id))) throw new Error('Invalid group list '+refs);
  return ids;
}

export const syllabus=approved.syllabus.map(s=>({...s,groups:expandRefs(s.refs)}));
const exclusive: Record<string,'A'|'B'> = {
  'NW-06':'A','AL-12':'A','DS-07':'B','AL-10':'B','AL-11':'B','OS-09':'B','OS-10':'B',
};
// Show each side of a mixed group without turning its extension into a common requirement.
const variants:Record<string,[string,'A'|'B',string]> = {
  'PG-04':['Apply values, pointers, aliasing and copying. Understand stack, heap and garbage collection basics.','B','Explore deeper state copies in Tetris Optimizer.'],
  'DS-06':['Understand tree fundamentals at L2.','B','Represent hierarchical data in My LS 1.'],
  'AL-03':['Implement one basic sort. Explain O(n log n) sorting.','B','Apply specialized ordering and filtering to directory listings.'],
  'AL-04':['Explain recursion and the call stack at L2 before Lem-in. Apply recursion by graduation.','B','Use deeper recursive search and tree traversal.'],
  'OS-07':['Understand file descriptors and blocking I/O.','A','Apply deeper socket and resource diagnostics.'],
  'OS-08':['Understand mutexes and channels.','A','Run independent practical experiments with both.'],
  'OS-11':['Understand how programs request operating system services.','B','Use system call wrappers in practice.'],
  'NW-07':['Explain streams and buffers.','A','Apply message delimiters to a stream.'],
  'NW-08':['Explain connection lifecycles.','A','Handle live connections and cleanup.'],
  'NW-10':['Use HTTP clients and browser DevTools. Diagnose DNS and request failures.','A','Diagnose socket behavior.'],
};
const extensions:Record<string,string>={
  'PG-07':'Advanced error wrapping','DS-02':'Implementing a hash table','DS-06':'Binary search trees and heaps',
  'DS-08':'Implementing a linked list','AL-03':'Advanced sorting implementations',
  'AL-09':'Maximum flow, residual graphs and augmenting paths','DM-05':'Induction and contradiction',
  'NW-01':'Advanced subnetting','NW-04':'Awareness of HTTP/2 and HTTP/3','NW-05':'Advanced retries and caching',
  'FE-03':'CSS Grid','FE-07':'Enhanced accessibility study','SD-02':'Multi-stage builds',
  'BE-08':'Session persistence across restarts unless the applicable subject requires it',
  'DB-09':'Advanced index internals',
};
const minimums:Record<string,string>={
  'PG-07':'Check, propagate and explain errors with context.',
  'DS-02':'Use maps. Explain hashing, collisions and load factor.',
  'DS-08':'Understand linked lists.',
  'AL-09':'Compare multiple paths, capacity, conflicts, scheduling and load distribution.',
  'DM-05':'Use bounds, counterexamples and basic correctness arguments.',
  'NW-01':'Explain IPv4 and IPv6 basics, ports, DNS, routing, NAT and binding.',
  'NW-04':'Read raw HTTP/1.1 messages at L2. Apply GET and POST. Understand other methods, status codes, redirects and statelessness.',
  'NW-05':'Use an HTTP client, check contracts, timeouts and status, and handle failures.',
  'FE-03':'Apply Flexbox, responsive design, media queries and viewport tests.',
};
const core=projects.filter(p=>p.role!=='Elective');

export function requirement(id:string) {
  if(!groupIds.includes(id)) throw new Error('Unknown group '+id);
  const owner = approved.owners[id as keyof typeof approved.owners];
  const original = scopes[id as keyof typeof scopes];
  const branch = exclusive[id] ?? null;
  const variant = variants[id];
  const scope = branch ? 'Path '+branch+' only' : variant ? 'Common + Path '+variant[1] : 'Common';
  const domain = domains.find(d=>id.startsWith(d.id+'-'))!;
  const onward=owner.match(/^(P\d\d) onward/);
  const owners=core.filter(p=> {
    if (/^all projects|^all audits|^audits\b|, all projects/.test(owner)) return true;
    if (owner==='team projects') return p.team!=='1';
    if (onward) return p.id>=onward[1]!;
    if (owner==='P01–02') return ['P01','P02'].includes(p.id);
    return owner.split(/[^A-Za-z0-9]+/).includes(p.id);
  });
  const minimum = variant?.[0] ?? minimums[id] ?? original.replaceAll('; ','. ');
  return {id,domain,original,owner,owners,minimum,branch,scope,
    extension:extensions[id],extra:variant ? {path:variant[1],target:variant[2]} : null};
}
