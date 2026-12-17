const $=(s,r=document)=>r.querySelector(s);
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TYPEN={tp:'Ressourcenpakete',mod:'Mods',modpack:'Modpacks'};
const LOADER={fabric:'Fabric',forge:'Forge',neoforge:'NeoForge',quilt:'Quilt'};
const ENV={client:'Clientseitig',server:'Serverseitig',beides:'Client und Server'};
const vcmp=(a,b)=>{const x=a.split('.').map(Number),y=b.split('.').map(Number);for(let i=0;i<4;i++){if((x[i]||0)!==(y[i]||0))return(y[i]||0)-(x[i]||0)}return 0};
const uniq=a=>[...new Set(a)];
const mcOf=p=>uniq(p.versionen.flatMap(v=>v.mc)).sort(vcmp);
const loOf=p=>uniq(p.versionen.flatMap(v=>v.loader||[]));
const lastOf=p=>p.versionen.map(v=>v.datum||'').sort().pop()||'';
const isNew=p=>lastOf(p)&&(Date.now()-new Date(lastOf(p)))/864e5<=14;
const yt=s=>{s=String(s||'');const m=s.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)||s.match(/^([\w-]{11})$/);return m&&m[1]};
const href=d=>d;
function toast(t){let el=$('#toast');if(!el){el=document.createElement('div');el.id='toast';el.className='toast';el.setAttribute('role','status');document.body.appendChild(el)}
  el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),5000)}
const copy=u=>(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast('Link kopiert ✓')).catch(()=>toast('Kopieren nicht möglich. Link: '+u));
const md=s=>window.marked?marked.parse(String(s||''),{breaks:true}):esc(s).replace(/\n/g,'<br>');
const root=document.documentElement;
try{root.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){root.dataset.theme='dark'}

function fancy(sel){
  const w=document.createElement('div');w.className='cs';sel.classList.add('cs-native');sel.parentNode.insertBefore(w,sel);w.appendChild(sel);
  const b=document.createElement('button'),l=document.createElement('div');b.type='button';b.className='cs-btn';l.className='cs-list';w.append(b,l);
  const sync=()=>{b.innerHTML=`<span>${esc(sel.selectedOptions[0]?.textContent||'')}</span><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`;
    b.classList.toggle('ph',sel.value==='');
    l.innerHTML=[...sel.options].map((o,i)=>`<div class="cs-opt${o.selected?' on':''}${o.value===''&&sel.id!=='sort'?' ph':''}" data-i="${i}">${esc(o.textContent)}</div>`).join('')};
  sync();
  b.onclick=e=>{e.stopPropagation();document.querySelectorAll('.cs.open').forEach(x=>x!==w&&x.classList.remove('open'));w.classList.toggle('open')};
  l.onclick=e=>{const o=e.target.closest('.cs-opt');if(!o)return;sel.selectedIndex=+o.dataset.i;sync();w.classList.remove('open');sel.dispatchEvent(new Event('change',{bubbles:true}))};
}
document.addEventListener('click',()=>document.querySelectorAll('.cs.open').forEach(x=>x.classList.remove('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.cs.open').forEach(x=>x.classList.remove('open'))});
function renderTop(){
  $('#top').outerHTML=`<header class="topbar"><a class="ib" href="${SEITE.home}" title="Startseite">⌂</a>
  <a class="logo" href="index.html"><img src="${SEITE.logo}" alt="${esc(SEITE.name)}" onerror="this.outerHTML='<b>${esc(SEITE.name)}</b>'"></a><span class="sp"></span>
  <button class="ib" id="th" title="Hell/Dunkel">◐</button></header>`;
  $('#th').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}};
}
renderTop();
function iconHtml(p,c='ico'){return `<img class="${c}" src="${esc(p.icon||'')}" alt="" onerror="this.style.visibility='hidden'">`}

