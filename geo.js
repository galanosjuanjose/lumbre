// Map data, terrain, routing. Works with no network.
const G={ready:false};
const KX=Math.cos(AR.kx*Math.PI/180), DEG=111195;
async function loadGeo(){
 const [m,d,s]=await Promise.all([fetch(`areas/${AR.id}/map.json`).then(r=>r.json()),fetch(`areas/${AR.id}/dem.bin`).then(r=>r.arrayBuffer()),fetch(`areas/${AR.id}/species.json`).then(r=>r.json())]);
 G.b=m.b;[G.W,G.S,G.E,G.N]=m.b;[G.gw,G.gh]=m.grid;G.dem=new Int16Array(d);G.pois=m.pois.map((p,i)=>({i,k:p[0],n:p[1],la:p[2],lo:p[3],h:p[4]}));G.sp=s;
 const dec=a=>{const o=[];let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push([x/1e5+G.W,y/1e5+G.S])}return o};
 G.roads=m.roads.map(r=>({c:r[0],n:r[1],p:dec(r[2])}));G.water=m.water.map(r=>({c:r[0],n:r[1],p:dec(r[2]),dry:r[3]}));G.areas=m.areas.map(dec);G.park=m.park.map(dec);G.geres=m.geres.map(dec);G.no=(m.no||[]).map(dec);
 rasters();G.ready=true}
const inPack=(la,lo)=>G.b&&la>G.S&&la<G.N&&lo>G.W&&lo<G.E;
const gx=lo=>(lo-G.W)/(G.E-G.W)*(G.gw-1),gy=la=>(G.N-la)/(G.N-G.S)*(G.gh-1);
function elev(la,lo){const x=Math.min(G.gw-1.001,Math.max(0,gx(lo))),y=Math.min(G.gh-1.001,Math.max(0,gy(la))),i=x|0,j=y|0,u=x-i,v=y-j,w=G.gw,d=G.dem;
 return (d[j*w+i]*(1-u)+d[j*w+i+1]*u)*(1-v)+(d[j*w+w+i]*(1-u)+d[j*w+w+i+1]*u)*v}
const dist=(a,b,c,d)=>Math.hypot((b-d)*KX,a-c)*DEG;   // meters
function inside(rings,la,lo){let q=false;for(const r of rings)for(let i=0,j=r.length-1;i<r.length;j=i++){const[xi,yi]=r[i],[xj,yj]=r[j];if((yi>la)!==(yj>la)&&lo<(xj-xi)*(la-yi)/(yj-yi)+xi)q=!q}return q}
function zone(la,lo){return inside(G.park,la,lo)?'park':inside(G.geres,la,lo)?'geres':'out'}
// distance (in meters, on the terrain grid) to the nearest stream and nearest path
function rasters(){const w=G.gw,h=G.gh,cx=(G.E-G.W)*KX*DEG/(w-1),cy=(G.N-G.S)*DEG/(h-1);G.cx=cx;G.cy=cy;
 const field=ls=>{const D=new Float32Array(w*h).fill(1e9);
  for(const p of ls)for(let i=1;i<p.length;i++){const a=gx(p[i-1][0]),b=gy(p[i-1][1]),c=gx(p[i][0]),d=gy(p[i][1]),n=Math.max(1,Math.ceil(Math.max(Math.abs(c-a),Math.abs(d-b))*1.5));for(let t=0;t<=n;t++){const x=Math.round(a+(c-a)*t/n),y=Math.round(b+(d-b)*t/n);if(x>=0&&y>=0&&x<w&&y<h)D[y*w+x]=0}}
  const c2=Math.hypot(cx,cy);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x;if(x)D[k]=Math.min(D[k],D[k-1]+cx);if(y){D[k]=Math.min(D[k],D[k-w]+cy);if(x)D[k]=Math.min(D[k],D[k-w-1]+c2);if(x<w-1)D[k]=Math.min(D[k],D[k-w+1]+c2)}}
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const k=y*w+x;if(x<w-1)D[k]=Math.min(D[k],D[k+1]+cx);if(y<h-1){D[k]=Math.min(D[k],D[k+w]+cy);if(x)D[k]=Math.min(D[k],D[k+w-1]+c2);if(x<w-1)D[k]=Math.min(D[k],D[k+w+1]+c2)}}return D};
 G.dW=field([...G.water.map(r=>r.p),...G.areas]);
 // a lake is water all the way across, not only at its shore
 for(let y=0;y<h;y++){const la=G.N-(y+.013)/(h-1)*(G.N-G.S),X=[];for(const r of G.areas)for(let i=0,j=r.length-1;i<r.length;j=i++){const[xi,yi]=r[i],[xj,yj]=r[j];if((yi>la)!==(yj>la))X.push(gx((xj-xi)*(la-yi)/(yj-yi)+xi))}X.sort((p,q)=>p-q);for(let i=1;i<X.length;i+=2)for(let x=Math.max(0,Math.ceil(X[i-1]));x<=Math.min(w-1,X[i]);x++)G.dW[y*w+x]=0}
