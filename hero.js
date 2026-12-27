// Your traveler: pixel layers, and things to wear that you earn. Looks only: no survival help is ever locked.
const SKT=[['#f3cfae','#d3a582'],['#dba97e','#b98258'],['#b97f55','#955f3a'],['#8a5a3a','#6a4229'],['#5d3b28','#452a1c']];
const HRC=['#2a2220','#5e3d26','#a2622f','#d9b25c','#b9b8ae','#a8402e'];
// id, slot, name, what it takes: 0 free, a number = title number, or [text, check]
const deed={pl:()=>new Set(S.log.map(l=>l.s)).size,les:()=>Object.keys(S.done).length,sq:()=>Object.keys(S.seen).length,st:()=>S.stash.filter(s=>s.found).length,qs:()=>S.qn||0,lv:v=>LESSONS.filter(l=>lvOf(l.id)>=v).length};
const WEAR=[
['hood','head','Hood',0],['bare','head','No hat',0],['pilgrim','head','Pilgrim hat',2],['cap','head','Fur cap',3],['witch','head','Meiga hat',4],['helm','head','Old helm',6],['antler','head','Antler crown',7],['ember','head','Ember crown',8],['leaf','head','Leaf crown',['Find 5 kinds of plants',()=>deed.pl()>=5]],['owl','head','Owl hood',['Get 25 right in one Night watch',()=>(S.nw||0)>=25]],['shroom','head','Mushroom cap',['Finish 7 daily quests',()=>deed.qs()>=7]],
['moss','cloak','Moss',0,'#63803f','#435a2b'],['rust','cloak','Rust',0,'#b0562f','#7d3a20'],['slate','cloak','Slate',0,'#6a7f86','#475a61'],['sand','cloak','Sand',0,'#c0a068','#8f7446'],['wine','cloak','Wine',2,'#8c3146','#5f1f30'],['night','cloak','Night blue',3,'#3a5592','#273a68'],['raven','cloak','Raven',5,'#3c4047','#26292f'],['violet','cloak','Heather',6,'#8a63b0','#60437e'],['gold','cloak','Elder gold',8,'#d9a43a','#9c7223'],['bone','cloak','Bone',['Pass every lesson',()=>deed.les()>=LESSONS.length],'#ded6bd','#aca286'],['deep','cloak','Deep forest',['Pass level 2 in every topic',()=>deed.lv(2)>=LESSONS.length],'#2f7a68','#1c4c42'],['starl','cloak','Starlight',['Pass level 3 in every topic',()=>deed.lv(3)>=LESSONS.length],'#8f97ea','#5a60ad'],
['none','hand','Empty hands',0],['stick','hand','Walking stick',0],['torch','hand','Torch',2],['lantern','hand','Lantern',4],['sword','hand','Rusty sword',5],['axe','hand','Hand axe',6],['scroll','hand','Map scroll',['Explore 25 map squares',()=>deed.sq()>=25]],['rope','hand','Coil of rope',['Pass the knots quiz',()=>!!S.done.knots]],
['noban','ban','No banner',0],['pennant','ban','Ember pennant',3],['wolfban','ban','Wolf banner',5],['peakban','ban','Mountain banner',7],['shell','ban','Shell banner',['Open a friend’s stash',()=>deed.st()>=1]],['herb','ban','Herb banner',['Find 12 kinds of plants',()=>deed.pl()>=12]]];
const HAIR=[['Short',['..hhhhhh..','.hhhhhhhh.','.h......h.']],['Long',['..hhhhhh..','.hhhhhhhh.','hhh....hhh','hh......hh','hh......hh','hh......hh','hh......hh','.h......h.']],['Beard',['..hhhhhh..','.hhhhhhhh.','.h......h.','..........','.h......h.','.hhhhhhhh.','..hhhhhh..','...hhhh...']],['Braids',['..hhhhhh..','.hhhhhhhh.','.hh....hh.','.h......h.','hh......hh','h........h','hh......hh','h........h','hh......hh']],['Bald',[]]];
const LAY={
 log:[2,20,['.NNNNNNNNNNNNNN.','NnnnnnnnnnnnnnnN','.NNNNNNNNNNNNNN.']],
 body:[2,11,['.....cccccc.....','...cccccccccc...','..ccccCccCcccc..','..cccCccccCccc..','.ccccCccccCcccc.','.cccCccccccCccc.','.cccCccCCccCccc.','.ccccccCCcccccc.','.CccNNcCCcNNccC.','.CCNnnNCCNnnNCC.','...NNNN..NNNN...']],
 face:[6,5,['.ssssss.','ssssssss','sskssKss','ssssssss','.ssSSss.','..ssss..']],
 hood:[3,2,['....cccccc....','...cccccccc...','..cccCCCCccc..','..ccCC..CCcc..','..ccC....Ccc..','..cc......cc..','..ccC....Ccc..','..cccC..Cccc..','...cccCCccc...']],
 pilgrim:[2,2,['.....nnnnnn.....','....nnnnnnnn....','....nnnwwnnn....','....NNNwwNNN....','.nnnnnnnnnnnnnn.','..NNNNNNNNNNNN..']],
 cap:[5,2,['..nNnNnN..','.NnNnNnNn.','nNnNnNnNnN','wwwwwwwwww','gw......wg','nN......Nn','.n......n.']],
 witch:[2,-3,['.........kk.....','........vvk.....','.......vvvv.....','......vvvvv.....','......vvvvvv....','.....vvvvvvv....','.....yyyywyy....','....vvvvvvvvv...','.vvvvvvvvvvvvvv.','..kkkkkkkkkkkk..']],
 helm:[5,1,['....rr....','...rrrr...','..gggggg..','.ggwggggg.','.ggwggggg.','.gggggggd.','.gg.gg.gd.','.gg.gg.gd.','.gg....gd.']],
 antler:[2,-2,['.n............n.','.n.n........n.n.','.nnn........nnn.','...nn......nn...','....nn....nn....','.....MmMmMm.....','....mMmMmMmM....']],
 ember:[5,1,['..o..o..o.','..y.yoy.y.','.oyoyyoyo.','.yywyywyy.','.oooooooo.']],
 leaf:[5,2,['..m....m..','.mMm.mMmr.','mMmMmMmMmM','.rm....mM.']],
 owl:[3,1,['.n........n.','.nn......nn.','.nnnnnnnnnn.','nnwwnnnnwwnn','nwkwnyynwkwn','nnwwnyynwwnn','nn........nn','nn........nn','.n........n.']],
 shroom:[2,0,['.....rrrrrr.....','...rrrwwrrrrr...','..rwwrrrrrwwrr..','.rrwwrrrrrwwrrr.','.rrrrrwwrrrrrrr.','.wwwwwwwwwwwwww.']],
 stick:[17,4,['.nn','n..','n..','.n.','.n.','.n.','.n.','.n.','.n.','.n.','sn.','.n.','.n.','.n.','.n.','.n.','.n.']],
 torch:[16,3,['..o..','.oo..','.oyo.','oyyo.','oywyo','.yyy.','.NnN.','..n..','..n..','..n..','.sn..','..n..','..n..','..n..']],
 lantern:[16,7,['..kk.','.k..k','.gggg','.gyyg','.ywwy','.ywwy','.gyyg','.gggg','s....']],
 sword:[17,2,['.w.','.w.','.wg','.wg','.wr','.wg','.wg','.ng','.wg','.wg','nnn','.s.','.N.','.y.']],
 axe:[16,5,['.gg..','wggN.','wggN.','.ggN.','...N.','...N.','...N.','..sN.','...N.','...N.','...N.']],
 scroll:[15,11,['.wwwww','nwwwwn','.wrwbw','.wwrww','.wbwrw','nwwwwn','.wwwww']],
 rope:[15,11,['..nnn.','.n.n.n','.nn.nn','.n.n.n','.nn.nn','..nnn.','....n.','...n..']]};
