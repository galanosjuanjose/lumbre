// Pixel icons as text grids. One letter = one color. Used on the map and in the interface.
const PAL={k:'#0c1416',w:'#efe8d2',g:'#8c9a93',d:'#4b5a57',o:'#f08a35',y:'#ffd061',r:'#e2574c',b:'#58aed0',B:'#2f6f96',m:'#8fb35a',M:'#54743a',n:'#9a6a42',N:'#5f4029',p:'#b98adf'};
const SPR={
fire:['....o.....','...oo.....','...ooo.o..','..ooyo.oo.','.oooyyooo.','.ooyyyyoo.','.ooywwyoo.','..oywwyo..','.NnNnnNnN.','N..NnnN..N'],
drop:['....b.....','....bb....','...bbb....','..bbbbb...','..bwbbbb..','.bwbbbbb..','.bwbbbbB..','.bbbbbBB..','..bbbBB...','...BBB....'],
tent:['....w.....','....ww....','...mwwm...','...mwwm...','..mmkkmm..','..mmkkmm..','.mmkkkkmm.','.mMkkkkMm.','mMMkkkkMMm','NNNNNNNNNN'],
knot:['..nnn.....','.n...n....','.n...nnnn.','.n..nn...n','..nnn.n..n','...n..nnn.','..n.nnn...','.n....n...','n......n..','n......n..'],
compass:['..gggggg..','.gkkkkkkg.','gkkkrrkkkg','gkkkrrkkkg','gkkrrrrkkg','gkkwwwwkkg','gkkkwwkkkg','gkkkwwkkkg','.gkkkkkkg.','..gggggg..'],
heart:['.rrr..rrr.','rrwrrrrrrr','rwrrrwrrrr','rrrrwwrrrr','rrrwwwwrrr','.rrrwwrrr.','..rrwrrr..','...rrrr...','....rr....','..........'],
leaf:['.........mm.','......mmmmm.','....mmmMmmm.','...mmmMmmmm.','..mmmMmmmm..','..mmMmmmmm..','.mmMmmmmm...','.mMmmmmm....','.Mmmmmm.....','.n..........','n...........','............'],berry:['....M.....','...MmM....','..M.m.....','..pp..pp..','.ppwppwpp.','.pppppppp.','..ppwppp..','.pppppppp.','.pp.pp.pp.','..........'],
knife:['........ww','.......wwg','......wwg.','.....wwg..','....wwg...','.dd.wg....','..dnd.....','..nNd.....','.nN..d....','nN........'],
map:['.ww...www.','wmmwwwbbmw','wmmmwbbmmw','wmmmbbmmmw','wmrmbwmmmw','wmmbbwmrmw','wmbbmwmmmw','wbbmmwwmmw','.ww....www','..........'],
ear:['...mmmm...','..mwwwwm..','.mwkkkkwm.','.mwkwwkwm.','..mkwkkwm.','...kwwkm..','...mwkm...','..mwkm....','..mwm.....','...m......'],
eye:['..........','...wwww...','.wwmmmmww.','wwmmkkmmww','wwmkkwkmww','wwmkkkkmww','.wwmkkmww.','...wwww...','..........','..........'],
book:['..........','nnnn.nnnnn','nwwwnwwwwn','nwgwnwggwn','nwwwnwwwwn','nwgwnwggwn','nwwwnwwwwn','nnnnnnnnnn','.NNN.NNNN.','..........'],
skull:['..wwwwww..','.wwwwwwww.','.wwwwwwww.','.wkkwwkkw.','.wkkwwkkw.','.wwwkkwww.','..wwwwww..','..wkwkww..','..wkwkww..','..........'],
hut:['.....n....','....nNn...','...nNNNn..','..nNNNNNn.','.nNNNNNNNn','.ggggggggg','.gdgkkgdgg','.ggwkkgwgg','.gdgkkggdg','.ggwkkgwgg'],
peak:['..........','....w.....','...www....','...wwgw...','..ggwgg...','..gggggdd.','.gggggdddd','.ggggddddd','gggggddddd','..........'],
cave:['...gggg...','..ggggdg..','.ggkkkkgg.','.gkkkkkkg.','ggkkkkkkgg','gdkkkkkkdg','ggkkkkkkgg','gdkkkkkkgg','ddkkkkkkdd','..........'],
fall:['ggg..ggggg','gggbbggggg','ggdbwbgggg','.gdbwbdgg.','..dbwbd...','..dwbbd...','..dbwbd...','.wbwbwbw..','bbwbbwbbb.','..........'],
cross:['..........','...rrrr...','...rwwr...','.rrrwwrrr.','.rwwwwwwr.','.rwwwwwwr.','.rrrwwrrr.','...rwwr...','...rrrr...','..........'],
house:['....r.....','...rrr....','..rrrrr...','.rrrrrrr..','rrrrrrrrr.','.wwwwwww..','.wkwwwkw..','.wwwNwww..','.wwwNwww..','..........'],
chest:['..........','.nnnnnnnn.','nNNNNNNNNn','nNNNyyNNNn','nnnnyynnnn','nNNNkyNNNn','nNNNyyNNNn','nNNNNNNNNn','nnnnnnnnnn','..........'],
star:['....y.....','....y.....','...yyy....','yyyywyyyy.','.yywwwyy..','..ywwwy...','..yyyyy...','.yyy.yyy..','.y.....y..','..........'],
me:['...kkkk...','..kwwwwk..','.kwoooowk.','kwooyyoowk','kwoyyyyowk','kwoyyyyowk','kwooyyoowk','.kwoooowk.','..kwwwwk..','...kkkk...'],
view:['..........','.yy....yy.','.yyy..yyy.','.dddddddd.','dbbddddbbd','dbwbddbwbd','dbbbddbbbd','.ddd..ddd.','..........','..........'],
camp:['.....w....','.....N....','....yyy...','...yyyyy..','..yyykyyy.','..yykkkyy.','.yyykkkyyy','.yykkkkkyy','NNNNNNNNNN','..........'],
gear:['...nnnn...','..n....n..','.mmmmmmmm.','.mMMMMMMm.','.mmmyymmm.','.mMMyyMMm.','.mMMMMMMm.','.mmmmmmmm.','.mMMMMMMm.','..mmmmmm..'],
fox:['..........','o......o..','oo....oo..','oooooooo..','okoooko..o','owwwwwwo.o','.owkwwo.oo','..oooooooo','..oooooow.','..o.o.o.o.'],
keeper:['..MMMM....','.MmmmmM...','.MnnnnM.N.','.MknnkM.N.','.MnnnnMgNg','.MwwwwMyoy','MMwwwwMyoy','MMMwwMMgNg','MMMMMMMM..','MMMMMMMM..'],
owl:['.nn....nn.','.nnnnnnnn.','.nyyNNyyn.','.nykNNkyn.','.nyyooyyn.','.nNNNNNNn.','.nNwNNwNn.','..nNwwNn..','..nnnnnn..','...o..o...'],
wolf:['g......g..','gg....gg..','gggggggg..','gygggggy..','gwwwwwwg.g','.gwkkwg.gg','..wwwgggg.','..gggggggd','..ggggggdd','..g.g.g.d.']
};
const _sc={};
function sprite(n){ if(_sc[n])return _sc[n]; const g=SPR[n]||SPR.star,c=document.createElement('canvas');c.width=12;c.height=12;const x=c.getContext('2d');
 const at=(i,j)=>(g[j]&&g[j][i]&&g[j][i]!=='.');
 x.fillStyle='#070d0e';for(let j=-1;j<11;j++)for(let i=-1;i<11;i++)if(!at(i,j)&&(at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1)))x.fillRect(i+1,j+1,1,1);
 g.forEach((r,j)=>[...r].forEach((q,i)=>{if(q!=='.'){x.fillStyle=PAL[q];x.fillRect(i+1,j+1,1,1)}}));return _sc[n]=c}
const _su={};
const ico=(n,s=36)=>`<img class="px" alt="" width="${s}" height="${s}" src="${_su[n]||(_su[n]=sprite(n).toDataURL())}">`;
