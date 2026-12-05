{
const R = window.REZEPTE, S = window.SAISON;
const $ = s => document.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const AGES = [["alle", "Alle", 1, 15], ["1-3", "1–3 Jahre", 1, 3], ["4-6", "4–6 Jahre", 4, 6], ["7-10", "7–10 Jahre", 7, 10], ["11-15", "11–15 Jahre", 11, 15]];
const MEALS = ["Alle", "Zmorge", "Znüni", "Zmittag", "Zvieri", "Znacht"];
const MEAL_BG = { Zmorge: "#ffe7b8", "Znüni": "#dcefcc", Zmittag: "#ffd8cc", Zvieri: "#fde0ec", Znacht: "#d6e6f5" };
const MEAT = new Set(["hoernli-ghackets", "poulet-knusperstreifen", "poulet-geschnetzeltes", "burger", "teen-bowl", "gerstensuppe", "fleischpflanzerl", "ofen-hendl"]);
const FISH = new Set(["ofen-fischstaebli"]);

const month = new Date().getMonth() + 1;
const nowSeason = Object.keys(S).find(k => S[k].months.includes(month));

const store = {
  get(k, d) { try { const v = localStorage.getItem("chinderchuchi-" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem("chinderchuchi-" + k, JSON.stringify(v)); } catch (e) { } }
};

const st = Object.assign({ age: "alle", meal: "Alle", q: "", season: false, veg: false, bay: false, fav: false }, store.get("filter", {}));
let favs = new Set(store.get("favs", []));

/* ---------- Zeichnungen ---------- */
function rnd(seed) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) % 2147483647; s = s || 7; return () => (s = s * 16807 % 2147483647) / 2147483647; }

