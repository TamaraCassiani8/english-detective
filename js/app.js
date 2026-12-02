/* English Detective: engine (tabs, games, results, sharing).
   Content comes from js/topics/*.js, loaded before this file. */
"use strict";

/* ---------- Helpers ---------- */
const ROLE = {s:"soggetto", v:"verbo", a:"articolo", p:"possessivo", o:"parola"};
const groupsOf = c => [...new Set([].concat(c.it,c.es,c.en).filter(p=>p.g).map(p=>p.g))];

// The app is built from the topic files: all cards (in the order given by n) and all games.
const CARDS = TOPICS.flatMap(t => t.cards.map(c => ({...c, t:t.id}))).sort((a, b) => a.n - b.n);
const MODES = Object.assign({}, ...TOPICS.map(t => Object.fromEntries(Object.entries(t.modes).map(([k, m]) => [k, {...m, t:t.id}]))));

/* ---------- Storage (stays on this device) ---------- */
const store = {
  d:null,
  load(){
    try{ this.d = JSON.parse(localStorage.getItem("english-detective-v1")); }catch(e){}
    if(!this.d) this.d = {stars:0, m:{}, miss:{}};
    if(!this.d.done) this.d.done = {};
  },
  save(){ try{ localStorage.setItem("english-detective-v1", JSON.stringify(this.d)); }catch(e){} }
};
store.load();

/* ---------- State ---------- */
const S = {view:"learn", topic:null, card:0, sel:null, found:{}, hint:{}, tapped:{}, sess:null, askReset:false, sendText:null, sendNote:""};

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

/* ---------- Topic picker ---------- */
// Indexes (in CARDS) of the cards of the chosen topic.
const cardsIn = () => CARDS.map((c, i) => i).filter(i => CARDS[i].t === S.topic);

// The topic chooser is a bar of its own above the tabs: it decides what the tabs below show.
function renderTopics(){
  const el = document.getElementById("topics");
  el.className = S.view === "adult" ? "res" : "";
  if(S.view === "adult"){
    // The results cover every topic, so the topic drop-down gives way to a plain "back" bar.
    el.innerHTML = `<div class="tlabel">Risultati</div><div class="rbar"><b>Tutti gli argomenti</b><button data-act="results">← Indietro</button></div>`;
    return;
  }
  // A drop-down scales to any number of topics: it shows only the chosen one until it is opened.
  el.innerHTML = `<label class="tlabel" for="topicSel">Argomento</label><select id="topicSel">` +
    `<option value="" ${S.topic?"":"selected"}>Scegli un argomento…</option>` +
    TOPICS.map(tp => `<option value="${tp.id}" ${S.topic===tp.id?"selected":""}>${tp.title}</option>`).join("") + `</select>`;
}

/* ---------- Views ---------- */
function renderNav(){
  const t = [["learn","🔍 Confronta"],["basi","📘 Basi"],["play","🎮 Gioca"]];
  // Tabs belong to the chosen topic: hidden on the start screen and on the results page.
  document.getElementById("nav").innerHTML = !S.topic || S.view === "adult" ? "" : t.map(([k,l]) =>
    `<button data-act="tab" data-v="${k}" class="${S.view===k?"on":""}">${l}</button>`).join("");
}

function rowHTML(lang, flag, parts){
  const sel = S.sel, found = S.found[S.card] || [], hint = S.hint[S.card];
  return `<div class="row ${lang}"><span class="flag">${flag}</span><div class="parts">` +
    parts.map((p,i) => {
      const isFound = p.g && found.includes(p.g);
      // English words are always tappable. Italian and Spanish words open only after their difference is found.
      const live = lang === "en" || isFound;
      const cls = ["part","r-"+p.r, p.gap?"gap":"", sel&&sel.l===lang&&sel.i===i?"sel":"",
                   isFound ? "found":"", lang==="en" && p.g && hint ? "hint":""].join(" ");
      return `<button class="${cls}" data-act="part" data-l="${lang}" data-i="${i}" ${live?"":"disabled"}>${esc(p.t)}</button>`;
    }).join("") + `</div></div>`;
}