G.dP=field(G.roads.map(r=>r.p))}
const cell=(la,lo)=>Math.round(gy(la))*G.gw+Math.round(gx(lo));
function slopeAt(la,lo){const e=60/DEG,f=e/KX,a=(elev(la,lo+f)-elev(la,lo-f))/120,b=(elev(la+e,lo)-elev(la-e,lo))/120;return{deg:Math.atan(Math.hypot(a,b))*180/Math.PI,dir:(Math.atan2(-a,-b)*180/Math.PI+360)%360}}
function tpi(la,lo){let s=0;for(let k=0;k<12;k++){const t=k/12*6.283;s+=elev(la+Math.cos(t)*450/DEG,lo+Math.sin(t)*450/DEG/KX)}return elev(la,lo)-s/12}
function nearestWater(la,lo){let b=null;for(const r of G.water)for(let i=1;i<r.p.length;i++){const[ax,ay]=r.p[i-1],[bx,by]=r.p[i],dx=(bx-ax)*KX,dy=by-ay,px=(lo-ax)*KX,py=la-ay,L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,(px*dx+py*dy)/L)):0,d=Math.hypot(px-t*dx,py-t*dy)*DEG;if(!b||d<b.d)b={d,n:r.n,dry:r.dry,river:r.c,la:ay+(by-ay)*t,lo:ax+(bx-ax)*t}}return b}
function nearestRoad(la,lo){let b=null;for(const r of G.roads)if(r.n)for(let i=1;i<r.p.length;i++){const[ax,ay]=r.p[i-1],[bx,by]=r.p[i];if(Math.min(ay,by)-la>.004||la-Math.max(ay,by)>.004||Math.min(ax,bx)-lo>.006||lo-Math.max(ax,bx)>.006)continue;const dx=(bx-ax)*KX,dy=by-ay,px=(lo-ax)*KX,py=la-ay,L=dx*dx+dy*dy,t=L?Math.max(0,Math.min(1,(px*dx+py*dy)/L)):0,d=Math.hypot(px-t*dx,py-t*dy)*DEG;if(!b||d<b.d)b={d,n:r.n,c:r.c}}return b}
const nearestPoi=(la,lo,ks,n=1)=>G.pois.filter(p=>ks.includes(p.k)).map(p=>({...p,d:dist(la,lo,p.la,p.lo)})).sort((a,b)=>a.d-b.d).slice(0,n);
const bearing=(a,b,c,d)=>(Math.atan2((d-b)*KX,c-a)*180/Math.PI+360)%360;
const DIR=['north','northeast','east','southeast','south','southwest','west','northwest'];const dirName=x=>DIR[Math.round(x/45)%8];
// ---- routing on mapped roads and paths, time from slope (Tobler), 25% slower for a pack
function graph(){if(G.nodes)return;const id=new Map(),N=[],A=[];const nd=(lo,la)=>{const k=Math.round(lo*1e5)+'_'+Math.round(la*1e5);let i=id.get(k);if(i===undefined){i=N.length;id.set(k,i);N.push([la,lo,elev(la,lo)]);A.push([])}return i};
 for(const r of G.roads)for(let i=1;i<r.p.length;i++){const[a,b]=r.p[i-1],[c,d]=r.p[i],L=dist(b,a,d,c),n=Math.max(1,Math.ceil(L/(AR.step||90)));let u=nd(a,b);for(let t=1;t<=n;t++){const v=t===n?nd(c,d):nd(a+(c-a)*t/n,b+(d-b)*t/n);if(u!==v){const l=Math.max(1,L/n);A[u].push([v,l]);A[v].push([u,l])}u=v}}
 G.nodes=N;G.adj=A;
 // size of the connected network each point belongs to: a stray piece of path must not become the start of a route
 const c=new Int32Array(N.length);for(let i=0;i<N.length;i++){if(c[i])continue;const q=[i];c[i]=-1;for(let k=0;k<q.length;k++)for(const[j]of A[q[k]])if(!c[j]){c[j]=-1;q.push(j)}for(const k of q)c[k]=q.length}G.big=c}
const hike=(l,dh)=>l/(6000/3600*Math.exp(-3.5*Math.abs(Math.max(-.6,Math.min(.6,dh/l))+.05)))*1.25; // seconds
function snap(la,lo){graph();let b=-1,m=1e12,B=-1,M=1e12;G.nodes.forEach((n,i)=>{const d=(n[0]-la)**2+((n[1]-lo)*KX)**2;if(d<m){m=d;b=i}if(d<M&&G.big[i]>=500){M=d;B=i}});if(B>=0&&(Math.sqrt(M)-Math.sqrt(m))*DEG<1500){b=B;m=M}return{i:b,d:Math.sqrt(m)*DEG}}
function flood(la,lo){const s=snap(la,lo),n=G.nodes.length,T=new Float64Array(n).fill(1e12),L=new Float64Array(n),P=new Int32Array(n).fill(-1),H=[];
 const push=(t,i)=>{let k=H.length;H.push([t,i]);while(k){const p=k-1>>1;if(H[p][0]<=H[k][0])break;[H[p],H[k]]=[H[k],H[p]];k=p}},pop=()=>{const r=H[0],e=H.pop();if(H.length){H[0]=e;let k=0;for(;;){let c=2*k+1;if(c>=H.length)break;if(c+1<H.length&&H[c+1][0]<H[c][0])c++;if(H[k][0]<=H[c][0])break;[H[c],H[k]]=[H[k],H[c]];k=c}}return r};
 T[s.i]=s.d*2;L[s.i]=s.d;push(T[s.i],s.i);
 while(H.length){const[t,i]=pop();if(t>T[i])continue;for(const[j,l]of G.adj[i]){const u=t+hike(l,G.nodes[j][2]-G.nodes[i][2]);if(u<T[j]){T[j]=u;L[j]=L[i]+l;P[j]=i;push(u,j)}}}
 return{T,L,P,la,lo,off:s.d}}