if(document.body.dataset.page==='index'){
  const S={typ:'tp',q:'',sort:'neu',mc:new Set,lo:new Set,kat:new Set,env:new Set,vq:'',all:false,_a:1};
  const tog=(set,v)=>{set.has(v)?set.delete(v):set.add(v);draw()};
  const pool=()=>PROJEKTE.filter(p=>p.typ===S.typ);
  function opts(title,arr,set,lab=x=>x){return arr.length?`<div class="box"><h3>${title}</h3>${arr.map(v=>`<label class="opt ${set.has(v)?'on':''}"><input type="checkbox" ${set.has(v)?'checked':''} data-s="${title}" data-v="${esc(v)}">${esc(lab(v))}</label>`).join('')}</div>`:''}
  function draw(){
    const P=pool();
    $('#tabs').innerHTML=Object.entries(TYPEN).map(([k,n])=>`<button class="tab ${k===S.typ?'on':''}" data-t="${k}">${n}</button>`).join('');
    let mcs=uniq(P.flatMap(mcOf)).sort(vcmp);const mcShow=mcs.filter(v=>v.includes(S.vq));
    const sets={'Spielversion':S.mc,'Loader':S.lo,'Kategorie':S.kat,'Umgebung':S.env};
    $('#side').innerHTML=`<div class="box"><h3>Spielversion</h3><input class="in" id="vq" placeholder="Suchen …" value="${esc(S.vq)}" style="margin-bottom:8px">
      ${(S.all?mcShow:mcShow.slice(0,7)).map(v=>`<label class="opt ${S.mc.has(v)?'on':''}"><input type="checkbox" ${S.mc.has(v)?'checked':''} data-s="Spielversion" data-v="${v}">${v}</label>`).join('')}
      <label class="opt"><input type="checkbox" id="all" ${S.all?'checked':''}>Alle Versionen anzeigen</label></div>`
      +(S.typ!=='tp'?opts('Loader',uniq(P.flatMap(loOf)),S.lo,x=>LOADER[x]||x):'')
      +opts('Kategorie',uniq(P.flatMap(p=>p.kategorien||[])).sort(),S.kat)
      +(S.typ!=='tp'?opts('Umgebung',uniq(P.map(p=>p.umgebung).filter(Boolean)),S.env,x=>ENV[x]):'');
    $('#side').dataset.sets='1';
    let L=P.filter(p=>(!S.mc.size||mcOf(p).some(v=>S.mc.has(v)))&&(!S.lo.size||loOf(p).some(v=>S.lo.has(v)))&&(!S.kat.size||(p.kategorien||[]).some(v=>S.kat.has(v)))&&(!S.env.size||S.env.has(p.umgebung))&&(p.titel+' '+p.kurz).toLowerCase().includes(S.q.toLowerCase()));
    L.sort((a,b)=>S.sort==='name'?a.titel.localeCompare(b.titel):lastOf(b).localeCompare(lastOf(a)));
    $('#list').innerHTML=L.length?L.map(p=>`<a class="card" href="projekt.html?id=${encodeURIComponent(p.id)}">${iconHtml(p)}<div><h2>${esc(p.titel)}${isNew(p)?'<span class="new">Neu</span>':''}</h2>
      <p class="mu">${esc(p.kurz)}</p><div class="chips">${(p.kategorien||[]).map(k=>`<span class="chip">${esc(k)}</span>`).join('')}
      ${loOf(p).map(l=>`<span class="chip ac">${LOADER[l]||l}</span>`).join('')}<span class="chip">${mcOf(p)[0]||''}${mcOf(p).length>1?' – '+mcOf(p).slice(-1):''}</span></div></div></a>`).join(''):'<div class="empty">Keine Projekte gefunden. Passe die Filter an.</div>';
    $('#list').classList.toggle('anim',!!S._a);S._a=0;
    const f=$('#vq');if(f&&document.activeElement===document.body&&S._f){f.focus();f.setSelectionRange(99,99)}
  }
  document.addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){S.typ=t.dataset.t;S._a=1;['mc','lo','kat','env'].forEach(k=>S[k].clear());draw()}});
  document.addEventListener('change',e=>{const el=e.target;if(el.id==='all'){S.all=el.checked;draw()}else if(el.dataset.s){const m={Spielversion:S.mc,Loader:S.lo,Kategorie:S.kat,Umgebung:S.env};tog(m[el.dataset.s],el.dataset.v)}});
  document.addEventListener('input',e=>{if(e.target.id==='vq'){S.vq=e.target.value;S._f=1;draw();const f=$('#vq');f.focus();f.setSelectionRange(99,99)}});
  $('#q').oninput=e=>{S.q=e.target.value;draw();};$('#sort').onchange=e=>{S.sort=e.target.value;draw()};fancy($('#sort'));
  draw();
}