function learnHTML(){
  const c = CARDS[S.card], gs = groupsOf(c), found = S.found[S.card] || [];
  const tappedAll = (S.tapped[S.card] || []).length === c.en.length;
  let counter;
  if(gs.length === 0){
    // Trick card: the reveal comes only at the end, after every English word was tapped (or the hint was used)
    counter = (tappedAll || S.hint[S.card])
      ? `<div class="trick">🕵️ <b>Carta trabocchetto!</b> Qui non c'era nessuna differenza: in italiano, spagnolo e inglese il verbo si usa allo stesso modo. Quindi in inglese non togliere 'is' (è)!</div>`
      : `<div class="counter">🔎 Differenze trovate: <b>0 / ?</b></div>`;
  } else {
    counter = `<div class="counter">🔎 Differenze trovate: <b>${found.length} / ${gs.length}</b>${found.length===gs.length?" 🎉 Trovate tutte!":""}</div>`;
  }
  let why = `<small>Tocca le parole inglesi una per una.</small>`, none = false;
  if(S.sel){
    const p = c[S.sel.l][S.sel.i];
    if(p.g){
      why = `<b>⚡ Differenza!</b> ${p.gap ? "<i>(qui manca)</i> " : ""}<br>${esc(p.w)}`;
    } else {
      why = `<b>✅ Nessuna differenza.</b><br>Questa parola (${ROLE[p.r]}) funziona allo stesso modo nelle tre lingue.`;
      none = true;
    }
  }
  return `
    <div class="box">
      <div class="howto">🕵️ <b>Come si gioca:</b> tocca le parole della frase inglese 🇬🇧. Se c'è una differenza rispetto all'italiano 🇮🇹 e allo spagnolo 🇪🇸, la trovi e viene contata. Poi puoi toccare anche le parole italiane e spagnole segnate ✓ per leggere la spiegazione.</div>
      <div class="big-emoji">${c.emoji}</div>
      ${rowHTML("it","🇮🇹",c.it)}
      ${rowHTML("es","🇪🇸",c.es)}
      ${rowHTML("en","🇬🇧",c.en)}
      <div class="legend">
        <span style="background:#e3eeff;border-color:var(--s)">soggetto</span>
        <span style="background:#dcf5e8;border-color:var(--v)">verbo</span>
        <span style="background:#fdeed8;border-color:var(--a)">articolo</span>
        <span style="background:#f0e4fc;border-color:var(--p)">possessivo</span>
      </div>
      ${counter}
      <div class="why ${none?"none":""}">${why}</div>
      <div class="btns">
        <button class="btn ghost" data-act="prev" ${cardsIn().indexOf(S.card)===0?"disabled":""}>← Indietro</button>
        <button class="btn ghost small" data-act="hint" style="align-self:center">💡 Aiuto</button>
        <button class="btn" data-act="next" ${cardsIn().indexOf(S.card)===cardsIn().length-1?"disabled":""}>Avanti →</button>
      </div>
      <div class="muted" style="text-align:center;margin-top:8px">Carta ${cardsIn().indexOf(S.card)+1} di ${cardsIn().length}</div>
    </div>`;
}

function ruleBox(n, title, body, k){
  return `<div class="rulebox"><span class="num">${n}</span><div><b>${title}</b><br>${body}</div><button class="btn small" data-act="goplay" data-k="${k}">Gioca</button></div>`;
}

function theoryTable(t){
  const rows = t.rows.map((r, ri) => {
    const cls = t.hl ? ` class="${t.hl.includes(ri) ? "hl" : ""}"` : "";
    return `<tr${cls}>` + r.map((c, ci) =>
      ci === t.vcol ? `<td class="v">${c}</td>` : ci === t.bcol ? `<td><b>${c}</b></td>` : `<td>${c}</td>`).join("") + `</tr>`;
  }).join("");
  return `<table><tr>${t.head.map(x => `<th>${x}</th>`).join("")}</tr>${rows}</table>`;
}

function basiHTML(){
  return TOPICS.filter(tp => tp.id === S.topic).map((tp, i) => `
    <details ${i === 0 ? "open" : ""}>
      <summary>${tp.title}</summary>
      ${tp.theory.rules.map(r => ruleBox(...r)).join("")}
      ${theoryTable(tp.theory)}
      <p class="muted">${tp.theory.note}</p>
    </details>`).join("");
}