function pic(r) {
  const g = rnd(r.id), c = r.col, bg = MEAL_BG[r.meal] || "#eee";
  let body = "";
  if (r.form === "teller" || r.form === "schale") {
    const bowl = r.form === "schale";
    body += `<ellipse cx="160" cy="176" rx="118" ry="14" fill="#000" opacity=".1"/>`;
    body += `<circle cx="160" cy="100" r="84" fill="${bowl ? c[1] : "#fff"}"/><circle cx="160" cy="100" r="84" fill="none" stroke="#000" stroke-opacity=".08" stroke-width="2"/>`;
    body += `<circle cx="160" cy="100" r="${bowl ? 70 : 66}" fill="${bowl ? c[0] : "#f6f1ea"}"/>`;
    const n = bowl ? 16 : 7;
    for (let i = 0; i < n; i++) {
      const a = g() * Math.PI * 2, d = Math.sqrt(g()) * (bowl ? 52 : 40), x = 160 + Math.cos(a) * d, y = 100 + Math.sin(a) * d;
      const col = bowl ? c[1 + (i % 3)] : c[i % c.length], rr = bowl ? 5 + g() * 6 : 16 + g() * 12;
      body += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${rr.toFixed(1)}" ry="${(rr * (.7 + g() * .3)).toFixed(1)}" fill="${col}" transform="rotate(${(g() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
      if (!bowl) body += `<ellipse cx="${(x - rr * .3).toFixed(1)}" cy="${(y - rr * .3).toFixed(1)}" rx="${(rr * .3).toFixed(1)}" ry="${(rr * .18).toFixed(1)}" fill="#fff" opacity=".35"/>`;
    }
    body += `<rect x="262" y="40" width="8" height="120" rx="4" fill="#b8a48f"/><rect x="258" y="34" width="16" height="40" rx="8" fill="#cbb9a5"/>`;
  } else if (r.form === "glas") {
    body += `<ellipse cx="160" cy="182" rx="70" ry="10" fill="#000" opacity=".1"/>`;
    body += `<rect x="186" y="10" width="10" height="90" rx="4" fill="#d52b1e" transform="rotate(14 190 60)"/>`;
    body += `<path d="M112 40h96l-10 138h-76z" fill="#fff" opacity=".7"/><path d="M116 64h88l-8 110h-72z" fill="${c[0]}"/><path d="M116 64h88l-2 18h-84z" fill="${c[1]}"/>`;
    for (let i = 0; i < 6; i++) body += `<circle cx="${(132 + g() * 56).toFixed(1)}" cy="${(96 + g() * 70).toFixed(1)}" r="${(3 + g() * 4).toFixed(1)}" fill="${c[2 + (i % 2)]}" opacity=".9"/>`;
    body += `<path d="M120 46l8 120" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`;
  } else {
    body += `<rect x="40" y="38" width="240" height="140" rx="16" fill="#9aa3ab"/><rect x="50" y="48" width="220" height="120" rx="10" fill="#c7cdd2"/>`;
    for (let row = 0; row < 3; row++) for (let col = 0; col < 4; col++) {
      const x = 62 + col * 52, y = 58 + row * 36;
      body += r.portions >= 10
        ? `<circle cx="${x + 22}" cy="${y + 16}" r="16" fill="${c[1]}"/><circle cx="${x + 22}" cy="${y + 13}" r="12" fill="${c[0]}"/><circle cx="${x + 18}" cy="${y + 9}" r="3" fill="${c[2]}"/>`
        : `<rect x="${x}" y="${y}" width="46" height="30" rx="6" fill="${c[0]}"/><circle cx="${x + 14 + g() * 18}" cy="${y + 15}" r="6" fill="${c[1 + ((row + col) % 3)]}"/>`;
    }
  }
  return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Zeichnung: ${esc(r.name)}"><rect width="320" height="200" fill="${bg}"/>${dots(g, r.col[0])}${body}</svg>`;
}
function dots(g, col) { let s = ""; for (let i = 0; i < 10; i++) s += `<circle cx="${(g() * 320).toFixed(0)}" cy="${(g() * 200).toFixed(0)}" r="${(2 + g() * 4).toFixed(1)}" fill="#fff" opacity=".55"/>`; return s; }

const heart = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5C19 15.6 12 20 12 20z"/></svg>`;

/* ---------- Filter ---------- */
function ageRange(key) { const a = AGES.find(x => x[0] === key) || AGES[0]; return [a[2], a[3]]; }
function fitsAge(r, key) { const [a, b] = ageRange(key); return r.ages[0] <= b && r.ages[1] >= a; }
const isVeg = r => r.tags.includes("vegetarisch");

function filtered() {
  const q = st.q.trim().toLowerCase();
  return R.filter(r =>
    fitsAge(r, st.age) &&
    (st.meal === "Alle" || r.meal === st.meal) &&
    (!st.season || r.season.includes(nowSeason)) &&
    (!st.veg || isVeg(r)) &&
    (!st.bay || r.tags.includes("bayerisch")) &&
    (!st.fav || favs.has(r.id)) &&
    (!q || (r.name + " " + r.tags.join(" ") + " " + r.ingr.map(i => i[2]).join(" ") + " " + r.meal).toLowerCase().includes(q))
  );
}

function chips() {
  $("#fAge").innerHTML = AGES.map(a => `<button type="button" class="chip" data-age="${a[0]}" aria-pressed="${st.age === a[0]}">${a[1]}</button>`).join("");
  $("#fMeal").innerHTML = MEALS.map(m => `<button type="button" class="chip" data-meal="${m}" aria-pressed="${st.meal === m}">${m}</button>`).join("");
}

function render() {
  chips();
  const list = filtered();
  $("#grid").innerHTML = list.map(r => `
    <article class="card" data-id="${r.id}">
      <div class="card-pic">${pic(r)}</div>
      <button type="button" class="fav" data-fav="${r.id}" aria-pressed="${favs.has(r.id)}" aria-label="${esc(r.name)} als Favorit merken">${heart}</button>
      <div class="card-body">
        <h3><button type="button" data-open="${r.id}">${esc(r.name)}</button></h3>
        <p>${esc(r.kids)}</p>
        <div class="meta">
          <span class="tag tag-meal">${r.meal}</span>
          <span class="tag">${r.ages[0]}–${r.ages[1]} J.</span>
          <span class="tag">${r.time} Min.</span>
          ${isVeg(r) ? '<span class="tag tag-veg">vegetarisch</span>' : ""}
        </div>
      </div>
    </article>`).join("");
  $("#empty").hidden = list.length > 0;
  $("#resCount").textContent = list.length === 1 ? "1 Rezept" : list.length + " Rezepte";
  $("#q").value = st.q;
  $("#fSeason").checked = st.season; $("#fVeg").checked = st.veg; $("#fBay").checked = st.bay; $("#fFav").checked = st.fav;
  store.set("filter", st);
}

/* ---------- Detailansicht ---------- */
let cur = null, por = 4;
const FR = { 0.25: "¼", 0.5: "½", 0.75: "¾" };
function fmt(q, unit) {
  if (q == null) return "";
  if (unit === "g" || unit === "ml") return q >= 50 ? Math.round(q / 5) * 5 : Math.max(1, Math.round(q));
  if (unit === "l") return (Math.round(q * 10) / 10).toString().replace(".", ",");
  const r = Math.round(q * 4) / 4 || 0.25, w = Math.floor(r), f = +(r - w).toFixed(2);
  return (w ? w : "") + (FR[f] || "") || "¼";
}
function ingrHTML() {
  const k = por / cur.portions;
  return cur.ingr.map(i => `<li><span class="q">${fmt(i[0] * k, i[1])} ${esc(i[1])}</span><span>${esc(i[2])}</span></li>`).join("");
}
function open(id, push = true) {
  const r = R.find(x => x.id === id); if (!r) return;
  cur = r; por = r.portions;
  $("#dBody").innerHTML = `
    <div class="d-pic">${pic(r)}<button class="d-close" type="button" data-close aria-label="Schliessen">×</button></div>
    <div class="d-main">
      <h2 id="dTitle">${esc(r.name)}</h2>
      <div class="d-facts">
        <span class="tag tag-meal">${r.meal}</span><span class="tag">${r.ages[0]} bis ${r.ages[1]} Jahre</span><span class="tag">${r.time} Minuten</span>
        ${r.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("")}
      </div>
      <p class="d-kids">Warum Kinder es mögen: ${esc(r.kids)}</p>
      <div class="d-cols">
        <div>
          <h3>Zutaten</h3>
          <div class="portions">
            <button class="step-btn" type="button" data-por="-1" aria-label="Weniger Portionen">−</button>
            <output id="porOut" aria-live="polite"></output>
            <button class="step-btn" type="button" data-por="1" aria-label="Mehr Portionen">+</button>
          </div>
          <ul class="ingr" id="ingr"></ul>
        </div>
        <div>
          <h3>So geht's</h3>
          <ol class="steps">${r.steps.map(s => `<li tabindex="0">${esc(s)}</li>`).join("")}</ol>
          <p class="muted" style="font-size:14px;margin-top:8px">Tipp: Erledigte Schritte antippen zum Abhaken.</p>
          <div class="box"><b>Tipp für Eltern</b>${esc(r.tip)}</div>
          <div class="box"><b>Kinder helfen mit</b>${esc(r.help)}</div>
        </div>
      </div>
      <div class="d-actions">
        <button class="btn" type="button" id="copyList">Einkaufsliste kopieren</button>
        <button class="btn btn-ghost" type="button" data-fav="${r.id}" aria-pressed="${favs.has(r.id)}" id="dFav"></button>
      </div>
    </div>`;
  updPor(); updFavBtn();
  const d = $("#dlg");
  if (!d.open) { try { d.showModal(); } catch (e) { d.setAttribute("open", ""); } }
  d.scrollTop = 0;
  if (push) history.replaceState(null, "", "#r-" + id);
}
function updPor() {
  $("#porOut").textContent = por + (por === 1 ? " Portion" : " Portionen");
  $("#ingr").innerHTML = ingrHTML();
}
function updFavBtn() { const b = $("#dFav"); if (b) { const on = favs.has(cur.id); b.setAttribute("aria-pressed", on); b.textContent = on ? "Aus Favoriten entfernen" : "Als Favorit merken"; } }
function close() { const d = $("#dlg"); if (d.open) d.close(); }
$("#dlg").addEventListener("close", () => { if (location.hash.startsWith("#r-")) history.replaceState(null, "", "#rezepte"); });

function toggleFav(id) {
  favs.has(id) ? favs.delete(id) : favs.add(id);
  store.set("favs", [...favs]);
  toast(favs.has(id) ? "Als Favorit gemerkt" : "Aus Favoriten entfernt");
  render(); if (cur && $("#dlg").open) updFavBtn();
}

let tt;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2000); }
async function copy(text, ok) {
  try { await navigator.clipboard.writeText(text); toast(ok); }
  catch (e) { toast("Kopieren wurde vom Browser blockiert"); }
}

/* ---------- Wochenplan ---------- */
const DAYS = ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"];
const SNACK_IDEAS = ["Apfel und ein Stück Vollkornbrot", "Rüebli- und Gurkenstängel", "Birne und ein Stück Käse", "Naturjoghurt mit Beeren", "Banane und eine Handvoll Nüsse (gemahlen für Kleine)", "Vollkorn-Darvida mit Frischkäse", "Kohlrabi-Stäbli mit Quark-Dip", "Clementine und ein Glas Milch"];
let plan = [];
function shuffle(a, g) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(g() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }
function makePlan() {
  const g = rnd(String(Date.now()) + Math.random());
  const pool = R.filter(r => fitsAge(r, st.age));
  const mains = shuffle(pool.filter(r => r.meal === "Zmittag" || r.meal === "Znacht"), g);
  const morn = pool.filter(r => r.meal === "Znüni" || r.meal === "Zmorge");
  const aft = pool.filter(r => r.meal === "Zvieri");
  let meat = 0, fish = 0, used = new Map(), ideas = shuffle(SNACK_IDEAS, g), ii = 0;
  const pickMain = (avoid) => {
    const ok = r => !avoid.includes(r.id) && (!MEAT.has(r.id) || meat < 2) && (!FISH.has(r.id) || fish < 1);
    const cand = mains.filter(ok).sort((a, b) => (used.get(a.id) || 0) - (used.get(b.id) || 0));
    const top = cand.filter(r => (used.get(r.id) || 0) === (used.get(cand[0]?.id) || 0));
    const r = top.length ? top[Math.floor(g() * top.length)] : null;
    if (!r) return null;
    used.set(r.id, (used.get(r.id) || 0) + 1);
    if (MEAT.has(r.id)) meat++; if (FISH.has(r.id)) fish++;
    return r;
  };
  const snack = (list, i) => (list.length && g() < 0.45) ? list[Math.floor(g() * list.length)] : ideas[(ii++) % ideas.length];
  plan = DAYS.map((d, i) => {
    const a = pickMain([]), b = pickMain(a ? [a.id] : []);
    return { d, zn: snack(morn, i), zm: a, zv: snack(aft, i), zna: b };
  });
  renderPlan();
}
function cell(v) {
  if (!v) return `<span class="muted">Resten vom Vortag</span>`;
  if (typeof v === "string") return esc(v);
  const kind = MEAT.has(v.id) ? ["#c0392b", "mit Fleisch"] : FISH.has(v.id) ? ["#3b7dd8", "Fisch"] : ["#2f7d45", "vegetarisch"];
  return `<button type="button" data-open="${v.id}">${esc(v.name)}</button><small><span class="ico" style="background:${kind[0]}"></span>${kind[1]} · ${v.time} Min.</small>`;
}
function renderPlan() {
  const heads = ["Tag", "Znüni", "Zmittag", "Zvieri", "Znacht"];
  $("#planTable").innerHTML = `<thead><tr>${heads.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${plan.map(p => `<tr><th scope="row">${p.d}</th><td data-l="Znüni"><span>${cell(p.zn)}</span></td><td data-l="Zmittag"><span>${cell(p.zm)}</span></td><td data-l="Zvieri"><span>${cell(p.zv)}</span></td><td data-l="Znacht"><span>${cell(p.zna)}</span></td></tr>`).join("")}</tbody>`;
  const a = AGES.find(x => x[0] === st.age);
  $("#planNote").textContent = "Plan für: " + (st.age === "alle" ? "alle Altersgruppen" : a[1]) + ". Das Alter änderst du oben im Rezeptfilter. Zmorge jeden Tag zum Beispiel Birchermüesli oder Vollkornbrot mit Milch.";
}
function planText() {
  const n = v => !v ? "Resten" : typeof v === "string" ? v : v.name;
  return "Wochenplan Chinderchuchi\n\n" + plan.map(p => `${p.d}\n  Znüni: ${n(p.zn)}\n  Zmittag: ${n(p.zm)}\n  Zvieri: ${n(p.zv)}\n  Znacht: ${n(p.zna)}`).join("\n\n");
}

/* ---------- Saison & Pyramide ---------- */
const MN = ["", "Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sept.", "Okt.", "Nov.", "Dez."];
$("#seasons").innerHTML = ["fr", "so", "he", "wi"].map(k => {
  const s = S[k], recs = R.filter(r => r.season.includes(k));
  return `<div class="sea${k === nowSeason ? " now" : ""}">
    <h3>${s.name}${k === nowSeason ? "<small>jetzt</small>" : ""}</h3>
    <p class="months">${s.months.map(m => MN[m]).join(", ")}</p>
    <ul>${s.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
    <p class="srec"><b>Passende Rezepte:</b></p>
    <ul class="srec-list">${recs.map(r => `<li><button type="button" data-open="${r.id}">${esc(r.name)}</button></li>`).join("")}</ul>
  </div>`;
}).join("");

const PYR = [
  ["Süsses", 40, "#f8bbd0", "<b>Mit Mass geniessen.</b> Kein Verbot, aber nicht als tägliche Belohnung und nicht als Trost."],
  ["Öle & Nüsse", 52, "#ffe08a", "<b>Täglich wenig.</b> Rapsöl für die kalte Küche, Olivenöl zum Kochen. Nüsse für Kleinkinder gemahlen."],
  ["Milch & Eiweiss", 66, "#f2f2f2", "<b>3 Portionen Milchprodukte</b> täglich, dazu 1 Portion Fleisch, Fisch, Eier, Tofu oder Hülsenfrüchte."],
  ["Getreide & Kartoffeln", 80, "#e8b44c", "<b>Zu jeder Hauptmahlzeit,</b> wenn möglich als Vollkorn: Brot, Teigwaren, Reis, Polenta, Hafer."],
  ["Gemüse & Früchte", 92, "#8fcf6a", "<b>5 am Tag:</b> 3 Portionen Gemüse und 2 Portionen Früchte, bunt und saisonal."],
  ["Getränke", 100, "#9fd6f2", "<b>Wasser und ungesüsster Tee</b> mehrmals am Tag. Süssgetränke sind keine Durstlöscher."]
];
$("#pyramid").innerHTML = PYR.map(p => `<div class="lvl"><div class="lvl-bar" style="--w:${p[1]}%;--c:${p[2]}">${p[0]}</div><div class="lvl-txt">${p[3]}</div></div>`).join("");

/* ---------- Extra-Plan 12 Jahre ---------- */
const TARGETS = [
  ["Energie", "ca. 1900 bis 2300 kcal. Mädchen eher weniger, Jungen und sportliche Kinder mehr."],
  ["Trinken", "1,2 bis 1,5 Liter Wasser oder ungesüssten Tee, bei Sport mehr."],
  ["Gemüse und Früchte", "5 Portionen, eine Portion ist etwa eine Handvoll (ca. 120 g)."],
  ["Getreide, Kartoffeln", "Zu jeder Hauptmahlzeit, mindestens die Hälfte als Vollkorn."],
  ["Milchprodukte", "3 Portionen, z. B. 2 dl Milch, 180 g Joghurt und 30 g Käse."],
  ["Eiweiss", "1 Portion: 100 bis 120 g Fleisch oder Fisch, 2 Eier, Tofu oder Hülsenfrüchte."],
  ["Kalzium", "ca. 1100 mg, vor allem aus Milchprodukten."],
  ["Eisen", "ca. 12 mg, Mädchen ab der Periode ca. 15 mg."]
];
$("#targets").innerHTML = TARGETS.map(t => `<div><dt>${t[0]}</dt><dd>${t[1]}</dd></div>`).join("");
const TMEALS = ["Zmorge", "Znüni", "Zmittag", "Zvieri", "Znacht"];
const P12 = window.PLAN12 || [];
const tItem = it => {
  const dot = `<i class="amp ${it[1]}" aria-label="${it[1] === "g" ? "grün" : "rot"}"></i>`;
  return `<span>${it[2] ? `<button type="button" data-open="${it[2]}">${dot}${esc(it[0])}</button>` : dot + esc(it[0])}</span>`;
};
$("#teenTable").innerHTML = `<thead><tr><th scope="col">Tag</th>${TMEALS.map(m => `<th scope="col">${m}</th>`).join("")}</tr></thead><tbody>${P12.map(d => `<tr><th scope="row">${d[0]}</th>${d[1].map((it, i) => `<td data-l="${TMEALS[i]}">${tItem(it)}</td>`).join("")}</tr>`).join("")}</tbody>`;
$("#copyTeen").addEventListener("click", () => copy("Wochenplan für 12-Jährige (Chinderchuchi)\n\n" + P12.map(d => d[0] + "\n" + d[1].map((it, i) => `  ${TMEALS[i]}: ${it[0]}`).join("\n")).join("\n\n"), "Plan kopiert"));

/* ---------- Ampel mit Bildern ---------- */
const A = window.AMPEL || { gruen: [], rotKlein: [], rotSelten: [] };
const IMGKEYS = {
  gruen: ["gemuese", "fruechte", "vollkorn", "kartoffeln", "huelsen", "milch", "fisch", "wasser"],
  rotKlein: ["fleisch", "kaese", "butter", "nuesse", "eier", "zopf"],
  rotSelten: ["suess", "softdrink", "pommes", ""]
};
const CRED = Object.fromEntries((window.BILDNACHWEIS || []).map(c => [c.key, c]));
const food = (f, key) => {
  const c = CRED[key];
  const img = c ? `<img src="images/${key}.jpg" alt="${esc(f[0])}" loading="lazy" width="500" height="333">` : `<div class="noimg"><span>Für Kinder und Jugendliche nicht geeignet</span></div>`;
  return `<article class="food">${img}<div><h4>${esc(f[0])}</h4><p class="nut">${esc(f[1])}</p><p>${esc(f[2])}</p></div></article>`;
};
$("#ampG").innerHTML = A.gruen.map((f, i) => food(f, IMGKEYS.gruen[i])).join("");
$("#ampRk").innerHTML = A.rotKlein.map((f, i) => food(f, IMGKEYS.rotKlein[i])).join("");
$("#ampRs").innerHTML = A.rotSelten.map((f, i) => food(f, IMGKEYS.rotSelten[i])).join("");
const credList = $("#credits");
if (credList) credList.innerHTML = (window.BILDNACHWEIS || []).map(c => `<li><a href="${esc(c.source)}" rel="noopener">${esc(c.title)}</a>, ${esc(c.artist)}, ${esc(c.license)}</li>`).join("");

/* ---------- Ereignisse ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-age],[data-meal],[data-fav],[data-open],[data-close],[data-por]");
  if (!t) { const c = e.target.closest(".card"); if (c) open(c.dataset.id); return; }
  if (t.dataset.age) { st.age = t.dataset.age; render(); makePlan(); }
  else if (t.dataset.meal) { st.meal = t.dataset.meal; render(); }
  else if (t.dataset.fav) { e.stopPropagation(); toggleFav(t.dataset.fav); }
  else if (t.dataset.open) open(t.dataset.open);
  else if (t.hasAttribute("data-close")) close();
  else if (t.dataset.por) { por = Math.min(12, Math.max(1, por + +t.dataset.por)); updPor(); }
});
$("#dlg").addEventListener("click", e => {
  if (e.target === e.currentTarget) close();
  const li = e.target.closest(".steps li"); if (li) li.classList.toggle("done");
  if (e.target.id === "copyList") copy(`Einkaufsliste: ${cur.name} (${por} Portionen)\n` + cur.ingr.map(i => `- ${fmt(i[0] * por / cur.portions, i[1])} ${i[1]} ${i[2]}`.replace(/ +/g, " ")).join("\n"), "Einkaufsliste kopiert");
});
$("#dlg").addEventListener("keydown", e => { const li = e.target.closest(".steps li"); if (li && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); li.classList.toggle("done"); } });
$("#q").addEventListener("input", e => { st.q = e.target.value; render(); });
$("#fSeason").addEventListener("change", e => { st.season = e.target.checked; render(); });
$("#fVeg").addEventListener("change", e => { st.veg = e.target.checked; render(); });
$("#fFav").addEventListener("change", e => { st.fav = e.target.checked; render(); });
$("#fBay").addEventListener("change", e => { st.bay = e.target.checked; render(); });
$("#toBay").addEventListener("click", () => { Object.assign(st, { age: "11-15", meal: "Alle", q: "", season: false, veg: false, bay: true, fav: false }); render(); $("#rezepte").scrollIntoView(); });
$("#reset").addEventListener("click", () => { Object.assign(st, { age: "alle", meal: "Alle", q: "", season: false, veg: false, bay: false, fav: false }); render(); makePlan(); });
$("#shuffle").addEventListener("click", makePlan);
$("#copyPlan").addEventListener("click", () => copy(planText(), "Wochenplan kopiert"));

function fromHash() { const h = location.hash; if (h.startsWith("#r-")) open(h.slice(3), false); }
window.addEventListener("hashchange", fromHash);

$("#countRecipes").textContent = R.length;
render(); makePlan(); fromHash();
}
