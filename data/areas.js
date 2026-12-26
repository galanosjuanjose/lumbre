// One entry per area. The guide, the rules, the map and Brais all read from here. Changing area reloads the app.
// Fields: bb = map box (west, south, east, north). em = emergency number. po = poison line [shown, to dial, label]. sub = words to swap in all texts.
// les = lesson steps to replace ('aid.0': [title, text]), law, quiz ('fire.2': question), int = answers of Brais to replace, tri = tricks to replace.
const AREAS={
xures:{id:'xures',n:'Serra do Xurés',where:'Ourense, Galicia',cc:'es',tz:'Europe/Madrid',tzn:'Spain time',bb:[-8.28,41.79,-7.80,42.06],kx:41.92,home:{la:41.8745,lo:-8.0790,n:'Lobios',t:'Lobios, next to the park'},demo:[41.87,-8.16],z0:3200,sky:[41.795,-8.20],
 em:'112',emt:'Try it even with no bars: 112 can use any network in range.',po:['915 620 420','+34915620420','Poison line, Spain, 24 h'],cr:['024','024','In Spain, <b>024</b> is free, private and open day and night.'],
 rt:'Rules of Xurés park',rs:'Vivac yes. Tents, tarps and fires no.',rf:'From the <a target="_blank" rel="noopener" href="https://www.xunta.gal/dog/Publicados/2022/20220307/AnuncioG0532-170222-0001_es.html">2022 park plan</a>. Rules change and fire season closes areas: call the office before each trip.',
 leg:'Green dashed line: the park. Purple dots: Portugal’s Peneda-Gerês park, with other rules.',sn:'The reserve zone is not on this map. Call 988 788 761 to check your spot.',fireNo:'Banned here and it can start a wildfire. Only if the cold could kill you, on bare ground, with no wind.',fires:'Fires are banned in the park.',
 zone:z=>z==='park'?['mid','Inside the park: vivac in the open is allowed for one night, but not in the reserve zone, which is not on this map.']:z==='geres'?['bad','Portugal’s national park. Overnight stays are limited. Ask ICNF first.']:['bad','Outside the park. In Galicia free camping is banned, so ask the owner or the town hall.'],rules:null}
};
