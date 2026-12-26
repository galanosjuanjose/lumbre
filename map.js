// Canvas map: pixel terrain, trails, water, places, your marks.
const M={cx:AR.home.lo,cy:AR.home.la,z:AR.z0||3200,layers:{plants:false},route:null,spots:null,sel:null};
const SKIN=[['Forest',[[50,'#2c4a35'],[400,'#3d6140'],[750,'#5f7a4a'],[1050,'#8d8a5c'],[1300,'#a99a78'],[1520,'#d8cfb8']]],['Moss',[[50,'#16382f'],[400,'#1f5140'],[750,'#36704a'],[1050,'#5d9152'],[1300,'#93b566'],[1520,'#dbe69a']]],['Frost',[[50,'#1d3346'],[400,'#2d4c62'],[750,'#4b7084'],[1050,'#7f9fab'],[1300,'#b4cad0'],[1520,'#f0f6f4']]],['Blood moon',[[50,'#241a26'],[400,'#3d2230'],[750,'#613034'],[1050,'#8c4638'],[1300,'#b8693f'],[1520,'#f0b45e']]]];
const hx=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
function terrain(){const c=document.createElement('canvas');c.width=G.gw;c.height=G.gh;const x=c.getContext('2d'),im=x.createImageData(G.gw,G.gh),R=SKIN[S.skin||0][1].map(q=>[q[0],hx(q[1])]),d=G.dem,w=G.gw,[r0,r1]=AR.ramp||[50,1520],sh=AR.shade||.0065;
 for(let j=0;j<G.gh;j++)for(let i=0;i<w;i++){const k=j*w+i,h=50+(d[k]-r0)/(r1-r0)*1470;let a=0;while(a<R.length-2&&h>R[a+1][0])a++;let t=Math.max(0,Math.min(1,(h-R[a][0])/(R[a+1][0]-R[a][0])));t=Math.round(t*4)/4;const sx=d[j*w+Math.min(w-1,i+1)]-d[j*w+Math.max(0,i-1)],sy=d[Math.min(G.gh-1,j+1)*w+i]-d[Math.max(0,j-1)*w+i];let s=1+Math.max(-.42,Math.min(.38,(sx+sy)*sh));s=Math.round(s*9)/9;for(let q=0;q<3;q++)im.data[k*4+q]=(R[a][1][q]*(1-t)+R[a+1][1][q]*t)*s;im.data[k*4+3]=255}
 x.putImageData(im,0,0);M.ter=c}
function paths(){const P=ls=>{const p=new Path2D();for(const l of ls)l.forEach((q,i)=>i?p.lineTo(q[0]*KX,-q[1]):p.moveTo(q[0]*KX,-q[1]));return p};
 // roads in map tiles, so a whole city only draws the streets on the screen
 const T=ls=>{const g={};for(const l of ls){const k=Math.floor(l[0][0]*25)+'_'+Math.floor(l[0][1]*25),e=g[k]??={l:[],b:[9e9,9e9,-9e9,-9e9]};e.l.push(l);for(const q of l){e.b[0]=Math.min(e.b[0],q[0]);e.b[1]=Math.min(e.b[1],q[1]);e.b[2]=Math.max(e.b[2],q[0]);e.b[3]=Math.max(e.b[3],q[1])}}return Object.values(g).map(e=>({b:e.b,p:P(e.l)}))};
 M.rd=[0,1,2,3,4].map(c=>T(G.roads.filter(r=>r.c===c).map(r=>r.p)));M.st=P(G.water.filter(r=>!r.c).map(r=>r.p));M.rv=P(G.water.filter(r=>r.c).map(r=>r.p));M.ar=P(G.areas);M.pk=P(G.park);M.pg=P(G.geres);M.no=P(G.no)}
