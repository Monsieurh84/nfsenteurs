/* NF SENTEURS — maquette · composants partagés */
(function(){
"use strict";

const LOGO = "https://nfsenteurs.com/wp-content/uploads/2021/12/LOGO-NF-SENTEURS-PDF-SANS-FOND-.pdf-1.png";
const P = window.NF_PRODUCTS || [];
const B = window.NF_BRANDS || [];

/* ---------- Familles : couleur + code nuancier ---------- */
const FAM = {
  "Ambrée":     {c:"#c48a45", code:"NF·01"},
  "Aquatique":  {c:"#6f9cb4", code:"NF·02"},
  "Aromatique": {c:"#7c9670", code:"NF·03"},
  "Boisée":     {c:"#7a5a3f", code:"NF·04"},
  "Chyprée":    {c:"#5f6a48", code:"NF·05"},
  "Cuirée":     {c:"#4b3428", code:"NF·06"},
  "Épicée":     {c:"#b3542f", code:"NF·07"},
  "Florale":    {c:"#c98d9b", code:"NF·08"},
  "Fruitée":    {c:"#d06a52", code:"NF·09"},
  "Gourmande":  {c:"#b9874f", code:"NF·10"},
  "Hespéridée": {c:"#d9ad3c", code:"NF·11"},
  "Lactée":     {c:"#d9cdb8", code:"NF·12", light:true},
  "Musquée":    {c:"#b4a9c0", code:"NF·13"},
  "Orientale":  {c:"#8a3a36", code:"NF·14"},
  "Oud":        {c:"#3a2a21", code:"NF·15"},
  "Poudrée":    {c:"#d7b6bc", code:"NF·16"},
  "Verte":      {c:"#6c8a4f", code:"NF·17"},
  "Fougère":    {c:"#4e6a50", code:"NF·18"}
};
const famName = f => { if(!f) return f; const k=Object.keys(FAM).find(k=>k.toLowerCase()===f.toLowerCase()); return k||f; };
P.forEach(p=>{ p.fam=(p.fam||[]).map(famName); });

const ING = window.NF_ING || null;
const famImg = (f,w) => !ING ? "" : (ING.wpFam && ING.wpFam(f,w)) || (ING.fam[f] ? ING.byKey(ING.fam[f],w) : "");
const noteImg = (n,w) => ING ? ING.url(n,w) : "";
const slugify = s => s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const euro = n => (Math.round(n*100)/100).toLocaleString("fr-FR",{minimumFractionDigits: n%1?2:0, maximumFractionDigits:2})+" €";
const esc = s => String(s==null?"":s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
const brandOf = name => B.find(b=>b.name===name);
const famCount = f => P.filter(p=>p.fam.includes(f)).length;
const store = {
  get(k,d){ try{ const v=localStorage.getItem("nf_"+k); return v?JSON.parse(v):d; }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem("nf_"+k,JSON.stringify(v)); }catch(e){} }
};

const I = {
  search:'<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
  user:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  heart:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z"/></svg>',
  bag:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  burger:'<svg viewBox="0 0 24 24"><path d="M3 8h18M3 16h12"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none"><path d="M5 5l14 14M19 5 5 19"/></svg>',
  chev:'<svg viewBox="0 0 10 6"><path d="M1 1l4 4 4-4" stroke="currentColor" fill="none"/></svg>',
  arrowL:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  arrowR:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
  arrow:'<svg viewBox="0 0 24 10" width="22" fill="none" stroke="currentColor"><path d="M0 5h22M18 1l4 4-4 4"/></svg>'
};

/* ---------- Composants ---------- */
function pastille(f,lg){ const d=FAM[f]||{c:"#999"}; return `<a class="pastille${lg?" lg":""}" href="boutique.html?famille=${encodeURIComponent(f)}" style="--c:${d.c}"><i></i>${esc(f)}</a>`; }
function card(p,opts={}){
  const alt = p.img && p.img[1];
  const wish = store.get("wish",[]).includes(p.s);
  const isNew = opts.newSet && opts.newSet.has(p.s);
  return `<article class="card">
    <div class="media">
      <a class="frame${alt?" has-alt":""}" href="produit.html?p=${p.s}" aria-label="${esc(p.n)} – ${esc(p.b)}">
        ${isNew?'<span class="tag dark">Nouveauté</span>':""}
        <img class="main" src="${p.img[0]}" alt="${esc(p.n)} – ${esc(p.b)}" loading="lazy" decoding="async">
        ${alt?`<img class="alt" src="${alt}" alt="" loading="lazy" decoding="async">`:""}
      </a>
      <button class="wish${wish?" on":""}" data-wish="${p.s}" aria-label="Ajouter à mes envies">${I.heart}</button>
      <button class="quick" data-add="${p.s}">Ajouter au panier</button>
    </div>
    <div class="meta">
      <a class="brand" href="maison.html?m=${slugify(p.b)}">${esc(p.b)}</a>
      <h3 class="name"><a href="produit.html?p=${p.s}">${esc(p.n)}</a></h3>
      <div class="row">
        <div class="pastilles">${p.fam.slice(0,2).map(f=>pastille(f)).join("")}</div>
        <span class="price num">${euro(p.pr)}${/ml/i.test(p.sz||"")?`<small>${esc(p.sz.split("/").sort((a,b)=>parseInt(a)-parseInt(b))[0].replace(/\s*ml/i," ml"))}</small>`:""}</span>
      </div>
    </div>
  </article>`;
}

/* ---------- Header ---------- */
function header(active){
  const brandsSorted=[...B].sort((a,b)=>a.name.localeCompare(b.name));
  const fams=Object.keys(FAM).filter(f=>famCount(f)>0);
  const feat = P.find(p=>/imperial vanilla/i.test(p.n)) || P[0];
  return `
  <div class="topbar" role="region" aria-label="Informations"><div class="ticker">${
    Array(2).fill(`<span>Maison de parfums rares</span><span>${B.length} maisons de niche sélectionnées</span><span>Conseil olfactif personnalisé</span><span>Emballage soigné</span><span>Paiement sécurisé</span>`).join("")
  }</div></div>
  <header class="hdr" id="hdr">
    <div class="hdr-in">
      <div style="display:flex;align-items:center;gap:22px;height:100%">
        <button class="burger tools-b" data-open="mnav" aria-label="Menu">${I.burger.replace('<svg','<svg width="24" height="24" stroke="currentColor" fill="none" stroke-width="1.3"')}</button>
        <ul class="nav">
          <li><a class="top${active==="home"?" on":""}" href="index.html">Accueil</a></li>
          <li><a class="top${active==="shop"?" on":""}" href="boutique.html">Boutique</a></li>
          <li><a class="top${active==="maisons"?" on":""}" href="maisons.html">Nos maisons ${I.chev}</a>
            <div class="mega"><div class="mega-in">
              <div><span class="eyebrow">Nos maisons</span><h4 style="margin-top:14px">${B.length} maisons<br><span class="it">rares</span></h4><p>Des parfumeurs indépendants, choisis un à un pour leur signature et la qualité de leurs matières.</p><a class="link-u" href="maisons.html">Toutes les maisons ${I.arrow}</a></div>
              <div class="mega-brands">${brandsSorted.map(b=>`<a href="maison.html?m=${b.slug}" title="${esc(b.name)}"><img src="${b.logo}" alt="${esc(b.name)}" loading="lazy"></a>`).join("")}</div>
              <a class="mega-feat" href="produit.html?p=${feat.s}"><div class="ph"><img src="${feat.img[0]}" alt="" loading="lazy"></div><div class="cap"><span class="eyebrow">Coup de cœur</span><b>${esc(feat.n)}</b><small style="color:var(--mute)">${esc(feat.b)} · ${euro(feat.pr)}</small></div></a>
            </div></div>
          </li>
          <li><a class="top${active==="familles"?" on":""}" href="boutique.html">Familles ${I.chev}</a>
            <div class="mega"><div class="mega-in" style="grid-template-columns:240px minmax(0,1fr)">
              <div><span class="eyebrow">Le nuancier</span><h4 style="margin-top:14px">Trouver sa<br><span class="it">famille olfactive</span></h4><p>Chaque parfum porte sa pastille : la couleur de sa famille, du premier regard.</p><a class="link-u" href="boutique.html">Tout le catalogue ${I.arrow}</a></div>
              <div class="mega-fams">${fams.map(f=>`<a href="boutique.html?famille=${encodeURIComponent(f)}" style="--c:${FAM[f].c}">${famImg(f,80)?`<img src="${famImg(f,80)}" alt="" loading="lazy">`:"<i></i>"}<span>${f}</span><small>${famCount(f)}</small></a>`).join("")}</div>
            </div></div>
          </li>
          <li><a class="top${active==="gift"?" on":""}" href="carte-cadeau.html">Carte cadeau</a></li>
          <li><a class="top" href="${(P.find(p=>/coffret/i.test(p.n))?"produit.html?p="+P.find(p=>/coffret/i.test(p.n)).s:"boutique.html")}">Coffret</a></li>
        </ul>
      </div>
      <a class="logo" href="index.html" aria-label="NF Senteurs – accueil"><img src="${LOGO}" alt="NF Senteurs" width="120" height="120"></a>
      <div class="tools">
        <button data-open="search" aria-label="Rechercher">${I.search}<span class="lbl">Rechercher</span></button>
        <a class="t-acc" href="#" aria-label="Mon compte">${I.user}</a>
        <a class="t-wish" href="#" aria-label="Mes envies">${I.heart}</a>
        <button data-open="cart" aria-label="Panier">${I.bag}<span class="cart-count" id="cc">0</span></button>
      </div>
    </div>
  </header>`;
}

function overlays(){
  const brandsSorted=[...B].sort((a,b)=>a.name.localeCompare(b.name));
  const fams=Object.keys(FAM).filter(f=>famCount(f)>0);
  return `
  <div class="veil" id="veil"></div>
  <aside class="drawer" id="cart" aria-label="Panier">
    <div class="drawer-h"><b>Votre panier</b><button class="x" data-close>${I.x}</button></div>
    <div class="drawer-b" id="cartBody"></div>
    <div class="drawer-f" id="cartFoot"></div>
  </aside>
  <aside class="drawer left" id="mnav" aria-label="Menu" style="overflow:hidden">
    <div class="drawer-h"><img src="${LOGO}" alt="NF Senteurs" style="height:44px"><button class="x" data-close>${I.x}</button></div>
    <div class="drawer-b"><nav class="mnav">
      <a href="index.html">Accueil</a>
      <a href="boutique.html">Boutique ${I.arrowR.replace('<svg','<svg width="16" stroke="currentColor" fill="none"')}</a>
      <button data-panel="pMaisons">Nos maisons ${I.arrowR.replace('<svg','<svg width="16" stroke="currentColor" fill="none"')}</button>
      <button data-panel="pFam">Familles olfactives ${I.arrowR.replace('<svg','<svg width="16" stroke="currentColor" fill="none"')}</button>
      <a href="carte-cadeau.html">Carte cadeau</a>
      <a href="boutique.html">Coffret découverte</a>
    </nav>
    <div style="margin-top:30px;display:grid;gap:14px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;font-weight:600"><a href="#">Mon compte</a><a href="#">Mes envies</a><a href="#">Contact</a></div></div>
    <div class="mpanel" id="pMaisons"><div class="drawer-h"><button class="back" data-back>${I.arrowL.replace('<svg','<svg width="14" stroke="currentColor" fill="none"')} Retour</button><button class="x" data-close>${I.x}</button></div>
      <div class="drawer-b"><p class="eyebrow" style="margin:10px 0 16px">Nos maisons</p><div class="mgrid">${brandsSorted.map(b=>`<a href="maison.html?m=${b.slug}"><img src="${b.logo}" alt="${esc(b.name)}" loading="lazy"></a>`).join("")}</div><p style="margin-top:22px"><a class="link-u" href="maisons.html">Toutes les maisons</a></p></div></div>
    <div class="mpanel" id="pFam"><div class="drawer-h"><button class="back" data-back>${I.arrowL.replace('<svg','<svg width="14" stroke="currentColor" fill="none"')} Retour</button><button class="x" data-close>${I.x}</button></div>
      <div class="drawer-b mfam"><p class="eyebrow" style="margin:10px 0 6px">Familles olfactives</p>${fams.map(f=>`<a href="boutique.html?famille=${encodeURIComponent(f)}" style="--c:${FAM[f].c}">${famImg(f,80)?`<img src="${famImg(f,80)}" alt="" loading="lazy">`:"<i></i>"}${f}<small style="margin-left:auto;color:var(--mute);font-family:var(--f-sans);font-size:12px">${famCount(f)}</small></a>`).join("")}</div></div>
  </aside>
  <div class="search" id="search" role="dialog" aria-label="Recherche">
    <div class="search-in">
      <div class="search-f">${I.search.replace('<svg','<svg width="28" stroke="currentColor" fill="none" stroke-width="1.2"')}<input id="q" type="search" placeholder="Un parfum, une maison, une note…" autocomplete="off"><button class="x" data-close>${I.x}</button></div>
      <div class="search-hint" id="qHint"><span class="eyebrow" style="margin-right:8px">Recherches fréquentes</span>${["Vanille","Oud","Rose","Ambre","Musc"].map(t=>`<button class="pastille lg" data-q="${t}" style="--c:var(--gold)"><i></i>${t}</button>`).join("")}</div>
      <div class="search-r" id="qRes"></div>
    </div>
  </div>
  <div class="toast" id="toast"><i></i><span></span></div>`;
}

function footer(){
  const brandsSorted=[...B].sort((a,b)=>a.name.localeCompare(b.name));
  return `
  <section class="sec tight bg-ivory" style="border-top:1px solid var(--line)"><div class="wrap news">
    <div><span class="eyebrow">La lettre NF Senteurs</span><h2 class="h-display h-m" style="margin-top:14px">Les nouveautés et les <span class="it">éditions rares</span>, en avant-première.</h2></div>
    <form onsubmit="event.preventDefault();NF.toast('Merci, votre inscription est bien prise en compte.');this.reset()"><label class="sr" for="nl">Adresse e-mail</label><input id="nl" type="email" required placeholder="Votre adresse e-mail"><button type="submit">S'inscrire</button></form>
  </div></section>
  <footer class="ftr">
    <div class="wrap">
      <div class="ftr-top">
        <div><img src="${LOGO}" alt="NF Senteurs"><p>Maison de parfums rares. Une sélection de parfumeurs indépendants, choisis pour leurs matières et leur singularité.</p></div>
        <div><h5>La boutique</h5><ul><li><a href="boutique.html">Tous les parfums</a></li><li><a href="maisons.html">Nos maisons</a></li><li><a href="carte-cadeau.html">Carte cadeau</a></li><li><a href="boutique.html">Coffret découverte</a></li></ul></div>
        <div><h5>Nos maisons</h5><ul>${brandsSorted.slice(0,7).map(b=>`<li><a href="maison.html?m=${b.slug}">${esc(b.name)}</a></li>`).join("")}<li><a href="maisons.html">Voir tout</a></li></ul></div>
        <div><h5>Service client</h5><ul><li><a href="#">Contact</a></li><li><a href="#">Livraison & retours</a></li><li><a href="#">Conditions générales de vente</a></li><li><a href="#">Mentions légales</a></li><li><a href="#">Politique de confidentialité</a></li></ul></div>
      </div>
      <div class="ftr-bot"><span>© ${new Date().getFullYear()} NF Senteurs — Tous droits réservés · Développé par Monsieur.H</span><div class="pay"><span>VISA</span><span>MASTERCARD</span><span>AMEX</span><span>APPLE PAY</span><span>PAYPAL</span></div></div>
    </div>
    <div class="ftr-wordmark">NF Senteurs</div>
  </footer>`;
}

/* ---------- Panier ---------- */
const cart = {
  items(){ return store.get("cart",[]); },
  save(it){ store.set("cart",it); cart.render(); },
  add(slug,size,qty=1){
    const p=P.find(x=>x.s===slug); if(!p) return;
    const it=cart.items(); const sz=size||(/ml/i.test(p.sz||"")?p.sz.split("/").sort((a,b)=>parseInt(a)-parseInt(b))[0].replace(/\s*ml/i," ml"):"");
    const f=it.find(x=>x.s===slug&&x.sz===sz); if(f) f.q+=qty; else it.push({s:slug,sz,q:qty});
    cart.save(it); open("cart");
  },
  render(){
    const it=cart.items(); const n=it.reduce((a,b)=>a+b.q,0);
    const cc=document.getElementById("cc"); if(cc) cc.textContent=n;
    const body=document.getElementById("cartBody"), foot=document.getElementById("cartFoot"); if(!body) return;
    if(!it.length){ body.innerHTML=`<div class="empty"><p>Votre panier est vide.</p><a class="btn" href="boutique.html">Découvrir la boutique</a></div>`; foot.innerHTML=""; return; }
    let tot=0;
    body.innerHTML=it.map((x,i)=>{ const p=P.find(y=>y.s===x.s); if(!p) return ""; tot+=p.pr*x.q;
      return `<div class="ci"><a class="ph" href="produit.html?p=${p.s}"><img src="${p.img[0]}" alt=""></a>
      <div><div class="b">${esc(p.b)}</div><div class="n">${esc(p.n)}</div><div class="s">${esc(x.sz||"")}</div>
      <div class="qty"><button data-q="${i}" data-d="-1" aria-label="Moins">–</button><span>${x.q}</span><button data-q="${i}" data-d="1" aria-label="Plus">+</button></div><br><button class="rm" data-rm="${i}">Retirer</button></div>
      <div class="p num">${euro(p.pr*x.q)}</div></div>`; }).join("");
    foot.innerHTML=`<div class="sub"><span>Sous-total</span><span class="num">${euro(tot)}</span></div>
      <div style="font-size:12px;color:var(--mute)">Taxes incluses. Frais de livraison calculés à l'étape suivante.</div>
      <button class="btn block" style="margin-top:18px" onclick="NF.toast('Maquette : le paiement sera branché sur Shopify Checkout.')">Commander · ${euro(tot)}</button>`;
  }
};

/* ---------- Ouverture panneaux ---------- */
function open(id){ const el=document.getElementById(id); if(!el) return; el.classList.add("on"); if(id!=="search") document.getElementById("veil").classList.add("on"); else document.getElementById("veil").classList.add("on"); document.body.style.overflow="hidden"; if(id==="search") setTimeout(()=>document.getElementById("q").focus(),300); }
function closeAll(){ document.querySelectorAll(".drawer.on,.search.on,.mpanel.on").forEach(e=>e.classList.remove("on")); document.getElementById("veil").classList.remove("on"); document.body.style.overflow=""; }

let toastT;
function toast(msg){ const t=document.getElementById("toast"); t.querySelector("span").textContent=msg; t.classList.add("on"); clearTimeout(toastT); toastT=setTimeout(()=>t.classList.remove("on"),2800); }

/* ---------- Carrousels (boucle infinie) ---------- */
function rail(root){
  const track=root.querySelector(".rail-track"); if(!track) return;
  const prog=root.querySelector(".rail-prog i");
  const step=()=>{ const c=track.children[0]; return c?c.getBoundingClientRect().width+parseFloat(getComputedStyle(track).columnGap||22):300; };
  const upd=()=>{ if(!prog) return; const max=track.scrollWidth-track.clientWidth; const w=track.clientWidth/track.scrollWidth*100; prog.style.width=w+"%"; prog.style.left=(max>0?track.scrollLeft/max*(100-w):0)+"%"; };
  const go=d=>{ const max=track.scrollWidth-track.clientWidth-4;
    if(d>0 && track.scrollLeft>=max) track.scrollTo({left:0}); else if(d<0 && track.scrollLeft<=4) track.scrollTo({left:max+4}); else track.scrollBy({left:d*step()}); };
  root.querySelectorAll("[data-dir]").forEach(b=>b.addEventListener("click",()=>go(+b.dataset.dir)));
  const scope=root.closest("section")||root; scope.querySelectorAll(".rail-nav [data-dir]").forEach(b=>{ if(!root.contains(b)) b.addEventListener("click",()=>go(+b.dataset.dir)); });
  track.addEventListener("scroll",upd,{passive:true}); window.addEventListener("resize",upd); setTimeout(upd,60);
}

/* ---------- Recherche ---------- */
function search(q){
  const res=document.getElementById("qRes"), hint=document.getElementById("qHint");
  q=q.trim().toLowerCase(); if(!q){ res.innerHTML=""; hint.style.display=""; return; }
  hint.style.display="none";
  const norm=s=>s.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase(); const nq=norm(q);
  const r=P.filter(p=>norm([p.n,p.b,p.fam.join(" "),(p.notes||[]).join(" "),p.top,p.heart,p.base].join(" ")).includes(nq)).slice(0,10);
  res.innerHTML=r.length?r.map(p=>card(p)).join(""):`<p class="lead" style="grid-column:1/-1">Aucun parfum ne correspond à « ${esc(q)} ».</p>`;
}

/* ---------- Init ---------- */
function intro(){
  let force=/[?&]intro=1/.test(location.search), seen=false;
  try{ seen=sessionStorage.getItem("nf_intro"+(location.pathname.includes("/v2/")?"_v2":""))==="1"; }catch(e){}
  if((seen&&!force) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try{ sessionStorage.setItem("nf_intro"+(location.pathname.includes("/v2/")?"_v2":""),"1"); }catch(e){}
  const el=document.createElement("div"); el.id="intro"; el.setAttribute("aria-hidden","true");
  el.innerHTML=`<svg class="i-arch" viewBox="0 0 200 280"><path d="M10 280 V100 A90 90 0 0 1 190 100 V280"/></svg>
    <div class="i-in"><img src="${LOGO}" alt=""><span class="i-line"></span><p class="i-t">Maison de parfums rares</p></div>`;
  document.body.appendChild(el); document.documentElement.classList.add("intro-on");
  const end=()=>{ if(el.classList.contains("out")) return; el.classList.add("out"); document.documentElement.classList.remove("intro-on"); setTimeout(()=>el.remove(),1300); };
  el.addEventListener("click",end); setTimeout(end,3100);
}
function mount(active){
  if(active==="home") intro();
  document.body.insertAdjacentHTML("afterbegin",header(active));
  document.body.insertAdjacentHTML("beforeend",footer()+overlays());
  cart.render();
  const hdr=document.getElementById("hdr");
  if(document.body.classList.contains("has-hero")){ hdr.classList.add("clear"); }
  const onS=()=>{ const y=window.scrollY; hdr.classList.toggle("scrolled",y>40); if(document.body.classList.contains("has-hero")) hdr.classList.toggle("clear",y<8); };
  window.addEventListener("scroll",onS,{passive:true}); onS();
  document.addEventListener("click",e=>{
    const t=e.target.closest("[data-open],[data-close],[data-add],[data-wish],[data-q],[data-rm],[data-panel],[data-back]"); if(!t){ if(e.target.id==="veil") closeAll(); return; }
    if(t.dataset.open){ e.preventDefault(); open(t.dataset.open); }
    else if(t.hasAttribute("data-close")) closeAll();
    else if(t.dataset.add){ e.preventDefault(); cart.add(t.dataset.add); }
    else if(t.dataset.wish){ e.preventDefault(); let w=store.get("wish",[]); const on=w.includes(t.dataset.wish); w=on?w.filter(x=>x!==t.dataset.wish):[...w,t.dataset.wish]; store.set("wish",w); document.querySelectorAll(`[data-wish="${t.dataset.wish}"]`).forEach(b=>b.classList.toggle("on",!on)); toast(on?"Retiré de vos envies":"Ajouté à vos envies"); }
    else if(t.dataset.q!==undefined && t.dataset.d){ const it=cart.items(); const x=it[+t.dataset.q]; x.q+= +t.dataset.d; if(x.q<1) it.splice(+t.dataset.q,1); cart.save(it); }
    else if(t.dataset.q!==undefined){ const q=document.getElementById("q"); q.value=t.dataset.q; search(q.value); }
    else if(t.dataset.rm!==undefined){ const it=cart.items(); it.splice(+t.dataset.rm,1); cart.save(it); }
    else if(t.dataset.panel){ document.getElementById(t.dataset.panel).classList.add("on"); }
    else if(t.hasAttribute("data-back")){ t.closest(".mpanel").classList.remove("on"); }
  });
  document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeAll(); });
  document.getElementById("q").addEventListener("input",e=>search(e.target.value));
  document.querySelectorAll(".rail").forEach(rail);
  // apparition douce
  const io=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target);} }),{rootMargin:"0px 0px -8% 0px"});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
}

window.NF={famImg,noteImg,LOGO,P,B,FAM,famName,slugify,euro,esc,card,pastille,brandOf,famCount,cart,toast,mount,rail,store,I,open,closeAll};
})();
