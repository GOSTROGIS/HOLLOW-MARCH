// Writes docs/QUEST-MAP.md: the quest dependency diagrams, built from the live
// quest catalogue so the document never drifts from the game.
// Run: node tools/narrative/quest-map-doc.mjs
import {writeFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {storyQuests} from '../../site/fight/quests/story.mjs';
import {sideQuests,regionsOrder} from '../../site/fight/quests/side.mjs';

const out=fileURLToPath(new URL('../../docs/QUEST-MAP.md',import.meta.url));
const story=storyQuests(), side=sideQuests();
const byId=new Map([...story,...side].map(q=>[q.id,q]));

const label=s=>String(s).replace(/"/g,'\'').replace(/[[\]{}<>|#]/g,' ');
const nodeId=(()=>{const m=new Map();return id=>{if(!m.has(id))m.set(id,'n'+m.size);return m.get(id);};})();
const parentsOf=q=>[...(q.requires||[]),...(q.any||[])];

// Story routes, grouped by act.
const routes=new Map();
for(const q of story){
  if(!routes.has(q.route))routes.set(q.route,{act:q.act,region:q.region,quests:[]});
  routes.get(q.route).quests.push(q);
}
const routeTitle=r=>routes.get(r).quests[0].title;
const routeOf=id=>{const q=byId.get(id);if(q?.kind==='story')return q.route;const m=/^story:([^:]+)$/.exec(id);return m&&routes.has(m[1])?m[1]:null;};
const routeEdges=new Set();
for(const q of story)for(const p of parentsOf(q)){const r=routeOf(p);if(r&&r!==q.route)routeEdges.add(r+'\u0000'+q.route);}
const acts=[...new Set(story.map(q=>q.act))].sort();

let md=`# Quest map

How the quests of Hollow March depend on each other. This file is generated from the quest catalogue by \`tools/narrative/quest-map-doc.mjs\`; run it again after adding quests. The same graph is drawn in game on the Quest map tab of the quest book.

Story quests are grouped into routes, and routes into five acts. A route opens when the routes it hangs from are done (an arrow means "finish this first"). Rounded boxes are routes or quests from earlier in the map. Side quests hang from a story quest or from an earlier side quest, and every side quest can be finished in one run by any character.

## The story, route by route
`;
for(const act of acts){
  const inAct=[...routes].filter(([,v])=>v.act===act).map(([k])=>k);
  const incoming=new Set();
  const lines=[];
  for(const e of routeEdges){
    const [a,b]=e.split('\u0000');
    if(!inAct.includes(b))continue;
    if(!inAct.includes(a))incoming.add(a);
    lines.push(`  ${nodeId('r:'+a)} --> ${nodeId('r:'+b)}`);
  }
  md+=`\n### ${act.replace('act-','Act ')}\n\n\`\`\`mermaid\nflowchart LR\n`;
  for(const r of incoming)md+=`  ${nodeId('r:'+r)}(["${label(routeTitle(r))}"])\n`;
  for(const r of inAct)md+=`  ${nodeId('r:'+r)}["${label(routeTitle(r))}<br/><small>${label(routes.get(r).region)}</small>"]\n`;
  md+=lines.join('\n')+(lines.length?'\n':'');
  md+='```\n';
}

md+=`\n## Side quests, region by region\n\nEach chain starts from the quest shown in a rounded box, and every later quest follows the one before it.\n`;
const regions=[...regionsOrder,...new Set(side.map(q=>q.region))].filter((r,i,a)=>a.indexOf(r)===i&&side.some(q=>q.region===r));
for(const region of regions){
  const qs=side.filter(q=>q.region===region);
  const ext=new Set(), lines=[];
  for(const q of qs)for(const p of parentsOf(q)){
    const pq=byId.get(p);
    if(!pq)continue;
    if(pq.kind!=='side'||pq.region!==region)ext.add(p);
    lines.push(`  ${nodeId(p)} --> ${nodeId(q.id)}`);
  }
  md+=`\n### ${region}\n\n\`\`\`mermaid\nflowchart LR\n`;
  for(const p of ext){const pq=byId.get(p);md+=`  ${nodeId(p)}(["${label(pq.title)}"])\n`;}
  for(const q of qs)md+=`  ${nodeId(q.id)}["${label(q.title)}"]\n`;
  md+=lines.join('\n')+(lines.length?'\n':'');
  md+='```\n';
}
writeFileSync(out,md);
console.log(`wrote ${out}: ${routes.size} routes, ${routeEdges.size} route links, ${regions.length} side quest regions`);