const BAN={pennant:['ooooooo.','oooyoooo','ooyywooo','oooyoooo','ooooooo.'],wolfban:['ggggggg','gkgggkg','gkkkkkg','gkykykg','gkkkkkg','ggkwkgg','gggkggg','gg...gg'],peakban:['bbbbbbb','bbbwbbb','bbwwwbb','bbgwgbb','bgggggb','ggggggg','BBBBBBB','B..B..B'],shell:['rrrrrrr','rrwwwrr','rwrwrwr','rwwwwwr','rrwwwrr','rrrwrrr','rrrrrrr','r..r..r'],herb:['MMMMMMM','MMmMmMM','MmMmMmM','MMmmmMM','MMMmMMM','MMpmpMM','MMMMMMM','M.....M']};
const HERO0={n:'',skin:1,hair:0,hc:1,head:'hood',cloak:'moss',hand:'stick',ban:'noban'};
const own=w=>w[3]===0||(typeof w[3]==='number'?level()>=w[3]:w[3][1]());
const need=w=>typeof w[3]==='number'?TITLES[w[3]-1][1]:w[3][0];
const STAND=['.....cccccc.....','....cccccccc....','...cccCccCccc...','...ccCccccCcc...','..cccCccccCccc..','..cccCccccCccc..','..ccCccccccCcc..','..CCCCCCCCCCCC..'];
const LEG=[['....NN....NN....','....NN....NN....','...nnn....nnn...'],['....NN....NN....','...nnn....NN....','..........nnn...'],['....NN....NN....','....NN....nnn...','...nnn..........']];
// one figure: o.body sit|stand, o.legs 0-2, o.L and o.R arms down|up|out, o.down crouch, o.ban, o.item, size
function figure(h,o={}){const W=32,H=o.H||32,oy=(o.H?4:8)+(o.down?3:0)+(o.dy||0),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),g=Array.from({length:H},()=>Array(W)),cl=WEAR.find(w=>w[0]===h.cloak)||WEAR[10],sk=SKT[h.skin]||SKT[1],hc=HRC[h.hc]||HRC[1];
 const col={...PAL,c:cl[4],C:cl[5],s:sk[0],S:sk[1],K:PAL.k,h:hc,v:'#4a3a6b'},put=([dx,dy,r],ox=9,o2=oy)=>r.forEach((l,j)=>[...l].forEach((q,i)=>{const X=i+dx+ox,Y=j+dy+o2;if(q!=='.'&&Y>=0&&Y<H&&X>=0&&X<W)g[Y][X]=col[q]}));
 if(BAN[h.ban]&&o.ban){for(let j=1;j<H-2;j++)g[j][3]=PAL.N;put([0,0,BAN[h.ban]],4,3)}
 if(o.body==='stand'){if(!o.down)put([2,19,LEG[o.legs||0]]);put([2,11,STAND]);if(o.L==='up')put([1,4,['ss..','ss..','cc..','cc..','.cc.','.ccc','..cc','..cC']]);if(o.L==='out')put([-2,13,['scccc','scccC']]);if(o.R==='up')put([15,4,['..ss','..ss','..cc','..cc','.cc.','ccc.','cc..','Cc..']]);if(o.R==='out')put([15,13,['cccs','Cccs']])}else{put(LAY.log);put(LAY.body)}
 put(LAY.face);const hr=HAIR[h.hair]||HAIR[0],capd=['helm','cap'].includes(h.head);
 if(hr[1].length&&h.head!=='hood')put([5,4,capd?hr[1].map((r,i)=>i<2?'':r):hr[1]]);if(h.head==='hood'){put(LAY.hood);if(h.hair===2)put([5,4,['','','','','','..h....h..','..hhhhhh..','...hhhh...','....hh....']])}else if(LAY[h.head])put(LAY[h.head]);
 if(o.shut){g[7+oy][8+9]=g[7+oy][8+9];for(const X of[8,11])if(g[7+oy])g[7+oy][X+9]=sk[1]}
 if(LAY[h.hand]&&o.item!==0)put(LAY[h.hand]);
 x.fillStyle='#070d0e';for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(!g[j][i]&&(g[j][i-1]||g[j][i+1]||g[j-1]?.[i]||g[j+1]?.[i]))x.fillRect(i,j,1,1);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(g[j][i]){x.fillStyle=g[j][i];x.fillRect(i,j,1,1)}return c}