const toS=(la,lo)=>[(lo-M.cx)*KX*M.z+M.w/2,(M.cy-la)*M.z+M.h/2],toG=(x,y)=>[M.cy-(y-M.h/2)/M.z,M.cx+(x-M.w/2)/M.z/KX];
const PI={shelter:['hut',1],hut:['house',1],tap:['drop',7000],spring:['drop',5000],clinic:['cross',1],pharmacy:['cross',9000],peak:['peak',5200],cave:['cave',5000],fall:['fall',6500],view:['view',11000],camp:['camp',1],town:['house',1],hamlet:['house',16000]};
function draw(){if(!M.c)return;const x=M.x,D=M.dpr;x.setTransform(D,0,0,D,0,0);x.fillStyle='#0c1517';x.fillRect(0,0,M.w,M.h);x.imageSmoothingEnabled=false;const[a,b]=toS(G.N,G.W),[c,d]=toS(G.S,G.E);x.drawImage(M.ter,a,b,c-a,d-b);
 const W=(m)=>m/M.z,[vn,vw]=toG(0,0),[vs,ve]=toG(M.w,M.h);x.setTransform(D*M.z,0,0,D*M.z,D*(M.w/2-M.cx*KX*M.z),D*(M.h/2+M.cy*M.z));x.lineJoin='round';
 const L=(p,col,w,dash=[])=>{x.setLineDash(dash.map(W));x.strokeStyle=col;x.lineWidth=W(w);if(p instanceof Path2D)x.stroke(p);else for(const t of p)if(t.b[2]>vw&&t.b[0]<ve&&t.b[3]>vs&&t.b[1]<vn)x.stroke(t.p)};
 x.fillStyle='#2f6f96';x.fill(M.ar,'evenodd');if(M.z>4500)L(M.st,'#58aed0',M.z>14000?2.2:1.2);L(M.rv,'#58aed0',2.4);
 if(M.z>16000)L(M.rd[4],'#b9b39c',M.z>40000?2.4:1.2);if(M.z>9000)L(M.rd[2],'#1a1208aa',3.4),L(M.rd[2],'#d9b987',1.8);if(M.z>6000)L(M.rd[3],'#1a1208',3.2),L(M.rd[3],'#ffd061',1.7,[5,3]);if(M.z>4500)L(M.rd[1],'#e8dcc0',1.8);L(M.rd[0],'#1a1208',4.4);L(M.rd[0],'#f0a45c',2.6);
 L(M.pg,'#b98adf',2,[3,5]);if(G.no.length)x.fillStyle='#c9392e33',x.fill(M.no),L(M.no,'#ef6b5f',1.6,[3,4]);L(M.pk,'#0c1416',5);L(M.pk,'#c6f07a',2.6,[9,5]);x.setLineDash([]);
 if(S.trip?.tr.length>1&&!M.route){const p=new Path2D();S.trip.tr.forEach((q,i)=>i?p.lineTo(q[1]*KX,-q[0]):p.moveTo(q[1]*KX,-q[0]));L(p,'#0c1416',6);L(p,'#f0a45c',3,[2,4])}
 if(M.route){const p=new Path2D();M.route.forEach((q,i)=>i?p.lineTo(q[1]*KX,-q[0]):p.moveTo(q[1]*KX,-q[0]));L(p,'#0c1416',8);L(p,'#ff5a3c',4.5)}
 x.setTransform(D,0,0,D,0,0);
 const put=(n,la,lo,s=24)=>{const[u,v]=toS(la,lo);if(u<-30||v<-30||u>M.w+30||v>M.h+30)return null;x.drawImage(sprite(n),Math.round(u-s/2),Math.round(v-s/2),s,s);return[u,v]},lab=(t,u,v,col='#efe8d2')=>{t=LX(t);x.font='15px Px,At,sans-serif';x.textAlign='center';x.lineWidth=4;x.strokeStyle='#0c1416';x.strokeText(t,u,v);x.fillStyle=col;x.fillText(t,u,v)};
 for(const k of Object.keys(S.seen)){const[i,j]=k.split('_').map(Number),[u,v]=toS(i/200,j/200),q=M.z/200;x.strokeStyle='#ffd06188';x.lineWidth=2;x.strokeRect(u+2,v-q+2,q*KX-4,q-4)}
 if(M.layers.plants&&M.z>5000){const mo=new Date().getMonth()+1;for(const p of PLANTS){if(M.layers.only&&p.k!==M.layers.only)continue;x.fillStyle=KIND[p.k][1];for(const q of G.sp.pts[p.s]||[]){const[u,v]=toS(q[0],q[1]);if(u>0&&v>0&&u<M.w&&v<M.h){x.fillRect(u-3,v-3,7,7)}}}}
 const used=[];const free=(u,v,w)=>{if(used.some(q=>Math.abs(q[0]-u)<(q[2]+w)/2&&Math.abs(q[1]-v)<17))return false;used.push([u,v,w]);return true};
 for(const p of G.pois){const q=PI[p.k];if(!q||M.z<q[1])continue;if(p.k==='town'&&M.z<16000){const[u,v]=toS(p.la,p.lo);if(p.n&&free(u,v,p.n.length*8))lab(p.n,u,v);continue}const s=put(q[0],p.la,p.lo,M.z>14000?30:22);if(s&&p.n&&M.z>(p.k==='peak'?9000:15000)&&free(s[0],s[1]+27,p.n.length*8))lab(p.n+(p.k==='peak'?' '+p.h:''),s[0],s[1]+27)}
 for(const m of S.marks)put(m.ico,m.la,m.lo,30);for(const s of S.stash)put('chest',s.la,s.lo,32);
 if(M.spots)M.spots.forEach((s,i)=>{const q=put('tent',s.la,s.lo,36);q&&lab('Spot '+(i+1),q[0],q[1]+32,'#c6f07a')});
 if(M.sel){const[u,v]=toS(...M.sel);x.strokeStyle='#fff';x.lineWidth=3;x.strokeRect(u-13,v-13,26,26)}
 if(S.pos)put('me',S.pos.la,S.pos.lo,32);
 const km=[.1,.2,.5,1,2,5,10].find(k=>k*1000/DEG*M.z>60)||10,l=km*1000/DEG*M.z;x.fillStyle='#0c1416';x.fillRect(10,M.h-40,l+4,8);x.fillStyle='#efe8d2';x.fillRect(12,M.h-38,l,4);lab(km>=1?km+' km':km*1000+' m',12+l/2,M.h-46)}
