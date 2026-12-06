/* ======================================================================
   LAUFBAHN – gesperrter Prüfungsbereich (IBK-Klausuren, VB-Übungsklausur)
   Hinweis: Das Passwort ist nur eine Sperre im Browser (Spoilerschutz), kein echter Zugriffsschutz.
   Der Prüfwert steht im Code; der Seitentext ist öffentlich.
====================================================================== */
const LB=(function(){
  const HASH='1333yoxa8fz', SKEY='bvi_lb_ok', VKEY='bvi_lb_vb';
  let shown=false;

  function hash(s){
    let a=0xdeadbeef,b=0x41c6ce57;
    for(let i=0;i<s.length;i++){ const c=s.charCodeAt(i); a=Math.imul(a^c,2654435761); b=Math.imul(b^c,1597334677); }
    a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);
    b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);
    return (4294967296*(2097151&b)+(a>>>0)).toString(36);
  }
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const $=id=>document.getElementById(id);
  function ok(){ try{ return sessionStorage.getItem(SKEY)==='1'; }catch(e){ return false; } }

  /* ── Passwortfeld: Punkte werden nacheinander zu Buchstaben (und zurück); ein Feld, mehrere Orte (Sperrseite, Prüfungsliste) ── */
  const wrapOf=el=>el&&el.closest('.lb-form');
  function mask(inp){
    const f=wrapOf(inp), m=f&&f.querySelector('.lb-mask'); if(!m) return;
    const er=f.querySelector('.lb-err-t'); if(er) er.hidden=true; inp.removeAttribute('aria-invalid');
    const v=inp.value, on=m.classList.contains('show');
    while(m.children.length>v.length) m.removeChild(m.lastChild);
    for(let i=0;i<v.length;i++){
      let el=m.children[i];
      if(!el){ el=document.createElement('i'); el.style.setProperty('--i',i); el.innerHTML='<b class="d">•</b><b class="c"></b>'; m.appendChild(el); if(on) el.classList.add('rv'); }
      el.lastChild.textContent=v[i];
    }
  }
  function toggle(btn){
    const f=wrapOf(btn), m=f.querySelector('.lb-mask'), inp=f.querySelector('.lb-input');
    const on=!m.classList.contains('show');
    m.classList.toggle('show',on);
    btn.setAttribute('aria-pressed',on?'true':'false'); btn.setAttribute('aria-label',on?'Passwort verbergen':'Passwort anzeigen'); btn.classList.toggle('on',on);
    const items=[...m.children], n=items.length;
    items.forEach((el,i)=>{ el.style.setProperty('--i',on?i:(n-1-i)); el.classList.toggle('rv',on); });   // beim Verbergen von hinten nach vorn
    inp.focus();
  }
  function submit(e){
    if(e) e.preventDefault();
    const f=wrapOf(e&&e.target), inp=f.querySelector('.lb-input'), err=f.querySelector('.lb-err-t'), wrap=f.querySelector('.lb-pwrap');
    if(hash(inp.value.trim().toLowerCase())===HASH){
      try{ sessionStorage.setItem(SKEY,'1'); }catch(x){}
      err.hidden=true; inp.value=''; mask(inp);
      if(f.dataset.go){ closeModal(); if(typeof SHELL!=='undefined'&&SHELL.renderExam) SHELL.renderExam(); NAV.go('v-lb-start','Laufbahnprüfung'); }
      else render();
    } else {
      err.hidden=false; inp.setAttribute('aria-invalid','true');
      wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake');
    }
    return false;
  }
  // Prüfungsliste: Antippen der gesperrten Zeile öffnet nur ein Passwortfeld, das wie die Suche aus dem Knopf herauswächst.
  // Falsch: rotes Wackeln. Richtig: grüner Haken, dann geht es auf die Laufbahn-Seite.
  let lastFocus=null, okTimer=0;
  const reduce=()=>window.matchMedia&&false;
  function closeModal(){
    const o=$('lb-field'); if(!o||o.classList.contains('hidden')) return;
    clearTimeout(okTimer); o.classList.add('hidden');
    const f=lastFocus; lastFocus=null; if(f&&f.focus) f.focus({preventScroll:true});
  }
  function ask(btn){
    if(ok()){ NAV.go('v-lb-start','Laufbahnprüfung'); return; }
    const o=$('lb-field'), inp=$('lb-field-input'); if(!o||!inp) return;
    const box=o.querySelector('.search-box');
    box.classList.remove('lbf-bad','lbf-ok'); inp.value=''; inp.readOnly=false; inp.removeAttribute('aria-invalid');
    lastFocus=btn||document.activeElement;
    anchor=btn&&btn.getBoundingClientRect?btn:null;
    o.classList.remove('hidden');
    place();
    if(typeof SEARCH!=='undefined'&&SEARCH.expand) SEARCH.expand(box,btn);
    setTimeout(()=>{ inp.focus({preventScroll:true}); place(); },30);
  }
  // Das Feld liegt genau über der angetippten Zeile (nicht oben an der Seite); bei geöffneter Tastatur wandert es in den sichtbaren Bereich
  let anchor=null;
  function place(){
    const o=$('lb-field'); if(!o||o.classList.contains('hidden')) return;
    const box=o.querySelector('.search-box');
    if(!anchor||!anchor.isConnected){ o.classList.remove('lbf-at'); box.style.cssText=''; return; }
    o.classList.add('lbf-at');
    const r=anchor.getBoundingClientRect(), vv=window.visualViewport, vw=vv?vv.width:window.innerWidth, vh=vv?vv.height:window.innerHeight, vt=vv?vv.offsetTop:0, vl=vv?vv.offsetLeft:0;
    const w=Math.min(Math.max(r.width,Math.min(300,vw-24)),Math.min(720,vw-24)), h=box.offsetHeight||58;
    const left=Math.max(vl+12,Math.min(vl+vw-w-12,r.left+(r.width-w)/2));
    const top=Math.max(vt+8,Math.min(vt+vh-h-8,r.top+(r.height-h)/2));
    box.style.width=w+'px'; box.style.left=left+'px'; box.style.top=top+'px';
  }
  if(window.visualViewport){ visualViewport.addEventListener('resize',place); visualViewport.addEventListener('scroll',place); }
  window.addEventListener('resize',place);
  function fieldTyped(inp){ const box=inp.closest('.search-box'); if(box) box.classList.remove('lbf-bad'); inp.removeAttribute('aria-invalid'); }
  function fieldSubmit(e){
    if(e) e.preventDefault();
    const inp=$('lb-field-input'), box=inp.closest('.search-box');
    if(inp.readOnly) return false;
    if(hash(inp.value.trim().toLowerCase())===HASH){
      try{ sessionStorage.setItem(SKEY,'1'); }catch(x){}
      box.classList.remove('lbf-bad'); box.classList.add('lbf-ok'); inp.readOnly=true; inp.blur();
      okTimer=setTimeout(()=>{ closeModal(); if(typeof SHELL!=='undefined'&&SHELL.renderExam) SHELL.renderExam(); NAV.go('v-lb-start','Laufbahnprüfung'); },reduce()?250:800);
    } else {
      inp.setAttribute('aria-invalid','true');
      box.classList.remove('lbf-bad'); void box.offsetWidth; box.classList.add('lbf-bad');
    }
    return false;
  }
  const EYE='<svg class="lb-eye-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="lb-slash" d="M3 3l18 18"/></svg>';
  function lock(){ try{ sessionStorage.removeItem(SKEY); }catch(e){} render(); }


  /* Altklausuren 2026 und 2023: aus dem Fach-Hub nur der passende Abschnitt */
  let ALT=null;
  const ALTP=['v-laufbahn-2026','v-laufbahn-2023'];
  function altApply(id){
    const v=document.getElementById(id), pc=v&&v.querySelector('.pc'); if(!pc) return;
    pc.querySelectorAll('.lb-altbar').forEach(x=>x.remove());
    let sec=null;
    [...pc.children].forEach(ch=>{
      if(ch.classList.contains('lj-part')) sec=(ch.firstChild&&ch.firstChild.textContent||'').trim();
      ch.hidden=!!(ALT&&ALT.id===id&&sec!==null&&!sec.startsWith(ALT.sec));
    });
    if(ALT&&ALT.id===id){
      const jahr=id==='v-laufbahn-2026'?'Juni 2026':'Dez 2023', b=document.createElement('div'); b.className='lb-altbar';
      b.innerHTML='<div><b>Altklausur '+esc(jahr)+' · '+esc(ALT.name)+'</b><small>Aus Gedächtnisprotokollen, keine Original-Klausur dieses Jahrgangs. Es wird nur dieser Abschnitt gezeigt.</small></div><button type="button" class="btn btn-ghost" onclick="LB.altAll()">Alle Abschnitte</button>';
      pc.insertBefore(b,pc.firstChild);
    }
  }
  function alt(id,sec,name){ ALT={id,sec,name:name||sec}; NAV.go(id,'Altklausur '+(id==='v-laufbahn-2026'?'Juni 2026':'Dez 2023')); }
  function altAll(){ const id=ALT&&ALT.id; ALT=null; if(id) altApply(id); window.scrollTo({top:0}); }
  const FK='bvi_lb_fach';
  function fach(btn){
    const open=btn.getAttribute('aria-expanded')==='true';
    document.querySelectorAll('#lb-hub .lb-fh').forEach(b=>{ b.setAttribute('aria-expanded','false'); if(b.nextElementSibling) b.nextElementSibling.hidden=true; });
    try{ if(open) sessionStorage.removeItem(FK); else sessionStorage.setItem(FK,btn.dataset.f); }catch(e){}
    if(!open){ btn.setAttribute('aria-expanded','true'); if(btn.nextElementSibling) btn.nextElementSibling.hidden=false; }
  }
  function render(){
    const g=$('lb-gate'), h=$('lb-hub'); if(!g||!h) return;
    const open=ok(); g.hidden=open; h.hidden=!open;
    if(open){ h.classList.remove('lb-in'); void h.offsetWidth; h.classList.add('lb-in'); let sv=null; try{ sv=sessionStorage.getItem(FK); }catch(e){} const b=sv&&h.querySelector('.lb-fh[data-f="'+sv+'"]'); if(b&&b.getAttribute('aria-expanded')!=='true') fach(b); }
    else setTimeout(()=>{ const i=$('lb-pw'); if(i&&document.getElementById('v-lb-start').classList.contains('active')) i.focus({preventScroll:true}); },60);
  }

  /* ── VB-Übungsklausur: Brandschutzkonzept lesen, zu mindestens 5 Punkten Stellung nehmen ── */
  let st=null;
  function load(){ try{ st=JSON.parse(localStorage.getItem(VKEY)||'null'); }catch(e){ st=null; } if(!st||typeof st!=='object') st={}; st.k=st.k||'k1'; st.a=st.a||{}; st.ev=st.ev||{}; st.m=st.m||{}; st.mk=st.mk||{}; st.pl=st.pl||{}; st.mode=st.mode||'text'; }
  function save(){ try{ localStorage.setItem(VKEY,JSON.stringify(st)); }catch(e){} }
  const D=()=>(typeof LB_VB!=='undefined'?LB_VB:null);
  const K=()=>{ const d=D(); return d&&d.konzepte.find(k=>k.id===st.k)||d&&d.konzepte[0]; };
  const ans=(k,p)=>((st.a[k]||(st.a[k]={}))[p]||(st.a[k][p]={p:'',b:'',l:''}));
  const done=(k,p)=>{ const a=((st.a[k]||{})[p])||{}; return (a.p||'').trim().length>=8&&(a.b||'').trim().length>=8; };
  const count=k=>D().punkte.filter(p=>done(k,p.id)).length;

  let vbTried=false;
  function vbInit(){
    const root=$('lb-vb-root'); if(!root) return;
    load();
    if(!D()){
      // Die Konzepte (js/laufbahn-data.js) werden erst hier geladen, nicht schon beim App-Start
      const fail=()=>{ vbTried=false; root.innerHTML='<div class="m-card">Die Inhalte konnten nicht geladen werden.</div>'; };
      if(!vbTried&&typeof LAZY!=='undefined'){ vbTried=true; root.innerHTML='<div class="m-card">Lade Inhalte …</div>'; LAZY.script('js/laufbahn-data.js').then(()=>{ vbTried=false; if(D()) vbInit(); else fail(); },fail); return; }
      fail(); return;
    }
    vbRender();
  }

  /* ── VB: Markieren im Konzepttext und Lageplan zum Anklicken ── */
  const vbModeBar=()=>`<div class="lbsim-sw lb-sw3" role="group" aria-label="Arbeitsweise"><button type="button" class="${st.mode==='text'?'on':''}" onclick="LB.vbmode('text')">Schreiben</button><button type="button" class="${st.mode==='mark'?'on':''}" onclick="LB.vbmode('mark')">Markieren</button><button type="button" class="${st.mode==='plan'?'on':''}" onclick="LB.vbmode('plan')">Lageplan</button></div>`;
  function chunks(text){
    const cuts=[0], re=/[.!?]\s+(?=[A-ZÄÖÜ„"(])/g; let m; while((m=re.exec(text))) cuts.push(m.index+m[0].length);
    cuts.push(text.length); const out=[]; for(let i=0;i<cuts.length-1;i++){ if(cuts[i+1]>cuts[i]) out.push({s:cuts[i],e:cuts[i+1],t:text.slice(cuts[i],cuts[i+1]).trim()}); } return out;
  }
  function errRange(k,e){
    const ab=(k.abschnitte.find(x=>x.punkt===e.punkt)||{}).text||'', i=ab.indexOf(e.fundstelle);
    return i>=0?[i,i+e.fundstelle.length]:null;
  }
  const mkKey=(k,pid,i)=>k.id+':'+pid+':'+i;
  function mkHit(k,e){
    const ab=(k.abschnitte.find(x=>x.punkt===e.punkt)||{}).text||'', ch=chunks(ab), rg=errRange(k,e);
    return ch.some((c,i)=>st.mk[mkKey(k,e.punkt,i)]&&(!rg||(c.s<rg[1]&&c.e>rg[0])));
  }
  function vbMark(d,k,ev){
    let marked=0, found=k.fehler.filter(e=>mkHit(k,e)), fp=0;
    let h=`<p class="lbsim-md">Tippen Sie Sätze an, in denen aus Feuerwehrsicht ein Mangel steckt. Wer zu viel markiert, bekommt es in der Auswertung gezeigt.</p>`;
    d.punkte.forEach((pt,pi)=>{
      const ab=(k.abschnitte.find(x=>x.punkt===pt.id)||{}).text||'', ch=chunks(ab), errs=k.fehler.filter(e=>e.punkt===pt.id), okp=k.ok_punkte.includes(pt.id);
      h+=`<section class="lb-pt"><header><span class="lb-n">${String(pi+1).padStart(2,'0')}</span><h3>${esc(pt.name)}</h3></header><div class="lbm-txt">`;
      ch.forEach((c,i)=>{
        const on=!!st.mk[mkKey(k,pt.id,i)]; if(on) marked++;
        const rg=errs.map(e=>errRange(k,e)), isErr=errs.some((e,j)=>!rg[j]||(c.s<rg[j][1]&&c.e>rg[j][0]));
        let cls='lbm-s'+(on?' on':''); if(ev){ if(on&&isErr) cls+=' hit'; else if(on) {cls+=' fp'; fp++;} else if(isErr) cls+=' miss'; }
        h+=`<button type="button" class="${cls}" aria-pressed="${on}" ${ev?'disabled':''} onclick="LB.vbtog('${pt.id}',${i})">${esc(c.t)}</button> `;
      });
      h+='</div>';
      if(ev){ h+=okp?'<div class="lb-res good"><strong>Kein Mangel in diesem Punkt.</strong></div>':''; errs.forEach(e=>{ const f=mkHit(k,e); h+=`<div class="lb-err ${f?'hit':'no'}"><div class="lb-errh"><span>${f?'Erkannt':'Übersehen'}</span></div><p class="lb-q">„${esc(e.fundstelle)}“</p><p><strong>Problem:</strong> ${esc(e.problem)}</p><p><strong>Begründung:</strong> ${esc(e.begruendung)}</p><p><strong>Lösung:</strong> ${esc(e.loesung)}</p></div>`; }); }
      h+='</section>';
    });
    const pts=new Set(found.map(e=>e.punkt)).size, good=pts>=5;
    const sum=ev?`<div class="m-card lb-sum ${good?'good':'warn'}"><div class="m-eyebrow">Ergebnis</div><p><strong>${found.length} von ${k.fehler.length}</strong> Mängeln erkannt, <strong>${pts}</strong> Punkte mit Mangel getroffen, ${fp} Sätze zu Unrecht markiert.</p><p>${good?'Ziel erreicht: mindestens 5 Punkte.':'Noch nicht erreicht: gefordert sind mindestens 5 Punkte.'}</p><p class="m-t2">Gesprächstipp: ${esc(k.gespraechstipp||'')}</p></div>`:`<div class="lb-bar"><span>${marked} Sätze markiert · gefordert: Mängel in mindestens 5 Punkten</span></div>`;
    return sum+h+`<div class="lb-act">${ev?'<button type="button" class="btn btn-ghost" onclick="LB.again()">Konzept neu bearbeiten</button>':'<button type="button" class="m-go2" onclick="LB.eval()">Auswerten</button>'}</div>`;
  }
  /* Lagepläne (selbst gezeichnet) – Hotspots verweisen auf die Mängel der Konzepte */
  const PLAN={
    k1:{svg:`<rect width="360" height="320" class="lbp-g"/><rect x="0" y="276" width="360" height="44" class="lbp-road"/><text x="180" y="303" class="lbp-l">Lindenstraße</text>
      <path d="M70 276 L70 214 Q70 196 100 190 L134 186" class="lbp-way" style="stroke-width:14"/><text x="80" y="244" class="lbp-l lbp-s">2,80 m · R 6 m</text>
      <circle cx="26" cy="262" r="7" class="lbp-hyd"/><path d="M26 262 L196 192" class="lbp-dash"/><text x="104" y="222" class="lbp-l lbp-s">Hydrant</text>
      <rect x="130" y="40" width="190" height="140" class="lbp-bld"/><text x="205" y="76" class="lbp-l">Pflegeheim · 4 Geschosse</text>
      <rect x="14" y="40" width="96" height="140" class="lbp-park"/><rect x="26" y="52" width="44" height="116" class="lbp-fw"/><text x="48" y="112" class="lbp-l lbp-s" transform="rotate(-90 48 112)">Drehleiter 3,5 × 11 m</text>
      <circle cx="94" cy="68" r="11" class="lbp-tree"/><circle cx="94" cy="110" r="11" class="lbp-tree"/><circle cx="94" cy="152" r="11" class="lbp-tree"/>
      <rect x="196" y="176" width="26" height="8" class="lbp-door"/><text x="209" y="198" class="lbp-l lbp-s">Haupteingang</text>
      <rect x="286" y="48" width="26" height="44" class="lbp-stair"/><text x="299" y="74" class="lbp-l lbp-s">TR</text>
      <rect x="140" y="126" width="54" height="36" class="lbp-ug"/><text x="167" y="148" class="lbp-l lbp-s">Technik UG</text>
      <rect x="304" y="216" width="50" height="30" class="lbp-misc"/><text x="329" y="234" class="lbp-l lbp-s">Fernwärme</text>`,
     hs:[
      {id:'h1',l:'Stichzufahrt',r:[56,180,84,96],e:['k1f1'],f:'Stichzufahrt 2,80 m breit, nach etwa 40 m Innenradius 6 m, für Fahrzeuge bis 12 t ausgelegt.'},
      {id:'h2',l:'Drehleiter-Aufstellfläche',r:[14,40,96,134],e:['k1f2'],f:'Aufstellfläche 3,5 m × 11 m auf dem Besucherparkplatz, nicht freigehalten, drei Linden mit ausgewachsener Krone dazwischen.'},
      {id:'h3',l:'Hydrant',c:[26,262,22],e:['k1f3','k1f4'],f:'Unterflurhydrant DN 100 in 140 m Lauflinie zum Haupteingang, 400 l/min über zwei Stunden, keine weitere Entnahmestelle auf dem Grundstück.'},
      {id:'h4',l:'Fenster Westfassade',r:[116,40,16,134],e:['k1f5','k1f6'],f:'Brüstungsoberkante im 3. OG bis 10,4 m über Gelände, Fenster mit Öffnungsbegrenzer, zweiter Rettungsweg über die Drehleiter.'},
      {id:'h5',l:'Treppenraum',r:[280,44,40,52],e:['k1f7'],f:'Notwendige Treppenräume: Eine Rauchableitungsöffnung an oberster Stelle ist nicht vorgesehen.'},
      {id:'h6',l:'Haupteingang',r:[184,164,50,36],e:['k1f8','k1f9'],f:'Brandmelderzentrale im Untergeschoss, bei Alarm Notruf durch das Pflegepersonal, kein Anzeigetableau, kein Schlüsseldepot am Haupteingang.'},
      {id:'h7',l:'Technik',r:[138,122,60,40],e:['k1f11'],f:'Die Sicherheitsstromversorgung speist ausschließlich die Sicherheitsbeleuchtung.'},
      {id:'h8',l:'Fernwärmestation',r:[300,212,58,38],e:[],f:'Fernwärmeübergabestation, wassergefährdende Stoffe nur in Kleinmengen, Löschwasser über Mischwasserkanal, keine Rückhaltung erforderlich.'}]},
    k3:{svg:`<rect width="360" height="320" class="lbp-g"/><rect x="0" y="276" width="360" height="44" class="lbp-road"/><text x="180" y="303" class="lbp-l">Hagenstraße</text>
      <rect x="130" y="170" width="120" height="104" class="lbp-park"/><rect x="146" y="188" width="86" height="64" class="lbp-fw"/><text x="189" y="224" class="lbp-l lbp-s">Aufstellfläche · Pkw-Pflaster</text>
      <circle cx="140" cy="200" r="9" class="lbp-tree"/><circle cx="244" cy="204" r="9" class="lbp-tree"/><circle cx="244" cy="238" r="9" class="lbp-tree"/>
      <circle cx="158" cy="268" r="5" class="lbp-pol"/><circle cx="172" cy="268" r="5" class="lbp-pol"/><circle cx="188" cy="268" r="5" class="lbp-pol"/><circle cx="204" cy="268" r="5" class="lbp-pol"/><text x="181" y="262" class="lbp-l lbp-s">Tor 3,50 m</text>
      <rect x="10" y="60" width="110" height="110" class="lbp-bld lbp-old"/><text x="65" y="150" class="lbp-l lbp-s">Bestand</text><rect x="14" y="104" width="50" height="40" class="lbp-misc"/><text x="39" y="128" class="lbp-l lbp-s">Sekretariat</text><circle cx="90" cy="80" r="7" class="lbp-door"/><text x="90" y="100" class="lbp-l lbp-s">Gong</text>
      <rect x="130" y="40" width="130" height="124" class="lbp-bld"/><rect x="140" y="50" width="66" height="60" class="lbp-aula"/><text x="173" y="84" class="lbp-l">Aula 310</text><rect x="210" y="50" width="44" height="60" class="lbp-ug"/><text x="232" y="84" class="lbp-l lbp-s">Foyer</text>
      <path d="M206 68 L214 68 M206 94 L214 94" class="lbp-dash"/><text x="196" y="140" class="lbp-l lbp-s">Lernbereiche OG</text>
      <circle cx="306" cy="252" r="7" class="lbp-hyd"/><text x="316" y="272" class="lbp-l lbp-s" text-anchor="end">Hydranten</text>`,
     hs:[
      {id:'s1',l:'Toreinfahrt',r:[146,256,70,24],e:['k3f1'],f:'3,50 m breite Toreinfahrt mit fest einbetonierten Pollern.'},
      {id:'s2',l:'Aufstellfläche',r:[132,172,116,82],e:['k3f2'],f:'Aufstellfläche vor der Aula auf dem Pausenhof, Pflasterbelag für Pkw-Lasten, zwei Platanen im Abstand von 4 m zur Fassade.'},
      {id:'s3',l:'Fassade Lernbereiche',r:[140,116,116,40],e:['k3f3','k3f4'],f:'Brüstungsoberkante 8,9 m über Gelände, Fenster der Lernbereiche als Festverglasung.'},
      {id:'s4',l:'Aula',r:[140,50,66,60],e:['k3f5','k3f9'],f:'Aula mit 310 Plätzen wird als Mehrzweckraum behandelt, Rauchableitung ausschließlich über öffenbare Fenster im Erdgeschoss.'},
      {id:'s5',l:'Aula-Ausgänge',r:[208,50,48,62],e:['k3f10'],f:'Beide Ausgänge der Aula führen ausschließlich in das Foyer, das als Pausenhalle genutzt wird.'},
      {id:'s6',l:'Pausengong',c:[90,82,18],e:['k3f6'],f:'Als Alarmsignal wird der vorhandene Pausengong verwendet.'},
      {id:'s7',l:'Sekretariat',r:[12,102,54,44],e:['k3f7'],f:'Handauslösung der Alarmierung ausschließlich im Sekretariat, besetzt von 7:30 bis 13:30 Uhr.'},
      {id:'s8',l:'Hydranten',c:[306,252,22],e:[],f:'Zwei Überflurhydranten DN 100 in 40 m und 65 m Lauflinie, 1.600 l/min über zwei Stunden, beschildert und regelmäßig geprüft.'}]}
  };
  function hsShape(h,cls,extra){ return h.r?`<rect x="${h.r[0]}" y="${h.r[1]}" width="${h.r[2]}" height="${h.r[3]}" rx="6" class="${cls}" ${extra}/>`:`<circle cx="${h.c[0]}" cy="${h.c[1]}" r="${h.c[2]}" class="${cls}" ${extra}/>`; }
  function vbPlan(d,k,ev){
    const P=PLAN[k.id]; if(!P) return '<div class="m-card"><p>Für dieses Konzept gibt es keinen Lageplan.</p></div>';
    const key=h=>k.id+':'+h.id;
    let svg=`<svg viewBox="0 0 360 320" role="img" aria-label="Lageplan zum Anklicken">${P.svg}`;
    P.hs.forEach(h=>{
      const v=st.pl[key(h)], bad=h.e.length>0; let cls='lbp-hs';
      if(v==='m') cls+=' m'; else if(v==='ok') cls+=' k';
      if(ev){ if(bad&&v==='m') cls+=' hit'; else if(bad) cls+=' miss'; else if(v==='m') cls+=' fp'; }
      if(st.psel===h.id) cls+=' sel';
      svg+=`<g class="lbp-g2" tabindex="0" role="button" aria-label="${esc(h.l)}" onclick="LB.vbspot('${h.id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();LB.vbspot('${h.id}')}">${hsShape(h,cls,'')}</g>`;
    });
    svg+='</svg>';
    const sel=P.hs.find(h=>h.id===st.psel);
    const panel=sel?`<div class="m-card lx-fade"><div class="m-eyebrow">${esc(sel.l)}</div><p><strong>Angabe im Konzept:</strong> ${esc(sel.f)}</p>${ev?'':`<p>Reicht das aus Sicht der Feuerwehr?</p><div class="lbsim-pick"><button type="button" class="m-go2" onclick="LB.vbset('${sel.id}','m')">Mangel</button><button type="button" class="btn btn-ghost" onclick="LB.vbset('${sel.id}','ok')">In Ordnung</button></div>`}${ev?(sel.e.length?sel.e.map(id=>{ const e=k.fehler.find(x=>x.id===id); return e?`<div class="lb-err hit"><p><strong>Problem:</strong> ${esc(e.problem)}</p><p><strong>Begründung:</strong> ${esc(e.begruendung)}</p><p><strong>Lösung:</strong> ${esc(e.loesung)}</p></div>`:''; }).join(''):'<div class="lb-res good"><strong>Kein Mangel.</strong> Das Konzept regelt diesen Punkt ausreichend.</div>'):''}</div>`:`<p class="lbsim-md">Tippen Sie auf Stellen im Plan. Sie sehen die Angabe aus dem Konzept und entscheiden, ob dort ein Mangel steckt.</p>`;
    const bad=P.hs.filter(h=>h.e.length), got=bad.filter(h=>st.pl[key(h)]==='m').length, fa=P.hs.filter(h=>!h.e.length&&st.pl[key(h)]==='m').length, nset=P.hs.filter(h=>st.pl[key(h)]).length;
    const sum=ev?`<div class="m-card lb-sum ${got===bad.length&&!fa?'good':'warn'}"><div class="m-eyebrow">Ergebnis</div><p><strong>${got} von ${bad.length}</strong> Mängelstellen im Plan erkannt, ${fa} zu Unrecht als Mangel markiert.</p><p>Mängel ohne Bezug zum Plan (zum Beispiel Räumungsübungen, Löschwasserrückhaltung) finden Sie in den Modi Schreiben und Markieren. Tippen Sie auf eine Stelle für die Lösung.</p></div>`:`<div class="lb-bar"><span>${nset} von ${P.hs.length} Stellen beurteilt</span></div>`;
    return sum+`<div class="m-card lbp">${svg}</div>${panel}<div class="lb-act">${ev?'<button type="button" class="btn btn-ghost" onclick="LB.again()">Plan neu bearbeiten</button>':'<button type="button" class="m-go2" onclick="LB.eval()">Auswerten</button>'}</div>`;
  }
  function vbRender(){
    const root=$('lb-vb-root'), d=D(), k=K(); if(!root||!d||!k) return;
    const ev=!!st.ev[k.id];
    const tabs=d.konzepte.map(c=>`<button type="button" class="lb-ktab${c.id===k.id?' on':''}" onclick="LB.pick('${c.id}')">${esc(c.titel)}</button>`).join('');
    const cards=d.punkte.map((p,i)=>{
      const ab=(k.abschnitte.find(x=>x.punkt===p.id)||{}).text||'';
      const a=ans(k.id,p.id), bearb=done(k.id,p.id);
      return `<section class="lb-pt${bearb?' done':''}" id="lb-p-${p.id}">
        <header><span class="lb-n">${String(i+1).padStart(2,'0')}</span><h3>${esc(p.name)}</h3><span class="lb-badge" aria-hidden="true">${bearb?'bearbeitet':''}</span></header>
        <blockquote class="lb-txt">${esc(ab)}</blockquote>
        ${ev?'':`<details class="lb-write"${(a.p||a.b||a.l)?' open':''}><summary>Stellung nehmen</summary>
          <label>Problem<textarea rows="2" oninput="LB.type('${p.id}','p',this)" placeholder="Was ist unklar, unkonkret oder für den Einsatz unbeantwortet?">${esc(a.p)}</textarea></label>
          <label>Begründung aus Feuerwehrsicht<textarea rows="2" oninput="LB.type('${p.id}','b',this)" placeholder="Warum braucht die Feuerwehr das im Einsatz?">${esc(a.b)}</textarea></label>
          <label>Lösungsvorschlag<textarea rows="2" oninput="LB.type('${p.id}','l',this)" placeholder="Was soll der Bauherr ändern oder ergänzen?">${esc(a.l)}</textarea></label>
        </details>`}
        ${ev?result(k,p,a,bearb):''}
      </section>`;
    }).join('');
    if(st.mode==='mark'||st.mode==='plan'){ root.innerHTML=`${vbModeBar()}<div class="lb-ktabs" role="tablist">${tabs}</div><div class="m-card lb-obj"><div class="m-eyebrow">Objekt</div><p>${esc(k.objekt)}</p></div>`+(st.mode==='mark'?vbMark(d,k,ev):vbPlan(d,k,ev)); return; }
    root.innerHTML=`${vbModeBar()}<div class="lb-ktabs" role="tablist">${tabs}</div>
      <div class="m-card lb-obj"><div class="m-eyebrow">Objekt</div><p>${esc(k.objekt)}</p></div>
      ${ev?summary(k):`<div class="lb-bar"><div class="lb-barfill" id="lb-barfill" style="width:${Math.min(100,count(k.id)/5*100)}%"></div><span id="lb-cnt">${count(k.id)} von 9 Punkten bearbeitet · gefordert: mindestens 5</span></div>`}
      <div class="lb-pts">${cards}</div>
      <div class="lb-act">${ev?`<button type="button" class="btn btn-ghost" onclick="LB.again()">Konzept neu bearbeiten</button>`:`<button type="button" class="m-go2" onclick="LB.eval()">Auswerten ${''}</button>`}</div>`;
  }
  function type(p,f,el){
    const k=K(); ans(k.id,p)[f]=el.value; save();
    const c=count(k.id), cnt=$('lb-cnt'), bf=$('lb-barfill'), sec=$('lb-p-'+p);
    if(cnt) cnt.textContent=c+' von 9 Punkten bearbeitet · gefordert: mindestens 5';
    if(bf) bf.style.width=Math.min(100,c/5*100)+'%';
    if(sec){ sec.classList.toggle('done',done(k.id,p)); const b=sec.querySelector('.lb-badge'); if(b) b.textContent=done(k.id,p)?'bearbeitet':''; }
  }
  function found(k,e){
    const key=k.id+':'+e.id; if(st.m[key]!=null) return !!st.m[key];
    const a=(st.a[k.id]||{})[e.punkt]||{}; const t=((a.p||'')+' '+(a.b||'')+' '+(a.l||'')).toLowerCase();
    const kw=e.schluesselwoerter||[]; const hits=kw.filter(w=>t.includes(String(w).toLowerCase())).length;
    return hits>=Math.min(2,kw.length)&&done(k.id,e.punkt);
  }
  function result(k,p,a,bearb){
    const errs=k.fehler.filter(e=>e.punkt===p.id), okp=k.ok_punkte.includes(p.id);
    let head='';
    if(okp) head=bearb?'<div class="lb-res warn"><strong>Hier gab es keinen Mangel.</strong> Prüfe, ob deine Forderung wirklich nötig ist oder ob das Konzept den Punkt schon ausreichend regelt.</div>':'<div class="lb-res good"><strong>Kein Mangel.</strong> Der Punkt ist im Konzept ausreichend geregelt, hier musst du nichts fordern.</div>';
    else if(!bearb) head='<div class="lb-res miss"><strong>Nicht bearbeitet.</strong> Hier steckt mindestens ein Mangel im Konzept.</div>';
    const list=errs.map(e=>{
      const f=found(k,e);
      return `<div class="lb-err ${f?'hit':'no'}"><div class="lb-errh"><span>${f?'Erkannt':'Nicht getroffen'}</span>
        <label class="lb-self"><input type="checkbox" ${f?'checked':''} onchange="LB.mark('${k.id}:${e.id}',this.checked)"> habe ich sinngemäß genannt</label></div>
        <p class="lb-q">„${esc(e.fundstelle)}“</p>
        <p><strong>Problem:</strong> ${esc(e.problem)}</p><p><strong>Begründung:</strong> ${esc(e.begruendung)}</p><p><strong>Lösung:</strong> ${esc(e.loesung)}</p></div>`;
    }).join('');
    return head+list;
  }
  function summary(k){
    const errs=k.fehler, nf=errs.filter(e=>found(k,e)).length;
    const pts=new Set(errs.filter(e=>found(k,e)).map(e=>e.punkt)).size;
    const good=pts>=5;
    return `<div class="m-card lb-sum ${good?'good':'warn'}"><div class="m-eyebrow">Ergebnis</div>
      <p><strong>${nf} von ${errs.length}</strong> Mängeln erkannt, zu <strong>${pts}</strong> Punkten mit Mangel Stellung genommen.</p>
      <p>${good?'Ziel erreicht: Stellung zu mindestens 5 Punkten mit Begründung gilt als erfüllt.':'Noch nicht erreicht: gefordert ist die begründete Stellung zu mindestens 5 Punkten.'}</p>
      <p class="m-t2">Gesprächstipp: ${esc(k.gespraechstipp||'')}</p></div>`;
  }



  return {
    fach, alt, altAll, ok, submit, toggle, typed:mask, lock, render, ask, closeModal, fieldSubmit, fieldTyped,
    onShow(id){
      if(id==='v-lb-start'){ if(!shown){ shown=true; } render(); }
      if(ALTP.includes(id)) altApply(id); else if(ALT) ALT=null;
      if(id==='v-lb-vb') vbInit();
      const mc={'v-lb-ibk-mc':'ibk','v-lb-feuak-mc':'rm','v-lb-vb-mc':'kl2'}[id];
      if(mc){ const go=()=>LBMC.init(mc); if(typeof LBMC!=='undefined') go(); else LAZY.script('js/lb-mc.js').then(go).catch(()=>TOAST.show('Der Test konnte nicht geladen werden. Bitte Verbindung prüfen.',{type:'info'})); }
    },
    // Laufbahn gibt es nur im Master-Jahrgang; ohne Passwort geht es zur Sperrseite
    guard(id){ if(!/^v-lb-/.test(id)) return id; if(typeof JG!=='undefined'&&!JG.isMaster()) return 'v-pruefung'; return /^v-lb-(ibk|vb|vak|feuak)/.test(id)&&!ok()?'v-lb-start':id; },
    vbmode(m){ st.mode=m; st.psel=null; save(); vbRender(); },
    vbtog(pid,i){ const k=K(), key=k.id+':'+pid+':'+i; if(st.mk[key]) delete st.mk[key]; else st.mk[key]=1; save(); const y=window.scrollY; vbRender(); window.scrollTo(0,y); },
    vbspot(id){ st.psel=st.psel===id?null:id; save(); const y=window.scrollY; vbRender(); window.scrollTo(0,y); },
    vbset(id,v){ const k=K(); st.pl[k.id+':'+id]=v; save(); const y=window.scrollY; vbRender(); window.scrollTo(0,y); },
    pick(id){ st.psel=null; st.k=id; save(); vbRender(); window.scrollTo({top:0}); },
    type,
    eval(){ const k=K(); st.ev[k.id]=1; save(); vbRender(); window.scrollTo({top:0,behavior:'smooth'}); },
    again(){ const k=K(); delete st.ev[k.id]; delete st.a[k.id]; Object.keys(st.mk).forEach(x=>{ if(x.startsWith(k.id+':')) delete st.mk[x]; }); Object.keys(st.pl).forEach(x=>{ if(x.startsWith(k.id+':')) delete st.pl[x]; }); st.psel=null; Object.keys(st.m).forEach(x=>{ if(x.startsWith(k.id+':')) delete st.m[x]; }); save(); vbRender(); window.scrollTo({top:0}); },
    mark(key,v){ st.m[key]=v?1:0; save(); const y=window.scrollY; vbRender(); window.scrollTo(0,y); }
  };
})();