const hero=(h=S.hero||HERO0,only=0)=>figure(h,{H:28,ban:!only});
// ---- poses: 9 rows of 4 frames. The same grid is the sprite sheet a person can redraw and load back.
const st=(o={})=>({body:'stand',...o}),POSE={idle:[st(),st(),st({dy:1}),st({dy:1})],walk:[st({legs:1}),st({dy:-1}),st({legs:2}),st({dy:-1})],pick:[st({item:0}),st({R:'out',item:0}),st({R:'up',item:0}),st({R:'up',item:0,dy:-1})],drink:[st({down:1,item:0}),st({down:1,item:0,R:'out',L:'out'}),st({item:0,R:'up',shut:1}),st({item:0,R:'up',shut:1,dy:-1})],hide:[st({item:0,R:'out',L:'out'}),st({down:1,item:0,R:'out',L:'out'}),st({down:1,item:0,R:'out',dy:1}),st({item:0})],open:[st({down:1,item:0}),st({down:1,item:0,R:'out'}),st({item:0,R:'out',L:'out'}),st({item:0,R:'up',L:'up',dy:-1})],sleep:[{shut:1},{shut:1,dy:1},{shut:1,dy:1},{shut:1}],cheer:[st({R:'up',L:'up',item:0,dy:1}),st({R:'up',L:'up',item:0,dy:-2}),st({R:'up',L:'up',item:0,dy:-4,legs:1}),st({R:'up',L:'up',item:0,dy:-2,legs:2})],sit:[{},{},{dy:1},{dy:1}]};
const PROW=Object.keys(POSE);let SHEET=null;const _fc={};
function frame(name,i){i=((i%4)+4)%4;if(SHEET&&!RP?.t.he){const c=SHEET.width/4;return{im:SHEET,sx:i*c,sy:PROW.indexOf(name)*c,s:c}}const he=RP?.t.he||S.hero,k=JSON.stringify(he||0)+name+i;return{im:_fc[k]||(_fc[k]=figure(he||HERO0,POSE[name][i])),sx:0,sy:0,s:32}}
const drawF=(x,name,i,X,Y,z)=>{const f=frame(name,i);x.imageSmoothingEnabled=false;x.drawImage(f.im,f.sx,f.sy,f.s,f.s,Math.round(X),Math.round(Y),z,z)};
const loadSheet=async()=>{if(!S.sheet){SHEET=null;return}const im=new Image();im.src=S.sheet;try{await im.decode();SHEET=im}catch(e){SHEET=null}};
ACT.sheetout=()=>{const k=4,c=document.createElement('canvas');c.width=128*k;c.height=32*k*PROW.length;const x=c.getContext('2d');x.imageSmoothingEnabled=false;PROW.forEach((n,r)=>{for(let i=0;i<4;i++)x.drawImage(figure(S.hero||HERO0,POSE[n][i]),i*32*k,r*32*k,32*k,32*k)});c.toBlob(b=>dl('lumbre-traveler-sheet.png',b,'image/png'))};
ACT.sheetoff=()=>{S.sheet='';SHEET=null;save();ACT.art()};
ACT.art=()=>{open(`<h1>Your own art</h1><p>Save the sprite sheet, redraw it, and load it back. Your figure then plays every move in the trip replay.</p><ul class="c"><li>PNG with a clear background: 4 frames across, ${PROW.length} rows down, every cell a square of the same size.</li><li>Rows, from the top: ${PROW.join(', ')}.</li><li>Feet near the bottom of the cell, facing you.</li></ul>${S.sheet?`<div class="hpv"><img class="px" alt="Your sheet" style="max-width:100%;max-height:300px" src="${S.sheet}"></div>`:''}${btn('sheetout','Save the sprite sheet','','go w')}<label class="btn w" style="color:var(--tx)">Load my sheet<input type="file" id="sh" accept="image/png,image/webp" style="position:absolute;opacity:0;width:1px"></label>${S.sheet?btn('sheetoff','Go back to the built-in traveler'):''}`,'art');
 $('#sh').onchange=async e=>{try{const im=new Image();im.src=URL.createObjectURL(e.target.files[0]);await im.decode();const c=im.width/4;if(Math.abs(im.height-c*PROW.length)>2)return toast(`The sheet must be 4 across and ${PROW.length} down, in squares`);const k=document.createElement('canvas'),z=Math.min(96,Math.round(c));k.width=z*4;k.height=z*PROW.length;const x=k.getContext('2d');x.imageSmoothingEnabled=z<c&&c%z!==0;x.drawImage(im,0,0,k.width,k.height);const u=k.toDataURL('image/png');if(u.length>9e5)return toast('That image is too heavy. Use smaller cells, 96 pixels at most.');S.sheet=u;save();await loadSheet();ACT.art();toast('Your traveler is in')}catch(x){toast('I could not read that image')}}};