function clampMap(){M.z=Math.max(AR.zmin||1300,Math.min(90000,M.z));M.cx=Math.max(G.W,Math.min(G.E,M.cx));M.cy=Math.max(G.S,Math.min(G.N,M.cy))}
function mountMap(c,tap){M.c=c;M.x=c.getContext('2d');const size=()=>{const r=c.getBoundingClientRect();M.dpr=Math.min(3,devicePixelRatio||1);M.w=r.width;M.h=r.height;c.width=r.width*M.dpr;c.height=r.height*M.dpr;draw()};
 M.ro&&M.ro.disconnect();M.ro=new ResizeObserver(size);M.ro.observe(c);const P=new Map();let moved=0,last=null;const rq=()=>{if(!M.rq){M.rq=1;requestAnimationFrame(()=>{M.rq=0;draw()})}};M.rqd=rq;
 c.onpointerdown=e=>{try{c.setPointerCapture(e.pointerId)}catch(x){}P.set(e.pointerId,[e.offsetX,e.offsetY]);if(P.size===1)moved=0;last=null};
 c.onpointermove=e=>{if(!P.has(e.pointerId))return;const o=P.get(e.pointerId),n=[e.offsetX,e.offsetY];P.set(e.pointerId,n);if(P.size===1){moved+=Math.abs(n[0]-o[0])+Math.abs(n[1]-o[1]);if(moved>8){M.cx-=(n[0]-o[0])/M.z/KX;M.cy+=(n[1]-o[1])/M.z}}else{moved=99;const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(last)zoomAt(m[0],m[1],d/last);last=d}clampMap();rq()};
 c.onpointerup=c.onpointercancel=e=>{const h=P.delete(e.pointerId);last=null;if(h&&e.type==='pointerup'&&moved<=8&&!P.size)tap(...toG(e.offsetX,e.offsetY),e.offsetX,e.offsetY)};
 c.onwheel=e=>{e.preventDefault();zoomAt(e.offsetX,e.offsetY,Math.exp(-e.deltaY*.0015));clampMap();rq()}}
function zoomAt(x,y,f){const[a,b]=toG(x,y);M.z=Math.max(AR.zmin||1300,Math.min(90000,M.z*f));const[c,d]=toG(x,y);M.cy+=a-c;M.cx+=b-d}