function playHTML(){
  const s = S.sess;
  if(!s){
    return `
      <div class="stars">⭐ Stelle: ${store.d.stars}</div>
      <div class="menu">` +
      Object.entries(MODES).filter(([k,m]) => m.t === S.topic).map(([k,m]) =>
        `<button class="mode" data-act="mode" data-k="${k}"><span class="e">${m.emoji}</span><b>${m.title}</b><span>${m.sub}</span></button>`).join("") +
      `</div>`;
  }
  if(!s.cur){
    const pct = Math.round(100 * s.first / s.total);
    return `
      <div class="box" style="text-align:center">
        <div class="big-emoji">🎉</div>
        <h2>Bravissima!</h2>
        <p>Risposte giuste al primo tentativo:<br><b style="font-size:28px">${s.first} su ${s.total} (${pct}%)</b></p>
        <p class="muted">Hai guadagnato ⭐ ${s.stars}: una stella per ogni risposta giusta al primo tentativo.</p>
        <div class="btns" style="justify-content:center">
          <button class="btn ghost" data-act="menu">Menu</button>
          <button class="btn" data-act="mode" data-k="${s.k}">Ancora</button>
        </div>
      </div>`;
  }
  const q = s.cur.q;
  const opts = s.opts.map(o => {
    let cls = "opt";
    if(s.picked !== null){
      if(o === q.a) cls += " good";
      else if(o === s.picked) cls += " bad";
    }
    return `<button class="${cls}" data-act="pick" data-o="${esc(o)}" ${s.picked!==null?"disabled":""}>${esc(o)}</button>`;
  }).join("");
  let fb = "";
  if(s.picked !== null){
    const ok = s.picked === q.a;
    fb = `<div class="fb ${ok?"good":"bad"}"><b>${ok?"Giusto! 🎉":"Quasi! La risposta giusta è: "+esc(q.a)}</b><br>${esc(q.why)}</div>
          <div class="btns" style="justify-content:flex-end"><button class="btn" data-act="nextq">Avanti →</button></div>`;
  }
  return `
    <div class="box">
      <div class="muted">${MODES[s.k].emoji} ${MODES[s.k].title} · Domanda ${Math.min(s.done + 1, s.total)} di ${s.total}</div>
      <div class="bar"><i style="width:${Math.round(100*s.done/s.total)}%"></i></div>
      <div class="prompt">${esc(q.p)}</div>
      <div class="opts">${opts}</div>
      ${fb}
      <div class="btns"><button class="btn ghost" data-act="menu">Esci</button><span></span></div>
    </div>`;
}

// Results are grouped by topic. These helpers give, for one topic, its games and its most missed questions.
// Per game, on a fixed total (the questions of the game): how many were answered, and what share
// of the total was right on the latest first attempt. Example: 5 answered, 1 wrong -> "5 su 10" and "40%".
const scoreOf = k => {
  const m = store.d.m[k], total = MODES[k].q.length;
  if(!m || !m.q) return {answered:"-", right:"-"};
  const vals = Object.values(m.q), ok = vals.filter(Boolean).length;
  return {answered: vals.length + " su " + total, right: Math.round(100 * ok / total) + "%"};
};
const modesOf = tp => Object.entries(MODES).filter(([k, m]) => m.t === tp.id);
const missedIn = tp => Object.entries(store.d.miss).filter(([key]) => (MODES[key.split(":")[0]] || {}).t === tp.id).sort((a, b) => b[1] - a[1]).slice(0, 10);

function resultsHTML(){
  const d = store.d;
  const rows = TOPICS.map(tp => {
    return `<tr class="grp"><td colspan="3">${tp.title}</td></tr>` +
      modesOf(tp).map(([k,m]) => {
        const sc = scoreOf(k);
        return `<tr><td>${m.emoji} ${m.title}</td><td>${sc.answered}</td><td>${sc.right}</td></tr>`;
      }).join("");
  }).join("");
  const missedItem = ([key,n]) => {
    const [k,i] = key.split(":"); const m = MODES[k], q = m && m.q[+i];
    if(!q) return "";
    const lead = q.p.startsWith("Quale") ? "" : esc(q.p) + " → ";
    return `<li>${m.emoji} ${lead}<b>${esc(q.a)}</b> <span class="muted">(sbagliata ${n} ${n===1?"volta":"volte"})</span><br><small>${esc(q.why)}</small></li>`;
  };
  const missed = TOPICS.map(tp => {
    const list = missedIn(tp).map(missedItem).join("");
    return list ? `<h5>${tp.title}</h5><ol>${list}</ol>` : "";
  }).join("");
  return `
    <div class="box">
      <h3 style="margin-top:0">📊 I tuoi risultati</h3>
      <div class="stars" style="text-align:left">⭐ Stelle: <b>${d.stars}</b></div>
      <table style="margin-top:8px"><tr><th>Gioco</th><th>Risposte</th><th>Giuste</th></tr>${rows}</table>
      <h4>Da ripassare</h4>
      ${missed || "<p class='muted'>Nessun errore da ripassare, per ora! 🎉</p>"}
      <div class="btns" style="justify-content:flex-start;flex-wrap:wrap">
        <button class="btn" data-act="send">📤 Manda i risultati</button>
      </div>
      ${S.sendText ? sendPanel() : ""}
      <div class="btns" style="justify-content:flex-start">
        <button class="btn ghost small" data-act="reset">${S.askReset?"Tocca ancora per cancellare tutto":"Azzera i dati"}</button>
      </div>
      <p class="muted">I dati restano solo su questo dispositivo. Se cancelli i dati del browser, spariscono.</p>
    </div>`;
}