let _h,_hk='';const heroC=()=>{const k=JSON.stringify(S.hero||0);return _hk===k?_h:(_hk=k,_h=hero())};
// what was just earned (called after every gain)
function earned(){const all=WEAR.filter(own).map(w=>w[0]);if(!S.got){S.got=WEAR.filter(w=>w[3]===0).map(w=>w[0])}const nw=all.filter(i=>!S.got.includes(i));if(nw.length){S.got.push(...nw);S.fresh=[...(S.fresh||[]),...nw];save()}return nw.map(i=>WEAR.find(w=>w[0]===i)[2])}
const ADV='Advice, not instructions. A photo check can be wrong. Never eat or drink something because this app, or a person using it, says so.';
const adv=()=>`<p class="adv">${ADV}</p>`;
let HT='head';
ACT.hero=(a)=>{const first=!S.hero;S.hero=S.hero||{...HERO0};earned();save();const h=S.hero,F=S.fresh||[],pic=(o)=>hero({...h,...o},1).toDataURL(),mini=w=>w[1]==='cloak'?`<i class="sw" style="background:linear-gradient(135deg,${w[4]} 50%,${w[5]} 50%)"></i>`:w[1]==='ban'?`<img class="px" alt="" width="64" height="56" src="${hero({...h,ban:w[0]}).toDataURL()}">`:`<img class="px" alt="" width="64" height="56" src="${pic({[w[1]]:w[0]})}">`;
 const dots=(k,L)=>L.map((c,i)=>`<button class="dot" style="background:${c}" data-do="hset" data-a="${k},${i}" aria-label="${k==='skin'?'Skin':'Hair color'} ${i+1}" aria-pressed="${h[k]===i}"></button>`).join(''),T=[['head','Hats'],['cloak','Cloaks'],['hand','In hand'],['ban','Banners']],y=sheet.hidden?0:sheet.scrollTop;
 open(`<h1>${first||a==='new'?'Who sits at this fire?':'Your traveler'}</h1><div class="hpv"><img class="px" id="hp" alt="Your traveler" width="224" height="196" src="${hero(h).toDataURL()}"></div>
 <label>Name<input type="text" id="hn" maxlength="16" value="${esc(h.n)}" placeholder="Traveler" autocomplete="off"></label>
 <h3 style="margin-top:14px">Skin and hair</h3><div class="wrap" style="margin-top:8px">${dots('skin',SKT.map(s=>s[0]))}</div><div class="wrap" style="margin-top:8px">${HAIR.map((r,i)=>`<button class="chip" data-do="hset" data-a="hair,${i}" aria-pressed="${h.hair===i}">${r[0]}</button>`).join('')}</div>${h.hair!==4?`<div class="wrap" style="margin-top:8px">${dots('hc',HRC)}</div>`:''}${h.head==='hood'&&h.hair!==2?'<p class="mu sm">The hood hides the hair.</p>':''}
 <div class="wrap" style="margin:18px 0 10px">${T.map(t=>`<button class="chip" data-do="htab" data-a="${t[0]}" aria-pressed="${HT===t[0]}">${t[1]}${WEAR.some(w=>w[1]===t[0]&&F.includes(w[0]))?' (new)':''}</button>`).join('')}</div>
 <div class="wear">${WEAR.filter(w=>w[1]===HT).map(w=>own(w)?`<button data-do="hset" data-a="${w[1]},${w[0]}" aria-pressed="${h[w[1]]===w[0]}">${mini(w)}<b>${w[2]}</b>${F.includes(w[0])?'<span class="new">New</span>':''}</button>`:`<div class="lock">${mini(w)}<b>${w[2]}</b><span>${typeof w[3]==='number'?'At '+need(w):need(w)}</span></div>`).join('')}</div>
 ${btn('hdone','Sit by the fire','','go w')}${btn('art','Use my own art')}<p class="mu sm">Only for looks. You earn them with quests, lessons and finds. Nothing you need to stay alive is ever locked.</p>${adv()}`,'hero',()=>{ACT.hero()});
 S.fresh=F.filter(i=>WEAR.find(w=>w[0]===i)?.[1]!==HT);save();sheet.scrollTop=y;$('#hn').oninput=e=>{h.n=e.target.value.trim().slice(0,16);save()}};
ACT.hset=a=>{const[k,v]=a.split(',');S.hero[k]=['skin','hair','hc'].includes(k)?+v:v;save();ACT.hero()};
ACT.htab=t=>{HT=t;ACT.hero()};ACT.hdone=()=>{closeSheet();go('hearth')};
