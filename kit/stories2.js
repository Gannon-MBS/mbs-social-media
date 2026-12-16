/* December 2026 story layouts. Same contract as stories.js: final state is the default, motion only under .card.anim. */
function storyHTML2(p){
  const m=p.s||{};
  switch(p.layout){

  /* backups: a month of green "successful" tiles, then the restore test nobody ran */
  case 's-restore': return `<div class="card s-restore">
    <div class="H a"${D(.2)}>${hl(p.headline,p.accent)}</div>
    <div class="win a"${D(.5)}><div class="bar"><b>Nightly backup report</b><span>Last 28 days</span></div>
      <div class="grid">${Array.from({length:28},(_,i)=>`<i class="pop"${D(.9+i*.045)}>✓</i>`).join('')}</div>
      <div class="ok a"${D(2.3)}>28 of 28 backups <b>Successful</b></div>
      <div class="test a"${D(2.8)}><div><small>Last test restore</small><b class="nv">Never</b></div><span class="btn">Restore a test file</span></div>
      <div class="prog a"${D(3.9)}><i class="fill"${D(4.0)}></i><span class="r1">Restoring ${esc(m.file)}…</span><span class="r2">${esc(m.result)}</span></div>
      ${CUR}</div>
    <div class="sub a"${D(4.6)}>${esc(p.sub)}</div>${sFoot(false,4.8)}</div>`;

  /* Windows 10: office PCs get scanned, one is still on Windows 10 */
  case 's-win10': return `<div class="card s-win10"><div class="eb a"${D(.2)}>${esc(p.eyebrow)}</div>
    <div class="H a"${D(.4)}>${hl(p.headline,p.accent)}</div>
    <div class="pcs">${(m.pcs||[]).map((c,i)=>`<div class="pc a${c[1]?' old':''}"${D(1.0+i*.15)}><div class="scr">${c[1]?`<div class="os bad"${D(2.0+i*.4)}>Windows 10</div>`:`<div class="os ok"${D(2.0+i*.4)}>Windows 11 ✓</div>`}</div><div class="st"></div><b>${esc(c[0])}</b></div>`).join('')}</div>
    <div class="scan"></div>
    <div class="flag slam"${D(3.9)}>${esc(m.flag)}</div>
    <div class="sub a"${D(4.4)}>${esc(p.sub)}</div>${sFoot(true,4.7)}</div>`;

  /* out-of-office: the risky auto-reply gets marked up, then rewritten */
  case 's-ooo': return `<div class="card s-ooo">
    <div class="H a"${D(.2)}>${hl(p.headline,p.accent)}</div>
    <div class="mail a"${D(.5)}><div class="bar"><b>Automatic replies</b><span class="tg"><i class="on"></i>On</span></div>
      <div class="to">Send to: <b>Anyone outside my organization</b></div>
      <div class="body">
        <div class="v1">${(m.before||[]).map((t,i)=>Array.isArray(t)?`<mark class="mk"${D(1.6+i*.18)}>${esc(t[0])}</mark>`:esc(t)).join('')}</div>
        <div class="v2">${esc(m.after)}</div>
      </div></div>
    ${(m.tags||[]).map((t,i)=>`<div class="tag pop t${i}"${D(2.0+i*.3)}>${esc(t)}</div>`).join('')}
    <div class="sub a"${D(4.6)}>${esc(p.sub)}</div>${sFoot(false,4.8)}</div>`;

  /* 2027 plan: a year timeline draws in and pins drop on it */
  case 's-roadmap': return `<div class="card s-roadmap"><div class="eb a"${D(.2)}>${esc(p.eyebrow)}</div>
    <div class="H a"${D(.4)}>${hl(p.headline,p.accent)}</div>
    <div class="yr a"${D(.9)}>${esc(m.year)}</div>
    <div class="line grow-x"${D(1.1)}></div>
    <div class="mo">${['J','F','M','A','M','J','J','A','S','O','N','D'].map((x,i)=>`<span class="a"${D(1.2+i*.06)}>${x}</span>`).join('')}</div>
    ${(m.pins||[]).map((t,i)=>`<div class="pin drop ${i%2?'dn':'up'}" style="--d:${2.0+i*.4}s;left:${70+t[0]*78+39-110}px"><b>${esc(t[1])}</b><small>${esc(t[2])}</small></div>`).join('')}
    <div class="sub a"${D(4.4)}>${esc(p.sub)}</div>${sFoot(true,4.7)}</div>`;

  /* Wi-Fi: new gadgets fly in, then get sorted onto guest vs business networks */
  case 's-wifi': return `<div class="card s-wifi">
    <div class="H a"${D(.2)}>${hl(p.headline,p.accent)}</div>
    <div class="zone g a"${D(2.4)}><b>Guest Wi-Fi</b><small>Visitors &amp; personal devices</small></div>
    <div class="zone w a"${D(2.4)}><b>Business Wi-Fi</b><small>Company computers &amp; files</small></div>
    <div class="rt zoom"${D(.6)}><svg viewBox="0 0 120 120"><path d="M20 52 A56 56 0 0 1 100 52"/><path d="M34 66 A36 36 0 0 1 86 66"/><path d="M48 80 A16 16 0 0 1 72 80"/><circle cx="60" cy="94" r="8"/></svg><span>Office router</span></div>
    ${(()=>{const k={g:0,w:0};return (m.devs||[]).map((d,i)=>{const n=k[d[1]]++;const fx=(d[1]==='g'?100:600),fy=690+n*64;const a=(i/(m.devs.length))*Math.PI*2-Math.PI/2;const sx=540+Math.cos(a)*300-130,sy=430+Math.sin(a)*130-25;return `<div class="dev ${d[1]}" style="left:${fx}px;top:${fy}px;--d:${1.0+i*.2}s;--fx:${sx-fx}px;--fy:${sy-fy}px"><i>${d[2]}</i>${esc(d[0])}</div>`}).join('')})()}
    <div class="sub a"${D(4.5)}>${esc(p.sub)}</div>${sFoot(true,4.8)}</div>`;

  /* Christmas: lights switch on bulb by bulb, snow falls */
  case 's-xmas': {const B=['#e0463a','#2fa46b','#5DC4C3','#f2c14e'];
    return `<div class="card s-xmas">${Array.from({length:46},(_,i)=>`<i class="sn" style="left:${(i*97)%1080}px;top:${-40-((i*173)%1100)}px;--s:${3+(i%5)*.8}s;--z:${4+(i%4)*3}px"></i>`).join('')}
    <svg class="wire" viewBox="0 0 1080 200"><path d="M-10 40 Q135 150 270 60 T540 60 T810 60 T1090 40"/></svg>
    ${Array.from({length:12},(_,i)=>{const x=40+i*90,y=[52,92,112,96,66,80,104,100,72,62,98,104][i];return `<i class="bulb" style="left:${x}px;top:${y}px;--c:${B[i%4]};--d:${.4+i*.12}s"></i>`}).join('')}
    <img class="logo a" src="${LOGO_W}"${D(1.6)}>
    <div class="H a"${D(1.9)}>${hl(p.headline,p.accent)}</div>
    <div class="rule grow-x"${D(2.4)}></div>
    <div class="b a"${D(2.7)}>${esc(p.sub)}</div>
    <div class="snowbank"></div>
    <div class="ft a"${D(3.3)}>${esc(p.cta||'mbsks.com · Wichita, KS')}</div></div>`;}

  /* updates: the restart prompt gets snoozed over and over */
  case 's-restart': return `<div class="card s-restart">
    <div class="H a"${D(.2)}>${hl(p.headline,p.accent)}</div>
    <div class="desk a"${D(.5)}><div class="tb"><i></i><i></i><i></i><i></i><span>4:58 PM</span></div>
      <div class="dlg shake"${D(1.2)}><div class="ic">⟳</div><div><b>Updates are ready</b><small>Your computer needs to restart to finish installing security updates.</small>
        <div class="btns"><span class="go">Restart now</span><span class="later">Remind me tomorrow</span></div></div></div>
      <div class="cnt"><small>Postponed</small><div class="n"><div class="roll">${[1,2,3,5,9,14,21,30,38].map(n=>`<b>${n}</b>`).join('')}</div></div><small>times</small></div>
      ${CUR}</div>
    <div class="since slam"${D(3.9)}>${esc(m.since)}</div>
    <div class="sub a"${D(4.4)}>${esc(p.sub)}</div>${sFoot(false,4.7)}</div>`;

  /* New Year: fireworks and the year ticks over */
  case 's-newyear': {const F=[[230,300,'#f2c14e',.3],[820,260,'#5DC4C3',.9],[540,790,'#ffffff',1.5],[160,560,'#5DC4C3',2.3],[900,560,'#f2c14e',2.8],[540,330,'#5DC4C3',3.6]];
    const burst=(x,y,c,d)=>`<svg class="fw" style="left:${x-150}px;top:${y-150}px;--d:${d}s" viewBox="0 0 300 300">${Array.from({length:14},(_,k)=>{const a=k/14*Math.PI*2;return `<line x1="${150+Math.cos(a)*30}" y1="${150+Math.sin(a)*30}" x2="${150+Math.cos(a)*130}" y2="${150+Math.sin(a)*130}" stroke="${c}"/>`}).join('')}</svg>`;
    return `<div class="card s-newyear">${F.map(f=>burst(...f)).join('')}
    <img class="logo a" src="${LOGO_W}"${D(.2)}>
    <div class="ctr"><div class="flip"><span class="old">${esc(m.from)}</span><span class="new">${esc(m.to)}</span></div></div>
    <div class="H a"${D(2.6)}>${hl(p.headline,p.accent)}</div>
    <div class="b a"${D(3.0)}>${esc(p.sub)}</div>
    <div class="ft a"${D(3.4)}>${esc(p.cta||'mbsks.com · Wichita, KS')}</div></div>`;}
  /* password manager: sticky note, spreadsheet and browser prompt get flagged, then everything moves into one vault */
  case 's-vault': return `<div class="card s-vault">
    <div class="H a"${D(.2)}>${hl(p.headline,p.accent)}</div>
    <div class="old">
      <div class="it note a"${D(.8)}><span class="tape"></span><b>${esc(m.note)}</b></div>
      <div class="it xl a"${D(1.15)}><div class="t">passwords.xlsx</div>${(m.sheet||[]).map(r=>`<div class="r"><span>${esc(r[0])}</span><span>${esc(r[1])}</span></div>`).join('')}</div>
      <div class="it br a"${D(1.5)}><small>${esc(m.site)}</small><b>Save password?</b><div class="bb"><span class="s">Save</span><span>Never</span></div></div>
      ${(m.flags||[]).map((t,i)=>`<div class="x slam f${i}"${D(2.1+i*.3)}>✕ ${esc(t)}</div>`).join('')}
    </div>
    <svg class="arr grow-x"${D(3.1)} viewBox="0 0 60 40"><path d="M4 20 H48 M36 8 L50 20 L36 32"/></svg>
    <div class="vault zoom"${D(3.2)}><div class="vh"><span class="lk">🔒</span><b>Password manager</b></div>
      ${(m.vault||[]).map((r,i)=>`<div class="vr a"${D(3.6+i*.2)}><i>${esc(r[0][0])}</i><div>${esc(r[0])}<small>••••••••••••••••</small></div><span class="ok pop"${D(4.0+i*.2)}>Strong ✓</span></div>`).join('')}
      <div class="one a"${D(4.6)}>${esc(m.one)}</div></div>
    <div class="sub a"${D(4.9)}>${esc(p.sub)}</div>${sFoot(true,5.1)}</div>`;
  /* Christmas phishing: lock-screen notifications pile up, each gets stamped FAKE, then the tips (long 18 s cut) */
  case 's-fakes': return `<div class="card s-fakes">${Array.from({length:34},(_,i)=>`<i class="sn" style="left:${(i*131)%1080}px;top:${-30-((i*211)%1100)}px;--s:${5+(i%5)}s;--z:${3+(i%4)*2}px"></i>`).join('')}
    <div class="eb a"${D(.2)}>${esc(p.eyebrow)}</div>
    <div class="H a"${D(.4)}>${hl(p.headline,p.accent)}</div>
    <div class="all slam"${D(8.6)}>${esc(m.reveal)}</div>
    <div class="tips">${(p.points||[]).map((t,i)=>`<div class="a"${D(9.4+i*.8)}><i>${i+1}</i><div>${esc(t.title)}${t.sub?`<small>${esc(t.sub)}</small>`:''}</div></div>`).join('')}</div>
    <div class="ph a"${D(.5)}><div class="clk"><small>${esc(m.day)}</small><b>9:41</b></div>
      ${(m.notes||[]).map((n,i)=>`<div class="nt drop"${D(1.2+i*.9)}><div class="nh"><span class="ap ${n.app==='Mail'?'ml':'ms'}">${n.app==='Mail'?'✉':'💬'}</span>${esc(n.app)}<em>${esc(n.ago)}</em></div><b>${esc(n.from)}</b><p>${esc(n.body)}</p>
        <div class="fk slam"${D(5.0+i*.8)}>FAKE</div><div class="why pop"${D(5.3+i*.8)}>${esc(n.why)}</div></div>`).join('')}</div>
    ${sFoot(true,11.8)}</div>`;
  }
  return '';
}