function render(){
  renderTopics();
  renderNav();
  const el = document.getElementById("app");
  document.getElementById("resBtn").className = S.view === "adult" ? "on" : "";
  if(S.view === "adult"){ el.innerHTML = resultsHTML(); return; }
  if(!S.topic){ el.innerHTML = `<div class="start"><div class="big-emoji">🔍</div><p>Scegli un argomento qui sopra per cominciare.</p></div>`; return; }
  el.innerHTML = S.view==="learn" ? learnHTML() : S.view==="basi" ? basiHTML() : S.view==="play" ? playHTML() : resultsHTML();
}

/* ---------- Detective logic ---------- */
function tapPart(l, i){
  const c = CARDS[S.card], p = c[l][i];
  const f = S.found[S.card] = S.found[S.card] || [];
  // Italian and Spanish words can be read only after their difference was found in the English sentence
  if(l !== "en" && !(p.g && f.includes(p.g))) return;
  S.sel = {l, i};
  if(l === "en"){
    const t = S.tapped[S.card] = S.tapped[S.card] || [];
    if(!t.includes(i)) t.push(i);
    if(p.g && !f.includes(p.g)) f.push(p.g);
  }
  const gs = groupsOf(c);
  const complete = gs.length ? f.length === gs.length : (S.tapped[S.card] || []).length === c.en.length;
  if(complete && !store.d.done[S.card]){
    store.d.done[S.card] = true; store.d.stars++; store.save();
  }
}

/* ---------- Game logic ---------- */
function startMode(k){
  const qs = shuffle(MODES[k].q.map((q,i) => ({k, i, q, tries:0})));
  S.sess = {k, queue:qs, done:0, total:qs.length, stars:0, first:0, cur:null, opts:[], picked:null};
  nextQ();
}
function nextQ(){
  const s = S.sess;
  s.cur = s.queue.shift() || null;
  if(s.cur){ s.opts = shuffle([s.cur.q.a, ...s.cur.q.w]); s.picked = null; }
  render();
}
function pick(o){
  const s = S.sess, c = s.cur, ok = o === c.q.a, d = store.d;
  s.picked = o;
  const m = d.m[s.k] = d.m[s.k] || {a:0,c:0};
  m.a++;
  // Per question: did the latest first attempt go right? (1 = yes, 0 = no). Basis of "x su 10" in the results.
  if(c.tries === 0){ (m.q = m.q || {})[c.i] = ok ? 1 : 0; }
  if(ok){
    m.c++;
    if(c.tries === 0){ s.stars++; s.first++; d.stars++; }
    s.done++;
  } else {
    c.tries++;
    d.miss[s.k+":"+c.i] = (d.miss[s.k+":"+c.i] || 0) + 1;
    s.queue.push(c); // comes back at the end; stars are never taken away
  }
  store.save();
  render();
}

