/* ======================================================================
   LERNSKRIPT – Lernskript (Fließtext, Tabellen, Schemata) zum Lesen am Handy
   Inhalt: js/lernskript-data.js (window.LSK_DATA = {ch:[Kapitel]}), Bilder in img/lernskript/
   Route in der Navigation (NAV.top().r): {k:'c'|'r', d:'ch', c:Kapitelindex, i:Abschnittsindex}
   Wird beim ersten Öffnen nachgeladen (siehe lsLoad in app.js).
====================================================================== */
const LS=(function(){
  const KR='bvi_ls_read', KL='bvi_ls_last';
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const data=()=>window.LSK_DATA||{ch:[]};
  const jget=(k,d)=>{ try{ const v=JSON.parse(localStorage.getItem(k)); return v==null?d:v; }catch(e){ return d; } };
  const jset=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
  const DOC={ch:{n:'Lernskript',eb:'Lernskript'}};
  const curDoc=()=>'ch';
  const secKey=(d,c,i)=>{ const s=data()[d][c]?.secs[i]; return s?d+c+'.'+s.no:''; };
  const isRead=(d,c,i)=>!!jget(KR,{})[secKey(d,c,i)];
  function markRead(d,c,i){ const k=secKey(d,c,i); if(!k) return; const r=jget(KR,{}); if(!r[k]){ r[k]=1; jset(KR,r); } }
  const nRead=(d,c)=>{ const r=jget(KR,{}); return data()[d][c].secs.filter((s,i)=>r[d+c+'.'+s.no]).length; };
  const lastPos=()=>{ const l=jget(KL,null); return l&&data()[l.d]?.[l.c]?.secs[l.i]?l:null; };
  const chLabel=(d,c)=>{ const ch=data()[d][c]; return 'Kapitel '+ch.n+' · '+ch.t; };

  /* ── Übersicht (im Reiter „Lernskript“ der Prüfung-Seite und als Grundansicht von v-ls) ── */
  function chapterCards(d){
    return data()[d].map((ch,c)=>{
      const n=ch.secs.length, r=d==='ch'?nRead(d,c):0, pct=n?Math.round(r/n*100):0;
      return `<button type="button" class="ls-ch" onclick="LS.go('c','${d}',${c})"><span class="ls-no">${esc(ch.n)}</span><span class="ls-chx"><b>${esc(ch.t)}</b><span>${esc(ch.s)}</span><span class="ls-meta">${n} Abschnitte${d==='ch'?' · '+(r?r+' gelesen':'noch nicht gelesen'):''}</span>${d==='ch'?`<i class="ls-bar"><i style="width:${pct}%"></i></i>`:''}</span><span class="ls-go" aria-hidden="true">›</span></button>`;
    }).join('');
  }
  function homeHtml(){
    const d=curDoc(), l=lastPos();
    const cont=l&&l.d===d?`<button type="button" class="ls-cont" onclick="LS.go('r','${l.d}',${l.c},${l.i})"><span class="ls-ct">Weiterlesen</span><b>${esc(data()[l.d][l.c].secs[l.i].t)}</b><span>${esc(chLabel(l.d,l.c))}</span></button>`:'';
    return `<label class="ls-search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" enterkeyhint="search" autocomplete="off" placeholder="Im Lernskript suchen" aria-label="Suchen" oninput="LS.find(this.value)"></label><div class="ls-res" hidden></div><div class="ls-main">${cont}<div class="ls-list">${chapterCards(d)}</div></div>`;
  }
  function home(el){
    if(!el) return;
    el.innerHTML=`<div class="ex-ph"><span>Lernskript</span></div><div class="ls-home">${homeHtml()}</div>`;
  }
  function refreshHome(){
    document.querySelectorAll('.ls-home').forEach(h=>{ h.innerHTML=homeHtml(); });
  }

  /* ── Suche ── */
  let _idx={};
  function index(d){
    if(_idx[d]) return _idx[d];
    const tx=document.createElement('div');
    return _idx[d]=data()[d].flatMap((ch,c)=>ch.secs.map((s,i)=>{ tx.innerHTML=s.h.replace(/<\/(p|li|div|h4|span|b)>/g,' </$1>'); const t=tx.textContent.replace(/\s+/g,' ').trim(); return {c,i,t:s.t,x:t,l:(s.t+' '+t).toLowerCase()}; }));
  }
  function find(q){
    q=(q||'').trim().toLowerCase();
    document.querySelectorAll('.ls-home').forEach(h=>{
      const res=h.querySelector('.ls-res'), main=h.querySelector('.ls-main'); if(!res||!main) return;
      if(q.length<2){ res.hidden=true; main.hidden=false; return; }
      const d=curDoc(), words=q.split(/\s+/);
      const hits=index(d).filter(e=>words.every(w=>e.l.includes(w))).slice(0,40);
      res.hidden=false; main.hidden=true;
      res.innerHTML=hits.length?hits.map(e=>{
        const p=e.x.toLowerCase().indexOf(words[0]); let sn='';
        if(p>=0){ const a=Math.max(0,p-50); sn=(a?'…':'')+e.x.slice(a,p)+'\u0001'+e.x.slice(p,p+words[0].length)+'\u0002'+e.x.slice(p+words[0].length,p+words[0].length+80)+'…'; }
        sn=esc(sn).replace('\u0001','<mark>').replace('\u0002','</mark>');
        return `<button type="button" class="ls-hit" onclick="LS.go('r','${d}',${e.c},${e.i})"><b>${esc(e.t)}</b><span class="ls-meta">${esc(chLabel(d,e.c))}</span>${sn?`<span class="ls-sn">${sn}</span>`:''}</button>`;
      }).join(''):'<div class="m-note">Keine Treffer.</div>';
    });
  }

  /* ── Navigation ── */
  function label(k,d,c,i){ return k==='c'?'Kapitel '+data()[d][c].n:data()[d][c].secs[i].t; }
  function go(k,d,c,i){ i=i||0; NAV.go('v-ls',label(k,d,c,i),{k,d,c,i}); }
  function swap(k,d,c,i){
    if(NAV.swap&&k==='r'){ NAV.swap('v-ls',label(k,d,c,i),{k,d,c,i}); render(); window.scrollTo(0,0); const v=$('v-ls'); if(v) v.scrollTop=0; }
    else NAV.replace('v-ls',label(k,d,c,i),{k,d,c,i});
  }
  /* Lesefenster wie bei den Lernseiten (.lp-win): links/Breite wie die Seite, unten bis zur Tab-Leiste (nur wenn sichtbar) */
  let win=null;
  function place(){
    const v=$('v-ls'); if(!v||!win) return;
    const r=v.getBoundingClientRect(); win.style.setProperty('--lp-l',Math.max(0,r.left)+'px'); win.style.setProperty('--lp-w',r.width+'px');
    const tb=document.getElementById('m-tabbar');
    if(tb&&tb.offsetHeight) win.style.setProperty('--lp-tb',(Math.ceil(Math.max(tb.offsetHeight,window.innerHeight-tb.getBoundingClientRect().top))-1)+'px'); else win.style.removeProperty('--lp-tb');
  }
  const tbActions=on=>document.getElementById('m-tb-actions')?.classList.toggle('hidden',!on);
  const pid=sec=>'v-ls-'+sec.no.replace('.','-');
  function bmTarget(){ const r=NAV.top()&&NAV.top().r; const sec=r&&r.k==='r'&&data()[r.d]?.[r.c]?.secs[r.i]; return sec&&win?{id:pid(sec),label:'Lernskript '+sec.no+' '+sec.t}:null; }
  function find_(no){ const D=data().ch; for(let c=0;c<D.length;c++){ const i=D[c].secs.findIndex(x=>x.no===no); if(i>=0) return [c,i]; } return null; }
  function goNo(no){ const p=find_(no); if(p) go('r','ch',p[0],p[1]); else if(typeof TOAST!=='undefined') TOAST.show('Diesen Abschnitt gibt es im Lernskript nicht mehr.',{type:'info'}); }
  function titleOf(no){ const p=find_(no); return p?data().ch[p[0]].secs[p[1]].t:''; }
  function closeWin(reset){ if(win){ win._mo&&win._mo.disconnect(); win.remove(); win=null; } document.documentElement.classList.remove('lp-lock'); $('v-ls')?.classList.remove('lp-open'); if(reset){ tbActions(false); if(typeof NOTES!=='undefined') NOTES.setView('v-ls'); if(typeof BOOKMARKS!=='undefined') BOOKMARKS.setView('v-ls'); } }
  function buildWin(v){
    win=document.createElement('div'); win.className='lp-win on ls-win'; win.setAttribute('role','dialog'); win.setAttribute('aria-label','Lernskript');
    win.innerHTML='<div class="lp-wh"><button type="button" class="lp-wb-back" aria-label="Zurück zum Kapitel" onclick="NAV.back()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg></button><div class="lp-wt"><span class="lp-eb"></span><b></b></div>'
      +'<button type="button" class="ls-jump" onclick="LS.sheet()" aria-label="Springen"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg><span>Springen</span></button>'
      +'<div class="m-tb-actions"><button type="button" class="lp-bm" aria-label="Lesezeichen setzen" onclick="SHELL.bookmark()"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg></button>'
      +'<button type="button" class="lp-nt" aria-label="Notiz zu diesem Abschnitt" onclick="NOTES.toggle()"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg></button></div>'
      +(typeof ACCOUNT!=='undefined'?ACCOUNT.btnHtml('m-tb-search lp-acc'):'')+'</div>'
      +'<div class="lp-bar"><i></i></div><div class="lp-wbody"><h2 class="lp-h"></h2><article class="ls-art"></article><i class="ls-end" aria-hidden="true"></i></div><nav class="lp-pg"></nav>';
    const syncBtn=()=>{ if(!win) return; win.querySelector('.lp-bm').classList.toggle('fab-active',!!document.getElementById('m-bm')?.classList.contains('fab-active')); win.querySelector('.lp-nt').classList.toggle('fab-active',!!document.getElementById('m-note')?.classList.contains('fab-active')); };
    const mo=new MutationObserver(syncBtn); ['m-bm','m-note'].forEach(i=>{ const e=document.getElementById(i); if(e) mo.observe(e,{attributes:true,attributeFilter:['class']}); });
    win._mo=mo; win._sync=syncBtn;
    v.appendChild(win); v.classList.add('lp-open');
    document.documentElement.classList.add('lp-lock');
  }
  /* Fenster nie stehen lassen, wenn man die Seite verlässt (sonst bliebe die Sperre und die durchsichtige Kopfleiste) */
  new MutationObserver(()=>{ const v=document.getElementById('v-ls'); if(win&&v&&!v.classList.contains('active')){ closeWin(false); } }).observe(document.documentElement,{subtree:true,attributes:true,attributeFilter:['class']});
  window.addEventListener('resize',()=>requestAnimationFrame(place));

  /* ── Seite v-ls ── */
  const $=id=>document.getElementById(id);
  let _io=null;
  function hero(eb,ti,le){ $('ls-eb').textContent=eb; $('ls-ti').textContent=ti; $('ls-le').textContent=le||''; }
  function render(){
    closeSheet(); if(_io){ _io.disconnect(); _io=null; }
    const v=$('v-ls'), body=$('ls-body'); if(!v||!body) return;
    const top=NAV.top&&NAV.top(), r=top&&top.r;
    if(!r||!data()[r.d]?.[r.c]){ closeWin(true); v.classList.remove('ls-reading'); hero('Prüfung','Lernskript','Das Lernskript zum Lesen am Handy.'); body.innerHTML=`<div class="ls-home">${homeHtml()}</div>`; return; }
    const D=data()[r.d], ch=D[r.c];
    if(r.k==='c'){
      closeWin(true); v.classList.remove('ls-reading');
      hero(DOC[r.d].eb+' · Kapitel '+ch.n,ch.t,ch.s);
      const first=r.d==='ch'?ch.secs.findIndex((s,i)=>!isRead(r.d,r.c,i)):0, st=first<0?0:first;
      body.innerHTML=`<button type="button" class="btn ls-start" onclick="LS.go('r','${r.d}',${r.c},${st})">${r.d==='ch'&&nRead(r.d,r.c)?'Weiterlesen':'Lesen beginnen'}</button><div class="ls-secs">${ch.secs.map((s,i)=>`<button type="button" class="ls-sec${isRead(r.d,r.c,i)?' done':''}" onclick="LS.go('r','${r.d}',${r.c},${i})"><span class="ls-sno">${esc(s.no)}</span><span class="ls-st">${esc(s.t)}</span><span class="ls-ck" aria-label="gelesen">${isRead(r.d,r.c,i)?'✓':'›'}</span></button>`).join('')}</div>`;
      return;
    }
    const s=ch.secs[r.i]; if(!s){ swap('c',r.d,r.c,0); return; }
    v.classList.add('ls-reading');
    jset(KL,{d:r.d,c:r.c,i:r.i});
    const n=ch.secs.length, pct=Math.round((r.i+1)/n*100);
    const prev=nbr(r,-1), next=nbr(r,1);
    // gleiche Leiste wie auf den Lernseiten (IBK & Co.): Vorheriges/Nächstes mit Titel, am PC mit Pfeiltasten-Hinweis
    const nb=(p,fwd)=>{ const t=p?D[p[0]].secs[p[1]].t:'', pre=fwd?'Nächster Abschnitt ›':'‹ Vorheriger Abschnitt';
      return `<button type="button" class="${fwd?'lp-next':'lp-prev'}${p?'':' dis'}" ${p?`onclick="LS.step(${p[0]},${p[1]},${fwd?1:0})"`:'disabled'} aria-label="${fwd?'Nächster Abschnitt':'Vorheriger Abschnitt'}${t?': '+esc(t):''}"><span class="lp-pl">${pre}</span><b class="lp-pt">${esc(t)}</b><kbd class="lp-key" aria-hidden="true">${fwd?'→':'←'}</kbd></button>`; };
    body.innerHTML='';
    if(!win) buildWin(v); place(); requestAnimationFrame(place);
    win.querySelector('.lp-eb').textContent='Kapitel '+ch.n+' · '+(r.i+1)+' / '+n;
    win.querySelector('.lp-wt b').textContent=ch.t;
    win.querySelector('.lp-h').textContent=s.no+' '+s.t;
    win.querySelector('.ls-art').innerHTML=s.h;
    win.querySelector('.lp-bar i').style.width=pct+'%';
    win.querySelector('.lp-pg').innerHTML=nb(prev,0)+nb(next,1);
    win.querySelector('.lp-wbody').scrollTop=0;
    tbActions(true);
    if(typeof NOTES!=='undefined') NOTES.setView(pid(s));
    if(typeof BOOKMARKS!=='undefined') BOOKMARKS.setView(pid(s));
    win._sync();
    if(_sl){ const wb=win.querySelector('.lp-wbody'); wb.classList.remove('ls-sl-l','ls-sl-r'); void wb.offsetWidth; wb.classList.add('ls-sl-'+_sl); _sl=''; }
    if(r.d==='ch'&&'IntersectionObserver' in window){
      _io=new IntersectionObserver(es=>{ if(es.some(e=>e.isIntersecting)){ markRead(r.d,r.c,r.i); _io.disconnect(); _io=null; } },{threshold:0});
      _io.observe(win.querySelector('.ls-end'));
    } else if(r.d==='ch') markRead(r.d,r.c,r.i);
  }
  let _sl='';
  function nbr(r,dir){
    const D=data()[r.d], n=D[r.c].secs.length;
    if(dir>0) return r.i<n-1?[r.c,r.i+1]:(r.c<D.length-1?[r.c+1,0]:null);
    return r.i>0?[r.c,r.i-1]:(r.c>0?[r.c-1,D[r.c-1].secs.length-1]:null);
  }
  function step(c,i,fwd,quiet){
    const r=NAV.top().r; if(fwd&&r.d==='ch') markRead(r.d,r.c,r.i);
    _sl=quiet?'':(fwd?'l':'r');
    swap('r',r.d,c,i);
  }
  /* Pfeiltasten (PC): ← vorheriger, → nächster Abschnitt */
  document.addEventListener('keydown',e=>{
    if((e.key!=='ArrowLeft'&&e.key!=='ArrowRight')||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey) return;
    const v=document.getElementById('v-ls'); if(!v||!v.classList.contains('active')||!v.classList.contains('ls-reading')) return;
    if(/INPUT|TEXTAREA|SELECT/.test((document.activeElement||{}).tagName||'')||document.getElementById('ls-sheet')||(typeof LIGHTBOX!=='undefined'&&LIGHTBOX.isOpen())) return;
    const top=NAV.top(), r=top&&top.r; if(!r||r.k!=='r') return;
    const p=nbr(r,e.key==='ArrowRight'?1:-1); if(p){ e.preventDefault(); step(p[0],p[1],e.key==='ArrowRight'); }
  });
  /* Wischen: links = nächster Abschnitt, rechts = vorheriger (nicht ab dem linken Rand, der gehört der Zurück-Geste) */
  const artEls=()=>['.lp-h','.ls-art'].map(s=>document.querySelector('#v-ls .ls-win '+s)).filter(Boolean);
  if(typeof SWFX!=='undefined') SWFX.bind({
    pick(e){
      const v=document.getElementById('v-ls');
      if(!v||!v.classList.contains('active')||!v.classList.contains('ls-reading')||document.getElementById('ls-sheet')) return null;
      const top=NAV.top(), r=top&&top.r; if(!r||r.k!=='r') return null;
      return {els:artEls(),next:!!nbr(r,1),prev:!!nbr(r,-1)};
    },
    els:artEls,
    go(dir){ const top=NAV.top(), r=top&&top.r; if(!r||r.k!=='r') return; const p=nbr(r,dir); if(p) step(p[0],p[1],dir>0,true); }
  });

  /* ── Sprungblatt ── */
  function sheet(){
    const r=NAV.top()&&NAV.top().r; if(!r) return; closeSheet();
    const D=data()[r.d];
    const el=document.createElement('div'); el.className='ls-sheet'; el.id='ls-sheet';
    el.innerHTML=`<div class="ls-bd" onclick="LS.closeSheet()"></div><div class="ls-pn" role="dialog" aria-modal="true" aria-label="Springen"><div class="ls-grab"></div><div class="ls-pt"><b>Springen</b><button type="button" class="ls-x" aria-label="Schließen" onclick="LS.closeSheet()">✕</button></div><div class="ls-pl">${D.map((ch,c)=>`<div class="ls-pg">${esc(chLabel(r.d,c))}</div>${ch.secs.map((s,i)=>`<button type="button" class="ls-pi${c===r.c&&i===r.i?' cur':''}${r.d==='ch'&&isRead(r.d,c,i)?' done':''}" onclick="LS.jumpTo(${c},${i})"><span>${esc(s.no)}</span>${esc(s.t)}</button>`).join('')}`).join('')}</div></div>`;
    document.body.appendChild(el);
    requestAnimationFrame(()=>{ el.classList.add('open'); el.querySelector('.cur')?.scrollIntoView({block:'center'}); });
    document.addEventListener('keydown',_esc);
  }
  const _esc=e=>{ if(e.key==='Escape') closeSheet(); };
  function closeSheet(){ document.removeEventListener('keydown',_esc); $('ls-sheet')?.remove(); }
  function jumpTo(c,i){ const r=NAV.top().r; closeSheet(); swap('r',r.d,c,i); }

  return { home, render, go, goNo, titleOf, bmTarget, find, step, sheet, closeSheet, jumpTo, refresh:refreshHome };
})();
