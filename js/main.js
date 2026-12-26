/*
 * main.js
 * Purpose: App entry point. Wires together the algorithm registry, the
 *          playback engine, renderers and UI panels.
 * Owner: Nortey
 * Contract: consumes the step array produced by running a generator from
 *           js/algorithms/index.js (see js/contract.md).
 *
 * Partial T61/T68 slice: builds the sidebar nav from both registries,
 * grouped by entry.category, so adding a new algorithm or data structure
 * to either registry makes it show up in the sidebar automatically — no
 * sidebar code changes needed. This is deliberately NOT the full T61/T68
 * wiring (play/step/render on click) since that's still gated on T11 (bar
 * renderer), T13 (controls), T08 (bubble sort generator) landing — this
 * slice only needs the registries, which are real now.
 *
 * TODO(Nortey):
 *  - Once T11/T13/T08 land, wire nav item clicks to actually run the
 *    selected algorithm/data structure and mount it into the panels below
 *  - Import the playback engine (js/engine/playback.js)
 *  - Import renderers (js/renderers/*) and UI modules (js/ui/*)
 */

import { algorithmRegistry } from "./algorithms/index.js";
import { dataStructureRegistry } from "./algorithms/dataStructures/index.js";

const CATEGORY_LABELS = {
  sorting: "Sorting",
  searching: "Searching",
  graph: "Graph",
  dataStructure: "Data Structures",
};

function buildSidebarNav() {
  const nav = document.getElementById("algorithm-nav");
  if (!nav) return;

  const byCategory = new Map();
  for (const entry of [...Object.values(algorithmRegistry), ...Object.values(dataStructureRegistry)]) {
    if (!byCategory.has(entry.category)) byCategory.set(entry.category, []);
    byCategory.get(entry.category).push(entry);
  }

  for (const [category, entries] of byCategory) {
    const heading = document.createElement("li");
    heading.className = "nav-heading";
    heading.textContent = CATEGORY_LABELS[category] || category;
    nav.appendChild(heading);

    for (const entry of entries) {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = entry.content.name;
      button.addEventListener("click", () => {
        // TODO: once T11/T13/T08 land, actually run entry.run(...) and
        // mount the result into the playback engine + renderers + panels.
        console.log(`Selected ${entry.content.name} (category: ${entry.category})`);
      });
      li.appendChild(button);
      nav.appendChild(li);
    }
  }
}

buildSidebarNav();

console.log("Algorithm Visualiser: app started");
