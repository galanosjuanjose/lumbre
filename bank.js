// Things he can say in a talk: replies out of written conversations that also fit other messages than the one they were written for.
// Some rows only point to a page of the book (the fourth field), for ways to ask that the page did not know.
// The fifth field is the page a short reply belongs to: the talk stays on that page, so the next "and how thick?" still has something to hold on to.
// They hold no facts that could hurt anybody. The nearest ones go to the judge together with the pages of the book, and only what fits is said.
const BNK={d:null,p:null,off:false};
const BKST=new Set('the a an is are to of and in it i you we my me for do does can on what how with that this be if at so was have has not no or but there un una el la los las de que y en es se lo me mi con por para si como al del le te su hay son esta estan tu ya o am im its did they he she them when why which will just get got some any one from out up about than then too mas muy cuando porque pero cual donde eso esto ese yo'.split(' ')),bkStem=w=>(w.length>4?w.replace(/(?:ing|ed|es|s|ando|iendo|ado|ido|ar|er|ir|as|os|a|o|e)$/,''):w).slice(0,6),bkTok=t=>[...new Set(t.split(' ').filter(w=>w.length>1&&!BKST.has(w)).map(bkStem))];
// file: a map of 384 x 384 that turns a sentence vector so that questions with one answer lie close, then the questions, then the answers
async function bkLoad(){if(BNK.d)return BNK.d;if(BNK.off||!TK.ses)return null;return BNK.p??=(async()=>{try{const[j,b]=await Promise.all([getJ('data/bank.json'),getB('ai/bank.bin')]),N=j.r.length,A=j.a.length,q=new Int8Array(b.buffer,b.byteOffset+147456,N*384),y=new Int8Array(b.buffer,b.byteOffset+147456+N*384,A*384),len=(x,n)=>{const u=new Float32Array(n);for(let i=0;i<n;i++){let s=0;for(let k=0;k<384;k++)s+=x[i*384+k]**2;u[i]=s?1/Math.sqrt(s):0}return u},w=j.w.map(x=>new Set(x.split(' ').filter(Boolean))),aw=j.a.map(x=>new Set(bkTok(dpN(x[1])))),df=new Map;for(let i=0;i<A;i++)for(const x of new Set([...w[i],...aw[i]]))df.set(x,(df.get(x)||0)+1);
 return BNK.d={a:j.a,r:j.r,N,A,q,y,u:len(q,N),v:len(y,A),w,aw,m:b.subarray(0,147456),ms:j.m,t:j.t,idf:x=>Math.log(1+A/(1+(df.get(x)||0)))}}catch(e){aiFail(BNK);setTimeout(()=>{throw e});return null}})()}
function bkMap(D,v){const o=new Float32Array(384);let s=0;for(let i=0;i<384;i++){let x=0;for(let k=0;k<384;k++)x+=v[k]*D.m[i*384+k];o[i]=x*D.ms[i]/127;s+=o[i]**2}s=1/Math.sqrt(s||1);for(let i=0;i<384;i++)o[i]*=s;return o}
// how well every answer fits one message: its nearest question, the answer itself, shared words with both
const BKW=[1,.6,.2,.4];
function bkFit(D,v,n){const R=new Float32Array(D.A).fill(-1),v1=bkMap(D,v),{q,y,r,N,A}=D;for(let i=0;i<N;i++){let s=0;for(let k=0,o=i*384;k<384;k++)s+=v1[k]*q[o+k];s*=D.u[i];if(s>R[r[i]])R[r[i]]=s}
 const W=bkTok(n),G=W.map(D.idf),sum=G.reduce((a,b)=>a+b,0)||1,F=new Float32Array(A);for(let i=0;i<A;i++){let x1=0,x2=0;for(let k=0;k<W.length;k++){if(D.w[i].has(W[k]))x1+=G[k];if(D.aw[i].has(W[k]))x2+=G[k]}x1/=sum;x2/=sum;let a=0;if(D.v[i]){for(let k=0,o=i*384;k<384;k++)a+=v1[k]*y[o+k];a*=D.v[i]}else{a=R[i]*.6;x2=x1*.6}F[i]=BKW[0]*R[i]+BKW[1]*a+BKW[2]*x1+BKW[3]*x2}return F}
// the replies that fit best, for the message alone and together with the one before it
async function bkTop(t,m=6){const D=await bkLoad();if(!D)return[];const es=chatLg()==='es'?1:0,n=dpN(t),F=bkFit(D,await embed(n),n),p=TS.jgQ&&n.split(' ').length<=7?dpN(TS.jgQ+' '+t):'',H=p?bkFit(D,await embed(p),p):null,R=[];
 for(let x=0;x<D.A;x++){const a=D.a[x];if(a[0]!==es&&!a[3]||a[2]&&a[2]!==AR.id||TS.bk?.[x]!==undefined||a[3]&&(!iv(a[3])||TS.turn-(TS.fullAt?.[a[3]]??-99)<=6))continue;const s=H?Math.max(F[x],H[x]-.08):F[x];if(s>.55)R.push([x,s])}
 return R.sort((x,y)=>y[1]-x[1]).slice(0,m).map(([i,s])=>({k:'b',i,id:a3(D,i),to:D.a[i][3],tp:D.a[i][4]||'',s,f:[]}))}
const a3=(D,i)=>D.a[i][3]||String(i);
const bkTxt=i=>BNK.d.a[i][1].replace(/\{em\}/g,AR.em);
function bkSay(i){const x=bkTxt(i);(TS.bk??={})[i]=TS.turn;TS.pend=TS.dec=null;{const p=BNK.d.a[i][4];if(p&&iv(p)){TS.lastI=TS.nowL=p;TS.nowAt=TS.turn}else TS.lastI=''}const m=coMem();m.q=/\?\s*$/.test(x)?1:0;m.qt=TS.turn;return`<p translate="no">${esc(x)}</p>`}
