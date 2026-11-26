// Indonesia in Figures — router and interaction wiring.
// A tiny hash router: the route table maps each "#/path" to a view
// renderer from views.js. After a view renders, this module attaches the
// behaviour that view needs (province search/sort, indicator explorer).

import { EXPLORER_ORDER, PROVINCES, SERIES } from "./data.js";
import {
  explorerBody,
  provinceRows,
  viewAbout,
  viewEconomy,
  viewExplorer,
  viewNotFound,
  viewOverview,
  viewPeople,
  viewPopulation,
  viewRegions,
} from "./views.js";

const root = document.getElementById("app");

const ROUTES = {
  "/": viewOverview,
  "/population": viewPopulation,
  "/economy": viewEconomy,
  "/people": viewPeople,
  "/regions": viewRegions,
  "/explorer": viewExplorer,
  "/about": viewAbout,
};

function currentPath() {
  const hash = window.location.hash.replace(/^#/, "");
  return hash === "" ? "/" : hash;
}

// --- Regions: search box + sort select --------------------------------

function wireRegions() {
  const search = document.getElementById("prov-search");
  const sort = document.getElementById("prov-sort");
  const body = document.getElementById("prov-body");
  const count = document.getElementById("prov-count");
  if (!search || !sort || !body) return;

  const byName = (a, b) => a.name.localeCompare(b.name);
  const sorters = {
    "pop-desc": (a, b) => b.pop - a.pop,
    "pop-asc": (a, b) => a.pop - b.pop,
    "name-asc": byName,
    "name-desc": (a, b) => byName(b, a),
  };

  function refresh() {
    const needle = search.value.trim().toLowerCase();
    const sorter = sorters[sort.value] || sorters["pop-desc"];
    const list = PROVINCES.filter(
      (p) =>
        needle === "" ||
        p.name.toLowerCase().includes(needle) ||
        p.island.toLowerCase().includes(needle)
    ).sort(sorter);
    body.innerHTML =
      list.length > 0
        ? provinceRows(list)
        : `<tr><td colspan="5">No province matches “${search.value.trim()}”.</td></tr>`;
    count.textContent =
      list.length === PROVINCES.length
        ? `Showing all ${PROVINCES.length} provinces · Share is each ` +
          `province's % of the 270.2 million Census 2020 total.`
        : `Showing ${list.length} of ${PROVINCES.length} provinces.`;
  }

  search.addEventListener("input", refresh);
  sort.addEventListener("change", refresh);
  refresh();
}

// --- Explorer: select swaps chart + table ------------------------------

function wireExplorer() {
  const select = document.getElementById("explorer-select");
  const body = document.getElementById("explorer-body");
  if (!select || !body) return;

  for (const id of EXPLORER_ORDER) {
    const opt = document.createElement("option");
    opt.value = id;
    opt.textContent = SERIES[id].title;
    select.appendChild(opt);
  }
  function refresh() {
    body.innerHTML = explorerBody(select.value);
  }
  select.addEventListener("change", refresh);
  refresh();
}

// --- Router --------------------------------------------------------------

function markActiveNav(path) {
  for (const link of document.querySelectorAll("nav a[data-route]")) {
    if (link.dataset.route === path) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function render() {
  const path = currentPath();
  const view = ROUTES[path] || viewNotFound;
  root.innerHTML = view();
  markActiveNav(ROUTES[path] ? path : "");
  if (path === "/regions") wireRegions();
  if (path === "/explorer") wireExplorer();
  root.focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
