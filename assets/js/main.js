{
/* models come from _data/models.yml (injected by the layout as window.PVK_MODELS) */
const M=window.PVK_MODELS||[];
const $=s=>document.querySelector(s);
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();


/* hero demo: P&O operating point replaying the real backward/forward check */
const FWD=[[0,0.116],[0.3,0.100],[1,0.089],[5,0.0845],[10,0.0795],[15,0.0745],[20,0.0695],[25,0.0645],[30,0.0585],[35,0.0525],[37.5,0.0496],[40,0.0462],[45,0.0400],[50,0.034],[55,0.028],[60,0.022],[65,0.016],[70,0.0105],[75,0.0055],[80,0.0018],[82.26,0]];
const BWD=[[0,0.0923],[5,0.0895],[10,0.0865],[15,0.0835],[20,0.0795],[25,0.0755],[30,0.0705],[35,0.064],[40,0.057],[43,0.0535],[45,0.0505],[50,0.043],[55,0.036],[60,0.029],[65,0.022],[70,0.0155],[75,0.0095],[80,0.004],[83.39,0]];
const jAt=(c,v)=>{if(v<=0)return c[0][1];for(let i=0;i<c.length-1;i++){const a=c[i],b=c[i+1];if(v>=a[0]&&v<=b[0])return a[1]+(b[1]-a[1])*(v-a[0])/(b[0]-a[0])}return 0};
const PX=v=>52+v*2.98,PY=j=>256-j/0.15*244;
const line=c=>c.map((p,i)=>(i?'L':'M')+PX(p[0]).toFixed(1)+' '+PY(p[1]).toFixed(1)).join('');
const marks=c=>{let d='';for(let v=0;v<=c[c.length-1][0];v+=2.5){const x=PX(v),y=PY(jAt(c,v));d+=`M${(x-3).toFixed(1)} ${(y-3).toFixed(1)}h6v6h-6z`}return d};
const djv=$('#djv');
{let g='<path d="M52 12V256H350" stroke="var(--mute)" fill="none"/>';
 for(const j of [0.03,0.06,0.09,0.12,0.15])g+=`<path d="M52 ${PY(j)}H350" stroke="var(--line)"/><text x="46" y="${PY(j)+4}" text-anchor="end">${j.toFixed(2)}</text>`;
 for(const v of [20,40,60,80,100])g+=`<path d="M${PX(v)} 12V256" stroke="var(--line)"/><text x="${PX(v)}" y="272" text-anchor="middle">${v}</text>`;
 g+=`<text x="46" y="260" text-anchor="end">0</text><text x="201" y="294" text-anchor="middle" class="ax">Voltage (V)</text><text x="12" y="134" text-anchor="middle" class="ax" transform="rotate(-90 12 134)">J (mA/cm²)</text>`;
 g+=`<path d="M52 ${PY(0.0496)}H${PX(37.5)}M52 ${PY(0.0535)}H${PX(43)}" stroke="#c8352b" stroke-dasharray="4 4" fill="none"/>`;
 g+=`<path d="${line(FWD)}" stroke="var(--ink)" stroke-width="1.8" fill="none"/><path d="${marks(FWD)}" fill="var(--ink)"/>`;
 g+=`<path d="${line(BWD)}" stroke="#c8352b" stroke-width="1.8" fill="none"/><path d="${marks(BWD)}" fill="var(--bg)" stroke="#c8352b" stroke-width="1.3"/>`;
 g+=`<circle cx="${PX(37.5)}" cy="${PY(0.0496)}" r="5.5" fill="#c8352b"/><circle cx="${PX(43)}" cy="${PY(0.0535)}" r="7" fill="var(--bg)" stroke="#c8352b" stroke-width="2.5"/><text x="${PX(43)+12}" y="${PY(0.0535)-10}" font-weight="700" style="fill:#c8352b">MPP</text>`;
 g+=`<circle class="halo" id="opH" r="10" fill="#e8712b"/><circle id="op" r="6.5" fill="#e8712b" stroke="#fff" stroke-width="2"/>`;
 djv.innerHTML=g}
const sim={k:0,V:10,dir:1,Pp:0,P:0,J:0};
const opH=$('#op'),opHalo=$('#opH'),flows=document.querySelectorAll('.stage .flow');
const paint=()=>{const J=sim.J||jAt(BWD,sim.V),P=sim.P||sim.V*J,x=PX(sim.V),y=PY(jAt(BWD,sim.V));
 for(const c of [opH,opHalo]){c.setAttribute('cx',x.toFixed(1));c.setAttribute('cy',y.toFixed(1))}
 $('#dv').textContent=sim.V.toFixed(1);$('#dj').textContent=J.toFixed(4);$('#dpw').textContent=P.toFixed(2);
 flows.forEach(f=>f.style.opacity=(0.3+0.7*Math.min(1,J/0.09)).toFixed(2))};
const tick=()=>{sim.k++;if(sim.k%300===0)Object.assign(sim,{V:10,dir:1,Pp:0});if(sim.k%5)return;
 const J=jAt(BWD,sim.V)*(1+(Math.random()-0.5)*0.004),P=sim.V*J;
 if(P<sim.Pp)sim.dir=-sim.dir;sim.Pp=P;sim.V=Math.min(Math.max(sim.V+sim.dir,1),82.39);sim.J=J;sim.P=P;paint()};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let paused=reduce,visible=true;
if(reduce)Object.assign(sim,{V:43});
paint();
setInterval(()=>{if(!paused&&visible)tick()},100);
const dbtn=$('#dpause'),demo=$('#demo');
const setP=p=>{paused=p;dbtn.textContent=p?'Resume':'Pause';dbtn.setAttribute('aria-pressed',p);$('#dstat').textContent=p?'Paused':'Tracking';demo.classList.toggle('paused',p)};
setP(paused);dbtn.addEventListener('click',()=>setP(!paused));
const ioD=new IntersectionObserver(e=>{visible=e[0].isIntersecting});ioD.observe(demo);

/* envelopes */
const env=$('#env');let dev={v:12,i:40};
const STD=M.filter(m=>!m.on_demand),OD=M.find(m=>m.on_demand);
const pick=(v,i,ff)=>{const p=ff*v*i/1000;
 if(v<=0||i<=0)return{m:null,t:'Enter Voc and Isc',r:'',p};
 for(const m of STD){if((m.i_max_ma==null||i<=m.i_max_ma)&&v<=m.v_max&&(m.p_max_w==null||p<=m.p_max_w))return{m:m.id,t:m.name,r:m.fit,p}}
 if(OD&&v<=OD.v_max)return{m:OD.id,t:OD.name+' (on demand)',r:OD.fit,p};
 return{m:OD?OD.id:null,t:'Talk to us',r:'Voc above '+(OD?OD.v_max:250)+' V: possible as a build on demand.',p}};
const drawEnv=()=>{const W=env.clientWidth,H=env.clientHeight,nar=W<520,m={l:52,r:16,t:34,b:44};
 const x=v=>m.l+v/260*(W-m.l-m.r),y=i=>H-m.b-Math.log10(i)/Math.log10(3000)*(H-m.t-m.b);
 const reg=(I,V,P)=>{const vk=Math.min(V,P/(I/1000));let s=`M${x(0)},${y(1)}L${x(0)},${y(I)}L${x(vk)},${y(I)}`;for(let v=vk;v<=V;v+=1)s+=`L${x(v)},${y(Math.min(I,P/v*1000))}`;return s+`L${x(V)},${y(P/V*1000)}L${x(V)},${y(1)}Z`};
 let g=`<defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="7" stroke="var(--hv)" stroke-width="2" opacity=".55"/></pattern></defs>`;
 const IMAX=3000;
 for(const md of [...M].reverse()){const d=reg(md.i_max_ma||IMAX,md.v_max,md.p_max_w||1e9);
  g+=md.on_demand?`<path d="${d}" fill="url(#hatch)"/>`:`<path d="${d}" fill="${md.swatch}"${md.id==='hv'?' opacity=".9"':''}/>`}
 for(const i of [1,10,100,1000])g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${y(i)}" y2="${y(i)}" stroke="currentColor" opacity=".18"/><text x="${m.l-6}" y="${y(i)+4}" text-anchor="end">${i}</text>`;
 for(const v of nar?[0,100,200]:[0,50,100,150,200,250])g+=`<text x="${x(v)}" y="${H-m.b+18}" text-anchor="middle">${v}</text>`;
 g+=`<text x="${W-m.r}" y="${H-8}" text-anchor="end">Voc (V)</text><text x="${m.l}" y="${m.t-12}">Isc (mA, log)</text>`;
 for(const md of M){const c=md.chart;if(!c)continue;const t=nar?c.short:c.label,vx=nar&&c.at_v_short?c.at_v_short:c.at_v;
  g+=md.on_demand?`<text x="${x(vx)}" y="${y(c.at_ma)}" text-anchor="middle" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">${t}</text>`
   :`<text x="${x(vx)}" y="${y(c.at_ma)}" text-anchor="middle" font-weight="600" style="fill:${c.ink}">${t}</text>`}
 const dv=Math.min(Math.max(dev.v,0),258),di=Math.min(Math.max(dev.i,1),2900);
 g+=`<circle cx="${x(dv)}" cy="${y(di)}" r="8" fill="var(--acc)" stroke="var(--bg)" stroke-width="3"/><text x="${x(dv)+(dv>200?-12:12)}" y="${y(di)-10}" text-anchor="${dv>200?'end':'start'}" font-weight="600" style="paint-order:stroke;stroke:var(--bg);stroke-width:4px">your device</text>`;
 env.innerHTML=g};
const roE=new ResizeObserver(drawEnv);roE.observe(env);
const upd=()=>{const v=+$('#voc').value,i=+$('#isc').value,ff=+$('#ff').value||.7;dev={v,i};const r=pick(v,i,ff);
 $('#res').innerHTML=`<span class="mute" style="font-size:14px">Recommended</span><strong>${r.t}</strong><span style="font-size:15px">${r.r} P<sub>MPP</sub> ≈ <span style="white-space:nowrap">${r.p.toFixed(r.p<1?3:2)} W</span></span>`;drawEnv()};
const P=[['Single cell',1.05,25,.7],['Minimodule',12,40,.7],['ParaSol module',150,35,.65],['Large module',40,400,.7]];
$('#presets').innerHTML=P.map((p,k)=>`<button class="btn ghost" type="button" data-k="${k}" style="min-height:40px;padding:0 12px;font-size:14px">${p[0]}</button>`).join('');
$('#presets').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const p=P[b.dataset.k];$('#voc').value=p[1];$('#isc').value=p[2];$('#ff').value=p[3];upd()});
['voc','isc','ff'].forEach(id=>$('#'+id).addEventListener('input',upd));upd();
const f=$('#q');f.addEventListener('submit',async e=>{e.preventDefault();
 if(f.action.includes('YOUR_FORM_ID')){$('#sent').textContent='Mockup: the form endpoint is not configured yet (see README.md).';return}
 $('#sent').textContent='Sending…';
 try{const r=await fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});
  $('#sent').textContent=r.ok?'Thank you. We will reply within a few working days.':'Could not send. Please write to info@perovskino.com';if(r.ok)f.reset()}
 catch(err){$('#sent').textContent='Could not send. Please write to info@perovskino.com'}});
/* photos: drop files with these names into assets/img/ and they replace the placeholders */
document.querySelectorAll('.ph[data-img]').forEach(b=>{const im=new Image();im.onload=()=>{im.alt=b.querySelector('b')?.textContent.replace(/^[^:]*:\s*/,'')||'';b.replaceWith(Object.assign(im,{className:'photo'}))};im.src=b.dataset.img});
document.querySelectorAll('.ph[data-img]').forEach(b=>b.insertAdjacentHTML('beforeend',`<code style="font-size:12px;opacity:.75">${b.dataset.img}</code>`));
}