if(document.body.dataset.page==='projekt'){
  const prm=new URLSearchParams(location.search),p=PROJEKTE.find(x=>x.id===prm.get('id')),M=$('#main');
  if(!p){M.innerHTML='<div class="empty">Projekt nicht gefunden. <a href="index.html" style="color:var(--ac)">Zur Übersicht</a></div>'}
  else{
    document.title=p.titel;const vs=[...p.versionen].sort((a,b)=>(b.datum||'').localeCompare(a.datum||''));
    let tab=prm.get('v')?'Versionen':'Beschreibung';const hl=prm.get('v');
    const link=v=>`${location.origin}${location.pathname}?id=${encodeURIComponent(p.id)}&v=${encodeURIComponent(v)}`;
    const loChips=l=>(l||[]).map(x=>`<span class="chip ac">${LOADER[x]||x}</span>`).join('');
    function view(){
      const y=yt(p.youtube),secs=['Beschreibung',...(p.galerie?.length?['Galerie']:[]),'Changelog','Versionen'];
      const body={
        Beschreibung:`${y?`<iframe class="yt" src="https://www.youtube-nocookie.com/embed/${y}" allowfullscreen></iframe>`:''}<div class="prose">${md(p.beschreibung)}</div>`,
        Galerie:`<div class="gal">${(p.galerie||[]).map(g=>`<a href="${esc(g.bild)}" target="_blank"><img src="${esc(g.bild)}" alt="${esc(g.titel)}" title="${esc(g.titel)}"></a>`).join('')}</div>`,
        Changelog:vs.map(v=>`<h3>${esc(v.name)} <span class="mu sm">${esc(v.datum||'')}</span></h3><div class="prose" style="margin-bottom:22px">${md(v.changelog||'Kein Changelog.')}</div>`).join(''),
        Versionen:vs.map(v=>`<div class="row ${hl===v.name?'hl':''}"><div class="f"><b>${esc(v.name)}</b><div class="chips">${loChips(v.loader)}${v.mc.map(m=>`<span class="chip">${m}</span>`).join('')}</div></div>
          <button class="btn g" data-c="${esc(v.name)}">Link kopieren</button><a class="btn" href="${esc(href(v.datei))}" ${/^https?:/.test(v.datei)?'target="_blank" rel="noopener"':'download'}>Download</a></div>`).join('')
      };
      const mc=mcOf(p),lo=loOf(p);
      M.innerHTML=`<div class="head">${iconHtml(p)}<div style="flex:1"><h1>${esc(p.titel)}${isNew(p)?'<span class="new">Neu</span>':''}</h1><p class="mu">${esc(p.kurz)}</p><div class="chips">${(p.kategorien||[]).map(k=>`<span class="chip">${esc(k)}</span>`).join('')}</div></div>
        <div style="display:flex;gap:10px;align-items:center;align-self:flex-start"><button class="ib" id="sh" title="Teilen" aria-label="Teilen"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg></button><button class="btn" id="dl">Herunterladen</button></div></div>
        <div class="col"><div><div class="sec">${secs.map(s=>`<button class="${s===tab?'on':''}" data-tab="${s}">${s}</button>`).join('')}</div>${body[tab]}</div>
        <aside class="side"><div class="box"><h3>Kompatibilität</h3><p class="mu">Minecraft: Java Edition</p><div class="chips">${mc.map(m=>`<span class="chip">${m}</span>`).join('')}</div>
          ${lo.length?`<p class="mu" style="margin-top:14px">Plattformen</p><div class="chips">${loChips(lo)}</div>`:''}
          ${p.umgebung&&p.typ!=='tp'?`<p class="mu" style="margin-top:14px">Unterstützte Umgebungen</p><div class="chips"><span class="chip">${ENV[p.umgebung]}</span></div>`:''}</div>
        ${p.links&&Object.entries(p.links).some(([,u])=>u)?`<div class="box"><h3>Links</h3>${Object.entries(p.links).filter(([,u])=>u).map(([n,u])=>`<a class="opt" href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</div>`:''}
        ${p.abhaengigkeiten?.length?`<div class="box"><h3>Abhängigkeiten</h3>${p.abhaengigkeiten.map(d=>`<a class="row" href="${esc(d.link)}" target="_blank" rel="noopener"><div class="f"><b>${esc(d.name)}</b> <span class="mu sm">${esc(d.kurz||'')}</span></div>⬇</a>`).join('')}</div>`:''}
        <div class="box mu sm">Autor: ${esc(p.autor||'')}</div></aside></div>`;
    }
    function modal(){
      const mc=mcOf(p),tp=p.typ==='tp',lo=loOf(p),m=$('#modal');
      m.innerHTML=`<div class="mb"><div style="display:flex;justify-content:space-between"><h2>${esc(p.titel)} herunterladen</h2><button class="ib" data-x>✕</button></div>
      <div class="two${tp?' one':''}"><select id="sm"><option value="">Spielversion auswählen</option>${mc.map(v=>`<option>${v}</option>`).join('')}</select>
      ${tp?'':`<select id="sl"><option value="">Loader auswählen</option>${lo.map(l=>`<option value="${l}">${LOADER[l]||l}</option>`).join('')}</select>`}</div><div id="res" class="mu sm">Wähle ${tp?'eine Version':'Version und Loader'}.</div></div>`;
      m.querySelectorAll('select').forEach(fancy);m.classList.add('on');
      const upd=()=>{const v=$('#sm').value,l=tp?'':$('#sl').value;if(!v||(!tp&&!l))return;
        const hit=vs.filter(x=>x.mc.includes(v)&&(tp||(x.loader||[]).includes(l)));
        $('#res').innerHTML=hit.length?hit.map(x=>`<div class="row"><div class="f"><b>${esc(x.name)}</b></div><a class="btn" href="${esc(href(x.datei))}" ${/^https?:/.test(x.datei)?'target="_blank" rel="noopener"':'download'}>Download</a></div>`).join(''):'Für diese Auswahl gibt es keine Datei.'};
      m.onchange=upd;
    }
    M.addEventListener('click',e=>{const t=e.target.closest('[data-tab]'),c=e.target.closest('[data-c]');
      if(t){tab=t.dataset.tab;view()}
      if(c)copy(link(c.dataset.c))
      const sh=e.target.closest('#sh');
      if(sh){const u=`${location.origin}${location.pathname}?id=${encodeURIComponent(p.id)}`;
        if(navigator.share&&matchMedia('(pointer:coarse)').matches){navigator.share({title:p.titel,text:p.titel,url:u}).catch(()=>{})}
        else copy(u)}
      if(e.target.id==='dl')modal()});
    $('#modal').addEventListener('click',e=>{if(e.target.id==='modal'||e.target.closest('[data-x]'))$('#modal').classList.remove('on')});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')$('#modal').classList.remove('on')});
    view();
  }
}
