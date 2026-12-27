// All possible answers to a message side by side: topics, second answers and small talk. Each one gets the same clues, and a small trained model scores them.
const RK={m:null,tv:null,doc:null,off:false};
const rkTxt=i=>[i.say||'',...(i.txt||[]).map(x=>x[0]+'. '+x[1])].join(' ');
// the words of every topic, in both languages
function rkDocs(){if(RK.doc)return RK.doc;const D=DP.d,o=new Map();for(const i of INTENTS){const s=labOf(i)+' '+i.ask.replace(/\|/g,' ')+' '+rkTxt(i),es=[labOf(i),i.say||'',...(i.txt||[]).flatMap(x=>[x[0],x[1]])].map(x=>LX(x,'es')).join(' ');o.set(i.id,dpSt(dpN(s+' '+es)))}return RK.doc=o}
async function rkLoad(){if(RK.tv!==null||RK.off)return;try{const D=await dpLoad();if(!D)return;const[j,b]=await Promise.all([getJ('data/rank.json'),getB('ai/rank.bin')]);RK.tv=new Map(j.t.map((t,i)=>[t,i]));RK.b=b;RK.m=j.m||null;const d=D.d,n=b.length/d;RK.u=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let k=0;k<d;k++)s+=b[i*d+k]**2;RK.u[i]=1/Math.sqrt(s||1)}RK.nt=j.t.length}catch(e){RK.off=true}}
const RKC=/^(?:(?:no|nope|nah|not|nel|naa|noo+|ay|oh|uh|umm?|bro|dude|man|che|oye|wey|jaja\w*|haha\w*|lol) )*(?:i (?:mean|meant|said|asked|am (?:talking|asking) about)|digo|quise decir|quiero decir|me refiero|hablo de|te? ?pregunt\w+|decia|no (?:eso|esa|ese)|not (?:that|the)|dije)\b|\b(?:i meant|i mean|me referia|me refiero|no me entend\w+|not what i)\b/;
// clues for each candidate. Order matters: the trained model reads them by place
async function rkCands(t){const D=await dpLoad();if(!D)return[];await rkLoad();const n=coN(t),x=dpN(t),U=await understand(t),G=await coGuess(t),ctx=TS.turn-(TS.nowAt??-9)<=6&&iv(TS.lastI)?TS.lastI:null,t2=TS.jgQ&&n.split(' ').length<=9?TS.jgQ+' '+t:'',dp=await dpPick(t,ctx,12,t2),U2=t2?new Map((await understand(t2)).r.map(e=>[e.id,e.s])):new Map(),v=await embed(x),d=D.d,docs=rkDocs();
 const p=new Float32Array(d);{let s=0;for(let k=0;k<d;k++){let q=0;for(let i=0;i<384;i++)q+=v[i]*D.B[i*d+k];p[k]=q;s+=q*q}s=1/Math.sqrt(s||1);for(let k=0;k<d;k++)p[k]*=s}
 const tv=(id,o)=>{const r=RK.tv?.get(id);if(r===undefined)return 0;let q=0;const z=(r*3+o)*d;for(let k=0;k<d;k++)q+=p[k]*RK.b[z+k];return q*RK.u[r*3+o]};
 const tb=new Map();if(t2&&RK.tv){const v2=await embed(dpN(t2)),p2=new Float32Array(d);let s=0;for(let k=0;k<d;k++){let q=0;for(let i=0;i<384;i++)q+=v2[i]*D.B[i*d+k];p2[k]=q;s+=q*q}s=1/Math.sqrt(s||1);for(const[id,r]of RK.tv){let m=-1;for(let o=0;o<3;o++){let q=0;const z=(r*3+o)*d;for(let k=0;k<d;k++)q+=p2[k]*RK.b[z+k];m=Math.max(m,q*s*RK.u[r*3+o])}tb.set(id,m)}}
 const W=[...dpSt(x)].map(w=>{const i=D.vi.get(w);return[w,i===undefined?D.idf0:D.idf[i]]}),tot=W.reduce((a,e)=>a+e[1],0)+1e-6,ov=set=>W.reduce((a,[w,q])=>a+(set?.has(w)?q:0),0)/tot;
 const pT=RK.pT=new Map(U.r.map(e=>[e.id,e])),none=G.find(e=>e.id==='none').p,ask=coAsk(t,n)?1:0,len=Math.min(n.split(' ').length,24)/24,lol=LOLW.test(nrm(t))?1:0,cor=RKC.test(n)?1:0,num=/\d/.test(n)?1:0,mp=U.r[0].s,mz=dp[0]?.z||0,G1=G.filter(e=>e.id!=='none'),mc=G1[0].p,ago=Math.min(TS.turn-(TS.nowAt??-9),9),q1=coMem().qt===TS.turn-1&&coMem().q?1:0;
 const ids=new Set(U.r.filter(e=>iv(e.id)&&e.id!=='off').slice(0,8).map(e=>e.id));U.r.filter(e=>iv(e.id)&&e.id!=='off').sort((a,b)=>b.c-a.c).slice(0,4).forEach(e=>ids.add(e.id));if(RK.tv){[...RK.tv.keys()].filter(iv).map(id=>[id,Math.max(tv(id,0),tv(id,1),tv(id,2))]).sort((a,b)=>b[1]-a[1]).slice(0,4).forEach(e=>ids.add(e[0]))}if(t2){[...U2].filter(e=>iv(e[0])&&e[0]!=='off').sort((a,b)=>b[1]-a[1]).slice(0,3).forEach(e=>ids.add(e[0]));[...tb].filter(e=>iv(e[0])).sort((a,b)=>b[1]-a[1]).slice(0,3).forEach(e=>ids.add(e[0]))}if(ctx)ids.add(ctx);
 const com=[ask,len,lol,cor,num,mp,mz,mc,none,ago,q1],R=[];
 for(const id of ids){if(MEMSKIP.includes(id))continue;const i=iv(id),e=pT.get(id)||{s:0,c:0},sh=TS.fullAt?.[id];R.push({k:'t',id,f:[1,0,0,e.s,e.c,e.s-mp,0,0,0,id===ctx?1:0,sh===undefined?99:Math.min(TS.turn-sh,20),i.u||0,ov(docs.get(id)),tv(id,0),Math.max(tv(id,1),tv(id,2)),i.chat?1:0,i.fn||i.think?1:0,...com,tb.get(id)||0,U2.get(id)||0]})}
 for(const r of dp){const i=iv(r.t),e=pT.get(r.t)||{s:0,c:0},sh=TS.dp?.[r.i],m=TS.fullAt?.[r.t];R.push({k:'d',id:r.t+':'+r.i,i:r.i,f:[0,1,0,e.s,e.c,e.s-mp,r.z,r.z-mz,0,r.ic,sh===undefined?99:Math.min(TS.turn-sh,20),i?i.u||0:r.t==='talk'?-1:-2,ov(new Set([...D.st[r.i]].map(w=>D.voc[w]))),r.ca,r.c1,m===undefined?0:1,r.k,...com,r.cb||0,U2.get(r.t)||0]})}
 for(const e of G1.slice(0,4)){const c=COMP.c[e.id];if(!c)continue;R.push({k:'c',id:e.id,f:[0,0,1,0,0,0,0,0,e.p,coMem().last===e.id&&TS.turn-coMem().at<4?1:0,99,0,ov(dpSt(dpN(c.say.slice(0,3).map(s=>s[0]+' '+s[1]).join(' ')))),0,e.p-mc,1,0,...com,0,0]})}
 return R}
