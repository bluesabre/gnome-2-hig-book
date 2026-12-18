// SPDX-License-Identifier: MIT
// Search for the book, in the modal of layouts/partials/search-modal.html,
// which looks and behaves like the search of seand.xyz: the header button or
// Ctrl/Cmd+K opens it, results appear as you type, the arrow keys and Enter
// pick one, and Esc closes it. The results come from Pagefind
// (https://pagefind.app/), as on wiki.xubuntu.org; `pagefind --site public`
// builds the index after Hugo. The last two results run the same search on
// the whole host (bluesabre.github.io, which covers this book too) and on
// seand.xyz.
// A link with ?s=<words> opens the modal with that search.

const modal = document.getElementById("search-modal");
const input = modal.querySelector("input");
const body = modal.querySelector(".search-wrapper-body");
const list = modal.querySelector(".search-result");
const statusEl = modal.querySelector("[data-search-status]");
const countEl = modal.querySelector("[data-search-count]");
const openers = document.querySelectorAll("[data-search-open]");

const PAGE_SIZE = 10;
const BOOK = "GNOME HIG";

let pagefindLoad = null; // Promise of the Pagefind module, or of null if missing
let query = "";
let hits = [];
let shown = 0;
let selected = -1;
let generation = 0; // bumped by every search, so stale ones stop
let loading = null;
let opener = null;

const escapeHTML = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function loadPagefind() {
  pagefindLoad ??= import(modal.dataset.pagefind)
    .then(async (pf) => {
      // The index is small: search on the main thread rather than in
      // Pagefind's web worker, saving a request and its start-up.
      await pf.options({ baseUrl: modal.dataset.base, excerptLength: 24, noWorker: true });
      await pf.init(); // starts loading the index
      return pf;
    })
    .catch(() => null);
  return pagefindLoad;
}

// Results ------------------------------------------------------------------
const items = () => [...list.querySelectorAll(".search-result-item")];

// The same search elsewhere, always the last items while there is a query:
// the whole host, then seand.xyz. Both open their search modal from ?s=.
function elsewhereItem(id, base, site, title) {
  const url = new URL(base);
  url.searchParams.set("s", query);
  const a = document.createElement("a");
  a.className = "search-result-item search-result-elsewhere";
  a.href = url.href;
  a.id = `search-result-${id}`;
  a.setAttribute("role", "option");
  a.innerHTML =
    `<span class="search-result-item-body">` +
    `<span class="search-result-item-trail">${escapeHTML(site)}</span>` +
    `<span class="search-result-item-title">${escapeHTML(title)} →</span>` +
    `</span>`;
  return a;
}

function elsewhereItems() {
  const host = new URL(modal.dataset.host).host;
  return [
    elsewhereItem("host", modal.dataset.host, `${host}: projects and docs`, `Search all of ${host} for “${query}”`),
    elsewhereItem("seand", modal.dataset.seand, "seand.xyz", `Search seand.xyz for “${query}”`),
  ];
}

// Pagefind excerpts are HTML-escaped text with <mark> around matches.
function resultHTML(r, i) {
  const title = (r.meta && r.meta.title) || r.url;
  const trail = [BOOK, r.meta && r.meta.chapter].filter(Boolean).join(" › ");
  return `<a class="search-result-item" href="${escapeHTML(r.url)}" id="search-result-${i}" role="option">` +
    `<span class="search-result-item-body">` +
    `<span class="search-result-item-trail">${escapeHTML(trail)}</span>` +
    `<span class="search-result-item-title">${escapeHTML(title)}</span>` +
    (r.excerpt ? `<span class="search-result-item-content">${r.excerpt}</span>` : "") +
    `</span></a>`;
}

// Loads the next PAGE_SIZE results, before the items that search elsewhere.
function showMore() {
  if (loading || shown >= hits.length) return loading;
  const gen = generation;
  loading = Promise.all(hits.slice(shown, shown + PAGE_SIZE).map((h) => h.data())).then((batch) => {
    loading = null;
    if (gen !== generation) return;
    const html = batch.map((r, j) => resultHTML(r, shown + j)).join("");
    list.querySelector(".search-result-elsewhere").insertAdjacentHTML("beforebegin", html);
    shown += batch.length;
  });
  return loading;
}

