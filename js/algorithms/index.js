/*
 * index.js
 * Purpose: Registry of all algorithm generators, keyed by name, so the UI
 *          can look up and run any algorithm without knowing its module path.
 * Owner: Nortey
 * Contract: each registry entry's `run` is a generator function yielding
 *           step objects as defined in js/contract.md.
 *
 * Every entry has a `category` field ("sorting" | "searching" | "graph") so
 * the frontend (sidebar nav, routing, any per-category UI) doesn't have to
 * guess which bucket an algorithm belongs to — mirrors the `category`
 * field on js/algorithms/dataStructures/index.js's dataStructureRegistry
 * (always "dataStructure" there), so a single `entry.category` check works
 * across both registries. Data structures additionally expose a `kind`
 * field (linear/tree/hash) for renderer dispatch — not needed here since
 * every algorithm in this registry renders as bars or cells based on
 * category alone.
 */

import { bubbleSort } from "./sorting/bubble.js";
import { selectionSort } from "./sorting/selection.js";
import { insertionSort } from "./sorting/insertion.js";
import { mergeSort } from "./sorting/merge.js";
import { quickSort } from "./sorting/quick.js";
import { linearSearch } from "./searching/linear.js";
import { binarySearch } from "./searching/binary.js";
import { bfs } from "./graph/bfs.js";
import { dfs } from "./graph/dfs.js";

import { bubbleSortContent } from "../content/bubble.js";
import { selectionSortContent } from "../content/selection.js";
import { insertionSortContent } from "../content/insertion.js";
import { mergeSortContent } from "../content/merge.js";
import { quickSortContent } from "../content/quick.js";
import { linearSearchContent } from "../content/linear.js";
import { binarySearchContent } from "../content/binary.js";
import { bfsContent } from "../content/bfs.js";
import { dfsContent } from "../content/dfs.js";

export const algorithmRegistry = {
  bubbleSort: { category: "sorting", run: bubbleSort, content: bubbleSortContent },
  selectionSort: { category: "sorting", run: selectionSort, content: selectionSortContent },
  insertionSort: { category: "sorting", run: insertionSort, content: insertionSortContent },
  mergeSort: { category: "sorting", run: mergeSort, content: mergeSortContent },
  quickSort: { category: "sorting", run: quickSort, content: quickSortContent },
  linearSearch: { category: "searching", run: linearSearch, content: linearSearchContent },
  binarySearch: { category: "searching", run: binarySearch, content: binarySearchContent },
  bfs: { category: "graph", run: bfs, content: bfsContent },
  dfs: { category: "graph", run: dfs, content: dfsContent },
};