function reach(F,la,lo){const e=snap(la,lo);if(F.T[e.i]>1e11)return null;const p=[[la,lo]];let k=e.i,up=0;while(k>=0){p.push([G.nodes[k][0],G.nodes[k][1]]);const q=F.P[k];if(q>=0)up+=Math.max(0,G.nodes[k][2]-G.nodes[q][2]);k=q}p.push([F.la,F.lo]);return{sec:F.T[e.i]+e.d*2,m:F.L[e.i]+e.d,up,off:e.d,path:p.reverse()}}
// ---- candidate vivac spots: flat, off the stream, near a path, not in a cold hollow or on a ridge
// F: walking times from flood(). Spots reached sooner on foot rank higher; over 3 hours is left out.
function spots(la,lo,F,R=4000){const TT=new Float32Array(G.gw*G.gh).fill(1e9);G.nodes.forEach((n,i)=>{const k=cell(n[0],n[1]);if(F.T[i]<TT[k])TT[k]=F.T[i]});
 const o=[],rx=Math.ceil(R/G.cx),ry=Math.ceil(R/G.cy),X=Math.round(gx(lo)),Y=Math.round(gy(la));
 for(let y=Math.max(8,Y-ry);y<=Math.min(G.gh-9,Y+ry);y++)for(let x=Math.max(8,X-rx);x<=Math.min(G.gw-9,X+rx);x++){const k=y*G.gw+x,w=G.dW[k],p=G.dP[k];if(w<90||w>900||p>350||p<50)continue;
  const a=G.N-y/(G.gh-1)*(G.N-G.S),b=G.W+x/(G.gw-1)*(G.E-G.W),d=dist(la,lo,a,b);if(d>R)continue;const s=slopeAt(a,b).deg;if(s>8)continue;const t=tpi(a,b);if(t<-22||t>28||!inside(G.park,a,b)||G.no.length&&inside(G.no,a,b)||AR.minH&&elev(a,b)<AR.minH)continue;
  const v=nearestPoi(a,b,['town','hamlet'])[0].d;if(v<(AR.vil??450))continue;let q=1e9;const n=Math.ceil(p/G.cx)+1;for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const m=k+j*G.gw+i;if(m>=0&&m<TT.length&&TT[m]<q)q=TT[m]}if(q>10800)continue;o.push({la:a,lo:b,d,s,t,w,p,sc:s*2+Math.abs(t-4)*.5+w/200+q/240})}
 o.sort((a,b)=>a.sc-b.sc);const r=[];for(const c of o){if(r.every(q=>dist(q.la,q.lo,c.la,c.lo)>450))r.push(c);if(r.length>13)break}return r}
// ---- sun (NOAA formulas)
function sun(t,la,lo){const R=Math.PI/180,d=t/864e5+2440587.5-2451545,g=(357.529+.98560028*d)*R,q=280.459+.98564736*d,L=(q+1.915*Math.sin(g)+.02*Math.sin(2*g))*R,e=(23.439-3.6e-7*d)*R,ra=Math.atan2(Math.cos(e)*Math.sin(L),Math.cos(L)),de=Math.asin(Math.sin(e)*Math.sin(L)),ha=((280.46061837+360.98564736629*d+lo)*R-ra);return Math.asin(Math.sin(la*R)*Math.sin(de)+Math.cos(la*R)*Math.cos(de)*Math.cos(ha))/R}
function sunTimes(now,la,lo){const o={};let p=sun(now-864e5/2,la,lo);const ev=[];for(let t=now-864e5/2;t<now+864e5*1.6;t+=12e4){const h=sun(t+12e4,la,lo);for(const[n,a]of[['sun',-.833],['civil',-6]])if((p<a)!==(h<a))ev.push({n,up:h>a,t:t+12e4*(a-p)/(h-p)});p=h}
 o.set=ev.find(e=>e.n==='sun'&&!e.up&&e.t>now)?.t;o.rise=ev.find(e=>e.n==='sun'&&e.up&&e.t>now)?.t;o.dark=ev.find(e=>e.n==='civil'&&!e.up&&e.t>now)?.t;o.alt=sun(now,la,lo);o.day=o.alt>-.833;return o}
