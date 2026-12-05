/* MBS how-to video engine. A video page defines window.V and calls initVideo().
   Everything is a pure function of time t (seconds): window.seek(t) draws one frame, so render.js can capture deterministically.
   V = { dur, steps:[{n,a,b,title,lines:[[t,html]],tip:[t,html]}], layers:[[sel,a,b,fade]], moves:[[sel,[[t,x,y,s]...]]],
         types:[[sel,text,a,b]], cursor:{show:[[a,b]], keys:[[t,sel|[x,y]]], clicks:[t]}, taps:[[sel,t]], rings:[[sel,a,b]], hooks:[fn(t)] } */
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const prog=(t,a,b)=>ease(clamp((t-a)/(b-a)));
const fadeWin=(t,a,b,f=.35)=>(t<a||t>=b)?0:Math.min(a<=0?1:clamp((t-a)/f),clamp((b-t)/f));
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let STAGE;
function rectOf(sel){const e=typeof sel==='string'?$(sel):sel;const r=e.getBoundingClientRect(),s=STAGE.getBoundingClientRect();return {x:r.left-s.left,y:r.top-s.top,w:r.width,h:r.height}}
function center(sel){if(Array.isArray(sel))return {x:sel[0],y:sel[1]};const r=rectOf(sel);return {x:r.x+r.w/2,y:r.y+r.h/2}}

function initVideo(){
  STAGE=$('#stage');
  const V=window.V, total=Math.max(...V.steps.map(s=>s.n));
  // build step panels
  for(const s of V.steps){
    const d=document.createElement('div');d.className='step';d.id='step'+s.n;
    d.innerHTML=`<div class="k"><b>${s.n}</b>Step ${s.n} of ${total}</div><h2>${s.title}</h2>`+
      s.lines.map(l=>`<div class="ln"><i></i><div>${l[1]}</div></div>`).join('')+(s.tip?`<div class="tip">${s.tip[1]}</div>`:'');
    STAGE.appendChild(d);
  }
  const pr=document.createElement('div');pr.id='prog';pr.innerHTML='<span></span>'.repeat(total);STAGE.appendChild(pr);
  STAGE.insertAdjacentHTML('beforeend',`<svg id="cursor" viewBox="0 0 34 44"><path d="M3 2 L3 34 L11 26 L17 40 L23 37 L17 24 L29 24 Z" fill="#fff" stroke="#111" stroke-width="2.4" stroke-linejoin="round"/></svg>`);
  window.seek=t=>draw(t);
  draw(0);
}

function draw(t){
  const V=window.V;
  const op=new Map();
  for(const [sel,a,b,f] of V.layers) $$(sel).forEach(e=>op.set(e,Math.max(op.get(e)||0,fadeWin(t,a,b,f??.35))));
  op.forEach((o,e)=>{e.style.opacity=o;e.style.visibility=o?'visible':'hidden'});
  for(const [sel,keys] of V.moves){
    const e=$(sel);let k=keys[0];
    for(let i=1;i<keys.length;i++){const [t1]=keys[i];if(t>=t1){k=keys[i];continue}
      const p0=keys[i-1];const span=keys[i][4]??.9;const pp=prog(t,t1-span,t1);
      if(t>t1-span){k=p0.map((v,j)=>j===0?t:v+(keys[i][j]-v)*pp)}break}
    e.style.transform=`translate(${k[1]}px,${k[2]}px) scale(${k[3]??1})`;
  }
  for(const [sel,text,a,b] of V.types){
    const e=$(sel);const n=Math.round(text.length*clamp((t-a)/(b-a)));
    if(t<a){e.textContent=e.dataset.ph||'';e.classList.toggle('phd',!!e.dataset.ph);e.classList.remove('caret')}
    else{e.textContent=text.slice(0,n);e.classList.remove('phd');e.classList.toggle('caret',t<b+.6&&t>=a)}
  }
  // steps + progress
  let cur=0;
  for(const s of V.steps){
    const e=$('#step'+s.n),o=fadeWin(t,s.a,s.b,.45);e.style.opacity=o;
    e.style.transform=`translateY(${(1-clamp((t-s.a)/.45))*24}px)`;
    if(t>=s.a&&t<s.b)cur=s.n;
    const lns=e.querySelectorAll('.ln');s.lines.forEach((l,i)=>{const p=prog(t,l[0],l[0]+.5);lns[i].style.opacity=p;lns[i].style.transform=`translateX(${(1-p)*-20}px)`});
    if(s.tip){const p=prog(t,s.tip[0],s.tip[0]+.5);e.querySelector('.tip').style.opacity=p}
  }
  const first=V.steps[0].a,last=Math.max(...V.steps.map(s=>s.b));
  $('#prog').style.opacity=fadeWin(t,first,last,.5);
  $$('#prog span').forEach((e,i)=>{e.className=i+1===cur?'on':i+1<cur?'done':''});
  // rings
  $$('.ring').forEach(e=>e.remove());
  for(const [sel,a,b] of V.rings){const o=fadeWin(t,a,b,.3);if(!o)continue;const r=rectOf(sel),pad=10+Math.sin((t-a)*6)*3;
    const d=document.createElement('div');d.className='ring';Object.assign(d.style,{left:r.x-pad+'px',top:r.y-pad+'px',width:r.w+2*pad+'px',height:r.h+2*pad+'px',opacity:o});STAGE.appendChild(d)}
  // taps
  $$('.tap,.rip').forEach(e=>e.remove());
  for(const [sel,tt] of V.taps){const d=t-tt;if(d<-.25||d>.55)continue;const c=center(sel);const x=document.createElement('div');x.className='tap';
    const o=d<0?clamp((d+.25)/.25):1-clamp(d/.55);const s=d<0?1:1+d*.9;Object.assign(x.style,{left:c.x+'px',top:c.y+'px',opacity:o,transform:`scale(${s})`});STAGE.appendChild(x)}
  // cursor
  const C=V.cursor,cu=$('#cursor');let vis=0;for(const [a,b] of C.show)vis=Math.max(vis,fadeWin(t,a,b,.3));
  cu.style.opacity=vis;
  if(vis){
    const ks=C.keys;let pos=center(ks[0][1]);
    for(let i=1;i<ks.length;i++){const t1=ks[i][0],t0=ks[i-1][0];if(t>=t1){pos=center(ks[i][1]);continue}
      const span=Math.min(.85,t1-t0),p=prog(t,t1-span,t1),a=center(ks[i-1][1]),b=center(ks[i][1]);
      pos={x:a.x+(b.x-a.x)*p,y:a.y+(b.y-a.y)*p-Math.sin(p*Math.PI)*30};break}
    let sc=1;for(const ck of C.clicks){const d=t-ck;if(d>=-.08&&d<.6){if(d<.12)sc=.82;
      const r=document.createElement('div');r.className='rip';const R=14+d*90;Object.assign(r.style,{left:pos.x-R+'px',top:pos.y-R+'px',width:2*R+'px',height:2*R+'px',opacity:clamp(1-d/.6)});STAGE.appendChild(r)}}
    cu.style.transform=`translate(${pos.x-4}px,${pos.y-3}px) scale(${sc})`;
  }
  for(const h of V.hooks||[])h(t);
}
