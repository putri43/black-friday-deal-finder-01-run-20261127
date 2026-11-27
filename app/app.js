// Render + search / filter / sort / compare for the deal finder. No network: all data
// comes from data.js. State comes from the toolbar, or from the URL hash on load so a
// view can be linked: #/compare (compare view), #/deals50 (50%+ off), #/audio (Audio).
import { DEALS, COMPARE_GROUPS, CATEGORIES, STORES, CHECKED } from "./data.js";

const $ = (s) => document.querySelector(s);
const money = (n) => "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const pct = (d) => Math.round((1 - d.sale / d.was) * 100);
const saved = (d) => d.was - d.sale;

const state = { q: "", cat: "All", store: "All stores", min: 0, sort: "best", view: "list" };

function readHash() {
  const h = location.hash || "";
  state.view = h === "#/compare" ? "compare" : "list";
  if (h === "#/deals50") { state.min = 50; state.cat = "All"; }
  else if (h === "#/audio") { state.cat = "Audio"; state.min = 0; }
}

function offersFor(product) {
  return DEALS.filter((d) => d.p === product);
}
function bestOffer(product) {
  return offersFor(product).reduce((a, b) => (b.sale < a.sale ? b : a));
}
function isBest(d) {
  return offersFor(d.p).length > 1 && bestOffer(d.p) === d;
}

function filtered() {
  let list = DEALS.filter((d) =>
    (state.cat === "All" || d.c === state.cat) &&
    (state.store === "All stores" || d.s === state.store) &&
    pct(d) >= state.min &&
    (state.q === "" || (d.p + " " + d.s + " " + d.c).toLowerCase().includes(state.q)));
  if (state.sort === "best") list.sort((a, b) => pct(b) - pct(a) || saved(b) - saved(a));
  else if (state.sort === "price") list.sort((a, b) => a.sale - b.sale);
  else list.sort((a, b) => saved(b) - saved(a));
  return list;
}

function verdictClass(v) {
  return v === "TRUE LOW" ? "v-low" : v === "TODAY ONLY" ? "v-today" : "v-strong";
}

function card(d) {
  const multi = offersFor(d.p).length > 1;
  return `<article class="card">
    <div class="card-top"><span class="cat">${d.c}</span><span class="store store-${d.s.replace(" ", "")}">${d.s}</span></div>
    <h3>${d.p}</h3>
    <div class="price-row"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.was)}</span><span class="off">−${pct(d)}%</span></div>
    <div class="save">You save ${money(saved(d))}</div>
    <div class="verdict ${verdictClass(d.v)}">${d.v} · ${d.e}</div>
    ${multi ? `<div class="multi">${isBest(d) ? "★ Best deal for this product" : "Also at " + offersFor(d.p).filter((x) => x !== d).map((x) => x.s + " " + money(x.sale)).join(" · ")} — <a href="#/compare">compare all stores</a></div>` : ""}
    <div class="meta">Checked ${CHECKED} · via ${d.src}</div>
    <a class="go" href="${d.url}" target="_blank" rel="noopener">View at ${d.s} →</a>
  </article>`;
}

function compareTable(g) {
  const offers = offersFor(g.product).slice().sort((a, b) => a.sale - b.sale);
  const rows = offers.map((d, i) => `<tr class="${i === 0 ? "best-row" : ""}">
    <td>${d.s}${i === 0 ? ' <span class="best-tag">★ BEST DEAL</span>' : ""}</td>
    <td class="num">${money(d.sale)}</td><td class="num">${money(d.was)}</td>
    <td class="num">−${pct(d)}% · save ${money(saved(d))}</td>
    <td><a href="${d.url}" target="_blank" rel="noopener">View at ${d.s} →</a></td></tr>`).join("");
  return `<section class="compare-block"><h3>${g.product}</h3><p class="note">${g.note}</p>
    <table><thead><tr><th>Store</th><th>Sale price</th><th>Usual price</th><th>Discount</th><th></th></tr></thead><tbody>${rows}</tbody></table></section>`;
}

function render() {
  const listView = $("#view-list"), compareView = $("#view-compare");
  if (state.view === "compare") {
    listView.hidden = true; compareView.hidden = false;
    compareView.innerHTML = `<h2>Same product, compared across stores</h2>
      <p class="lede">Two products in this finder are sold at more than one store. The cheapest
      price for each is marked — that is the one to buy.</p>
      ${COMPARE_GROUPS.map(compareTable).join("")}
      <p><a class="back" href="#/">← Back to all ${DEALS.length} deals</a></p>`;
    return;
  }
  listView.hidden = false; compareView.hidden = true;
  const list = filtered();
  $("#count").textContent = `Showing ${list.length} of ${DEALS.length} deals` +
    (state.min ? ` · ${state.min}% off or more` : "") +
    (state.cat !== "All" ? ` · ${state.cat}` : "") +
    (state.store !== "All stores" ? ` · ${state.store}` : "");
  $("#grid").innerHTML = list.length ? list.map(card).join("") :
    `<p class="empty">No deals match that filter. Loosen the discount or try another category.</p>`;
}

function buildToolbar() {
  $("#chips").innerHTML = CATEGORIES.map((c) =>
    `<button class="chip${c === state.cat ? " on" : ""}" data-cat="${c}">${c}</button>`).join("");
  $("#storeSel").innerHTML = STORES.map((s) => `<option${s === state.store ? " selected" : ""}>${s}</option>`).join("");
  $("#minSel").innerHTML = [[0, "Any discount"], [25, "25% off or more"], [40, "40% off or more"], [50, "50% off or more"]]
    .map(([v, l]) => `<option value="${v}"${v === state.min ? " selected" : ""}>${l}</option>`).join("");
  $("#sortSel").innerHTML = [["best", "Best deal first"], ["price", "Lowest price first"], ["save", "Biggest saving ($) first"]]
    .map(([v, l]) => `<option value="${v}"${v === state.sort ? " selected" : ""}>${l}</option>`).join("");
  $("#q").value = state.q;
}

function bind() {
  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]"); if (!b) return;
    state.cat = b.dataset.cat; buildToolbar(); render();
  });
  $("#storeSel").addEventListener("change", (e) => { state.store = e.target.value; render(); });
  $("#minSel").addEventListener("change", (e) => { state.min = +e.target.value; render(); });
  $("#sortSel").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  $("#q").addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); render(); });
  window.addEventListener("hashchange", () => { readHash(); buildToolbar(); render(); });
}

readHash();
buildToolbar();
bind();
render();
