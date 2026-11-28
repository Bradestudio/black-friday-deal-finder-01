// Bargain Friday: the deal finder's own logic. Reads the filter state from
// the hash (so a filtered view has an address of its own), renders the list
// or one deal, and re-renders on every keystroke and filter change.
// window.__shotReady is false while a view renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, categories, stores } from "./deals.js";
import { dealRows, detailPage, notFoundPage, percentOff, saved } from "./views.js";

const app = document.getElementById("app");
const count = document.getElementById("count");
const best = document.getElementById("best");

const SORTS = {
  discount: (a, b) => percentOff(b) - percentOff(a) || saved(b) - saved(a),
  saving: (a, b) => saved(b) - saved(a) || percentOff(b) - percentOff(a),
  price: (a, b) => a.price - b.price || percentOff(b) - percentOff(a),
  name: (a, b) => a.title.localeCompare(b.title),
};

function readState() {
  const hash = location.hash.replace(/^#\/?/, "");
  const [path, query] = hash.split("?");
  const params = new URLSearchParams(query || "");
  return {
    path,
    q: params.get("q") || "",
    cat: params.get("cat") || "all",
    store: params.get("store") || "all",
    min: Number(params.get("min") || 0),
    sort: SORTS[params.get("sort")] ? params.get("sort") : "discount",
  };
}

function writeState(state, replace) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat !== "all") params.set("cat", state.cat);
  if (state.store !== "all") params.set("store", state.store);
  if (state.min) params.set("min", String(state.min));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const qs = params.toString();
  const url = "#/" + (qs ? "?" + qs : "");
  if (replace) history.replaceState(null, "", url);
  else location.hash = url;
}

function filterDeals(state) {
  const q = state.q.trim().toLowerCase();
  return deals
    .filter(
      (d) =>
        (q === "" ||
          `${d.title} ${d.store} ${d.category} ${d.signal}`.toLowerCase().includes(q)) &&
        (state.cat === "all" || d.category === state.cat) &&
        (state.store === "all" || d.store === state.store) &&
        percentOff(d) >= state.min,
    )
    .sort(SORTS[state.sort]);
}

function option(value, label, selected) {
  return `<option value="${value}"${value === selected ? " selected" : ""}>${label}</option>`;
}

function render() {
  window.__shotReady = false;
  const state = readState();
  const match = state.path.match(/^deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Bargain Friday`;
    app.innerHTML = found ? detailPage(found) : notFoundPage();
    count.textContent = found ? "1 deal" : "";
  } else {
    document.title = "Bargain Friday — real Black Friday deals, checked today";
    const shown = filterDeals(state);
    count.textContent = `${shown.length} of ${deals.length} deals`;
    app.innerHTML = `
      <section class="controls" aria-label="Find a deal">
        <label>Search <input id="q" type="search" placeholder="Try &quot;airpods&quot; or &quot;dyson&quot;" value="${state.q.replace(/"/g, "&quot;")}"></label>
        <label>Category <select id="cat">${option("all", "All categories", state.cat)}${categories.map((c) => option(c, c, state.cat)).join("")}</select></label>
        <label>Store <select id="store">${option("all", "All stores", state.store)}${stores.map((s) => option(s, s, state.store)).join("")}</select></label>
        <label>Discount <select id="min">${option("0", "Any discount", "0")}${[20, 40, 50, 60].map((m) => option(String(m), `${m}% off or more`, String(state.min))).join("")}</select></label>
        <label>Sort <select id="sort">${option("discount", "Best discount first", state.sort)}${option("saving", "Biggest saving first", state.sort)}${option("price", "Lowest price first", state.sort)}${option("name", "Name A–Z", state.sort)}</select></label>
      </section>
      <p class="hint">Sorted best discount first. A <strong>New low</strong> is the lowest price tracked for that product; a <strong>Routine deal</strong> is a small cut, listed honestly.</p>
      ${dealRows(shown)}`;
    const q = document.getElementById("q");
    const cat = document.getElementById("cat");
    const store = document.getElementById("store");
    const min = document.getElementById("min");
    const sort = document.getElementById("sort");
    const update = (replace) => {
      writeState(
        {
          path: "",
          q: q.value,
          cat: cat.value,
          store: store.value,
          min: Number(min.value),
          sort: sort.value,
        },
        replace,
      );
    };
    q.addEventListener("input", () => update(true));
    cat.addEventListener("change", () => update(false));
    store.addEventListener("change", () => update(false));
    min.addEventListener("change", () => update(false));
    sort.addEventListener("change", () => update(false));
  }
  const top = deals.reduce((a, b) => (percentOff(b) > percentOff(a) ? b : a), deals[0]);
  best.textContent = `Best cut: ${top.title} — ${percentOff(top)}% off at ${top.store}`;
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