// trees in JSON: [feature, limit, left, right] or a number
const rkTree=(T,f)=>{while(typeof T!=='number')T=f[T[0]]<=T[1]?T[2]:T[3];return T};
const rkScore=(M,f)=>{let s=M.b;for(const T of M.t)s+=rkTree(T,f);return 1/(1+Math.exp(-s))};
// ---------- the answer that fits best, or '' when nothing is good enough
async function rkBest(t){if(!TK.ses||RK.off)return null;if(RK.last?.t===t&&RK.last.at===TS.turn)return RK.last.C;const C=await rkCands(t);if(!RK.m)return null;for(const c of C)c.s=rkScore(RK.m,c.f);C.sort((a,b)=>b.s-a.s);TS.dpd=C.slice(0,3).map(c=>`${c.k} ${c.id} ${c.s.toFixed(2)}`).join(' | ');RK.last={t,at:TS.turn,C};return C}
async function rkAsk(t,n,f,min){const C=await rkBest(t);if(!C)return'';let k=0;for(const c of C.slice(0,5)){if(c.s<min||++k>3)return'';
 if(c.k==='d'){if(TS.dp?.[c.i]!==undefined&&TS.turn-TS.dp[c.i]<=12)continue;TS.pend=null;return dpShow(c.i)}
 if(c.k==='c'){TS.pend=null;TS.dec=null;return coSay(c.id)}
 const i=iv(c.id),ago=TS.fullAt?.[i.id]===undefined?99:TS.turn-TS.fullAt[i.id];if(i.u>=2||TRID[i.id]){if(!realNow(t)&&!i.fn&&!i.think||HYP.test(n)||ASKGEN.test(n)){TS.pend=null;return ago<=6&&i.u<3?await sameAgain(i,n,t)||answer(i,f,1):answer(i,f,1)}return''}
 if(i.fn||i.think)return i.think&&!FN[i.think]?(TS.pend=null,think(i.think,f.N||{txt:n})):answer(i,f);
 if(ago<=6&&!i.chat){const h=await sameAgain(i,n,t);if(h&&TS.lineS>.3)return h;continue}TS.pend=null;return answer(i,f)}return''}