function setStatus(text) {
  statusEl.textContent = text;
  statusEl.hidden = !text;
}

async function search() {
  const gen = ++generation;
  query = input.value.trim();
  hits = [];
  shown = 0;
  loading = null;
  select(-1);
  if (!query) {
    list.replaceChildren();
    input.setAttribute("aria-expanded", "false");
    countEl.textContent = "";
    setStatus("Type something to search...");
    return;
  }
  const pf = await loadPagefind();
  if (gen !== generation) return;
  let found = null;
  if (pf) {
    found = await pf.debouncedSearch(query, {}, 150);
    if (found === null || gen !== generation) return; // superseded
    hits = found.results;
  }
  list.replaceChildren(...elsewhereItems());
  input.setAttribute("aria-expanded", "true");
  if (!pf) {
    countEl.textContent = "";
    setStatus("The search index hasn’t been built for this copy of the book. Run hugo --baseURL http://localhost:1414/ && pagefind --site public --serve to preview search.");
    return;
  }
  countEl.textContent = hits.length === 1 ? "1 result" : `${hits.length} results`;
  setStatus(hits.length ? "" : `No results in the book for “${query}”.`);
  await showMore();
}

// Selection ----------------------------------------------------------------
function select(i) {
  const all = items();
  all.forEach((el, j) => el.classList.toggle("search-item-selected", j === i));
  selected = i;
  if (i >= 0 && all[i]) {
    input.setAttribute("aria-activedescendant", all[i].id);
    all[i].scrollIntoView({ block: "nearest" });
  } else {
    input.removeAttribute("aria-activedescendant");
  }
}

async function move(step) {
  let all = items();
  if (!all.length) return;
  // Moving onto the items that search elsewhere while results remain loads
  // them first.
  const firstElsewhere = all.findIndex((el) => el.classList.contains("search-result-elsewhere"));
  if (step > 0 && selected + 1 === firstElsewhere && shown < hits.length) {
    await showMore();
    all = items();
  }
  const n = all.length;
  select(selected < 0 ? (step > 0 ? 0 : n - 1) : (selected + step + n) % n);
}

input.addEventListener("input", search);
input.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    move(e.key === "ArrowDown" ? 1 : -1);
  } else if (e.key === "Enter") {
    e.preventDefault();
    const target = items()[selected < 0 ? 0 : selected];
    if (target) target.click();
  }
});
body.addEventListener("scroll", () => {
  if (body.scrollTop + body.clientHeight >= body.scrollHeight - 80) showMore();
});

// Opening and closing ------------------------------------------------------
function open() {
  if (!modal.hidden) return;
  opener = document.activeElement;
  loadPagefind();
  // Keep the page from shifting when its scrollbar goes away.
  const scrollbar = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflowY = "hidden";
  document.body.style.paddingRight = scrollbar ? `${scrollbar}px` : "";
  modal.hidden = false;
  input.focus();
  input.select();
}

function close() {
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflowY = "";
  document.body.style.paddingRight = "";
  select(-1);
  // Drop a linked search (below) from the URL, so a reload doesn't reopen it.
  const url = new URL(location.href);
  if (url.searchParams.has("s")) {
    url.searchParams.delete("s");
    history.replaceState(history.state, "", url);
  }
  if (opener && opener.focus) opener.focus();
}

openers.forEach((b) => {
  b.addEventListener("click", open);
  b.hidden = false;
});
modal.querySelectorAll("[data-search-close]").forEach((el) => el.addEventListener("click", close));
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === "k") {
    e.preventDefault();
    modal.hidden ? open() : close();
  } else if (e.key === "Escape" && !modal.hidden) {
    e.preventDefault();
    close();
  }
});

// A link with ?s=, as on seand.xyz, opens the modal with that search.
const linked = new URLSearchParams(location.search).get("s")?.trim();
if (linked) {
  input.value = linked;
  open();
  search();
}