function summaryText(){
  const d = store.d;
  const lines = ["English Detective: risultati del " + new Date().toLocaleDateString("it-IT"), "", "⭐ Stelle: " + d.stars];
  TOPICS.forEach(tp => {
    lines.push("", tp.title);
    modesOf(tp).forEach(([k,m]) => {
      const sc = scoreOf(k);
      lines.push(m.emoji + " " + m.title + ": " + (sc.answered === "-" ? "-" : sc.answered + " risposte, " + sc.right + " giuste"));
    });
  });
  const parts = TOPICS.map(tp => [tp, missedIn(tp)]).filter(([tp, l]) => l.length);
  lines.push("", "Da ripassare:");
  if(!parts.length) lines.push("- nessun errore");
  parts.forEach(([tp, list]) => {
    lines.push(tp.title);
    list.forEach(([key,n]) => {
      const [k,i] = key.split(":"); const m = MODES[k], q = m && m.q[+i];
      if(q) lines.push("- " + m.emoji + " " + (q.p.startsWith("Quale") ? "" : q.p + " → ") + q.a + " (sbagliata " + n + (n===1?" volta)":" volte)"));
    });
  });
  return lines.join("\n");
}

function sendPanel(){
  return `<p class="muted">${esc(S.sendNote)}</p>
    <textarea id="sendbox" rows="10">${esc(S.sendText)}</textarea>
    <div class="btns" style="justify-content:flex-start;flex-wrap:wrap">
      <button class="btn small" data-act="copy">📋 Copia</button>
      <button class="btn small" data-act="wa">💬 Apri WhatsApp</button>
    </div>`;
}

// Opens WhatsApp with the text ready. On phones it opens the app directly (no web page with a long link).
function openWhatsApp(){
  const t = encodeURIComponent(S.sendText);
  const web = "https://wa.me/?text=" + t;
  const mobile = /Android|iPhone|iPad|iPod/i.test((navigator && navigator.userAgent) || "");
  if(mobile){
    window.location.href = "whatsapp://send?text=" + t;
    // If the app does not open (not installed), fall back to the web version after a moment
    setTimeout(() => { if(!document.hidden) window.location.href = web; }, 1800);
  } else {
    window.open(web, "_blank", "noopener");
  }
}

function sendResults(){
  S.sendText = summaryText();
  S.sendNote = "Copia il testo oppure aprilo direttamente in WhatsApp.";
  render();
}

function copyResults(){
  let done = false;
  const ta = document.getElementById("sendbox");
  if(ta){
    try{ ta.focus(); ta.select(); ta.setSelectionRange(0, 99999); done = document.execCommand("copy"); }catch(err){}
  }
  if(done){
    S.sendNote = "✅ Testo copiato! Incollalo in un messaggio.";
  } else {
    try{ if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(S.sendText); done = true; } }catch(err){}
    S.sendNote = done ? "✅ Testo copiato! Incollalo in un messaggio."
                      : "Non riesco a copiare da sola: tocca il testo, seleziona tutto e copia.";
  }
}

/* ---------- Events ---------- */
document.addEventListener("change", e => {
  if(e.target.id !== "topicSel") return;
  S.topic = e.target.value || null; S.card = S.topic ? cardsIn()[0] : 0; S.sel = null; S.sess = null;
  if(S.view === "adult") S.view = S.back || "learn";   // choosing a topic leaves the results page
  render();
});

document.addEventListener("click", e => {
  const t = e.target.closest("[data-act]");
  if(!t) return;
  const a = t.dataset.act;
  if(a==="results"){ if(S.view === "adult") S.view = S.back || "learn"; else { S.back = S.view; S.view = "adult"; } S.sel = null; S.askReset = false; S.sendText = null; }
  else if(a==="tab"){ S.view = t.dataset.v; S.sel = null; S.askReset = false; S.sendText = null; }
  else if(a==="part"){ tapPart(t.dataset.l, +t.dataset.i); }
  else if(a==="hint"){ S.hint[S.card] = true; }
  else if(a==="prev"){ const L = cardsIn(); S.card = L[L.indexOf(S.card)-1]; S.sel = null; }
  else if(a==="next"){ const L = cardsIn(); S.card = L[L.indexOf(S.card)+1]; S.sel = null; }
  else if(a==="mode"){ startMode(t.dataset.k); return; }
  else if(a==="goplay"){ S.view = "play"; startMode(t.dataset.k); return; }
  else if(a==="menu"){ S.sess = null; }
  else if(a==="pick"){ pick(t.dataset.o); return; }
  else if(a==="nextq"){ nextQ(); return; }
  else if(a==="send"){ sendResults(); return; }
  else if(a==="copy"){ copyResults(); }
  else if(a==="wa"){ openWhatsApp(); return; }
  else if(a==="reset"){
    if(S.askReset){ store.d = {stars:0, m:{}, miss:{}, done:{}}; store.save(); S.askReset = false; }
    else S.askReset = true;
  }
  render();
});

render();
