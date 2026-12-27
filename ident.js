// Photo ID that runs on the phone. Image model: BioCLIP (MIT). The small "head" on top was trained once per country, on the plants of its areas.
const ID={ses:null,head:null};const AIC='lumbre-ai-1';
const AIF=['ai/ort.wasm.min.js','ai/ort-wasm-simd-threaded.mjs','ai/ort-wasm-simd-threaded.wasm','ai/bioclip_q.onnx'];
// a part of his brain that did not load (a phone short of memory) gets more tries: after 15 seconds, 30, 60, up to 5 minutes
function aiFail(o){o.off=true;o.p=null;o.fl=(o.fl||0)+1;setTimeout(()=>{o.off=false},Math.min(15e3*2**(o.fl-1),3e5))}
async function aiReady(F=AIF){if(!('caches'in window))return false;const c=await caches.open(AIC);for(const f of F)if(!await c.match(f))return false;return true}
async function aiDownload(cb,F=AIF,tot=105e6){const c=await caches.open(AIC);let got=0;for(const f of F){if(await c.match(f)){continue}const r=await fetch(f);if(!r.ok)throw Error('Could not download '+f);const h=r.headers.get('content-type')||'',rd=r.body.getReader(),parts=[];for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;cb(Math.min(.99,got/tot))}
  await c.put(f,new Response(new Blob(parts),{headers:{'content-type':f.endsWith('js')?'text/javascript':f.endsWith('wasm')?'application/wasm':h||'application/octet-stream'}}))}cb(1);navigator.storage?.persist?.()}
async function aiRuntime(){if(!window.ort)await new Promise((a,b)=>{const s=document.createElement('script');s.src='ai/ort.wasm.min.js';s.onload=a;s.onerror=()=>b(Error('AI runtime missing'));document.head.append(s)});
 ort.env.wasm.wasmPaths=new URL('ai/',location.href).href;ort.env.wasm.numThreads=1}
async function aiLoad(){if(ID.ses)return;await aiRuntime();const h=await(await fetch(`ai/head_${AR.cc}.json`)).json(),raw=atob(h.w),u=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);h.W=new Float32Array(u.buffer);ID.head=h;
 ID.ses=await ort.InferenceSession.create(new Uint8Array(await(await fetch('ai/bioclip_q.onnx')).arrayBuffer()),{executionProviders:['wasm']})}
async function identify(img){await aiLoad();const w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,s=Math.min(w,h);let c=document.createElement('canvas'),z=s;c.width=c.height=Math.min(z,896);c.getContext('2d').drawImage(img,(w-s)/2,(h-s)/2,s,s,0,0,c.width,c.width);
 while(c.width>448){const d=document.createElement('canvas');d.width=d.height=c.width/2|0;d.getContext('2d').drawImage(c,0,0,d.width,d.width);c=d}
 const e=document.createElement('canvas');e.width=e.height=224;const x=e.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(c,0,0,224,224);const p=x.getImageData(0,0,224,224).data,t=new Float32Array(150528),M=[.48145466,.4578275,.40821073],S=[.26862954,.26130258,.27577711];
 for(let i=0;i<50176;i++)for(let k=0;k<3;k++)t[k*50176+i]=(p[i*4+k]/255-M[k])/S[k];
 const v=(await ID.ses.run({pixel_values:new ort.Tensor('float32',t,[1,3,224,224])})).image_embeds.data;let n=0;for(const q of v)n+=q*q;n=Math.sqrt(n);const H=ID.head,C=H.classes.length,z2=new Float64Array(C);let mx=-1e9;
 for(let j=0;j<C;j++){let a=H.b[j];for(let i=0;i<512;i++)a+=v[i]/n*H.W[i*C+j];z2[j]=a;mx=Math.max(mx,a)}let sum=0;for(let j=0;j<C;j++){z2[j]=Math.exp(z2[j]-mx);sum+=z2[j]}
 return H.classes.map((s,j)=>({s,p:z2[j]/sum})).sort((a,b)=>b.p-a.p)}
