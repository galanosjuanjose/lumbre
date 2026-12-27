// Runs after all content is loaded and before the app: picks the area and fits every text to it.
const AR=AREAS[(()=>{try{return JSON.parse(localStorage.getItem('lumbre')||'{}').area}catch(e){}})()]||AREAS.xures;
const areaAt=(la,lo)=>Object.values(AREAS).find(a=>a!==AR&&lo>a.bb[0]&&la>a.bb[1]&&lo<a.bb[2]&&la<a.bb[3]);
const inArea=x=>x.ar?x.ar.includes(AR.id):!AR.own; // things with no area tag belong to the Spanish north; an area with own:1 takes only tagged plants
(()=>{const deep=(o,f)=>{if(typeof o==='string')return f(o);if(Array.isArray(o)){for(let i=0;i<o.length;i++)o[i]=deep(o[i],f);return o}if(o&&typeof o==='object'){for(const k in o)if(k!=='ask'&&k!=='id'&&k!=='src'&&k!=='cards')o[k]=deep(o[k],f);return o}return o};
 const keep=(L,f)=>L.splice(0,L.length,...L.filter(f));
 keep(PLANTS,inArea);keep(INTENTS,x=>x.ar?x.ar.includes(AR.id):!(AR.noInt||[]).includes(x.id));if(AR.rules)RULES.splice(0,RULES.length,...AR.rules);
 for(const[k,v]of Object.entries(AR.les||{})){const[l,i]=k.split('.'),L=LESSONS.find(x=>x.id===l);L.steps[+i]=v}
 for(const[k,v]of Object.entries(AR.law||{}))LESSONS.find(x=>x.id===k).law=v;for(const[k,v]of Object.entries(AR.lsrc||{}))LESSONS.find(x=>x.id===k).src=v;
 for(const[k,v]of Object.entries(AR.quiz||{})){const[l,i]=k.split('.');LESSONS.find(x=>x.id===l).quiz[+i]=v}
 for(const[k,v]of Object.entries(AR.tri||{}))Object.assign(TRICKS.find(x=>x.id===k),v);for(const[k,v]of Object.entries(AR.int||{}))Object.assign(INTENTS.find(x=>x.id===k),v);
 for(const[k,v]of Object.entries(AR.phase||{})){const[p,i]=k.split('.'),a=PHASE[p][2],j=a.findIndex(x=>x[0]===i);if(v)a[j]=v;else a.splice(j,1)}
 Object.assign(KEEPER,AR.keeper||{});Object.assign(KLINE,AR.kline||{});
 {const ids=new Set(INTENTS.map(i=>i.id));for(const k in KEEPER)if(!ids.has(k)&&k!=='lost0'&&k!=='unsure')delete KEEPER[k]}
 Object.assign(WHYS,AR.why||{});if(AR.rid)RIDDLES.splice(-AR.rid.length,AR.rid.length,...AR.rid);
 if(AR.lore)LORE.splice(0,LORE.length,...AR.lore);if(AR.tales)TALES.splice(0,TALES.length,...AR.tales);
 for(const s of SND){const v=s[AR.cc];if(v&&typeof v==='object'){const{c0,...o}=v;Object.assign(s,o);if(c0)s.c[0].splice(1,2,...c0)}} // the same animal with its local name and habits
 if(AR.dn)DANGER.push(...AR.dn);
 if(AR.em!=='112')for(const i of INTENTS)i.ask=i.ask.replace(/\b112\b/g,AR.em);
 if(AR.sub){const f=t=>AR.sub.reduce((a,[r,v])=>a.replace(r,v),t);for(const o of[LESSONS,FIRST,TRICKS,GOALS,INTENTS,PHASE,KLINE,CHAT])deep(o,f)}})();
