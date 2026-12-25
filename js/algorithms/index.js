/*
 * index.js
 * Purpose: Registry of all algorithm generators, keyed by name, so the UI
 *          can look up and run any algorithm without knowing its module path.
 * Owner: Nortey
 * Contract: each registry entry's `run` is a generator function yielding
 *           step objects as defined in js/contract.md.
 *
 * TODO(Nortey):
 *  - Keep this list in sync as algorithms/content modules land
 *  - Decide whether to attach content metadata (name/pseudocode/complexity
 *    from js/content/*) here or keep that lookup separate
 *  - See T54/T68: js/algorithms/dataStructures/ has its own registry
 *    (dataStructureRegistry) for data structure generators. Not merged into
 *    this one yet — decide at T68 whether to combine them or keep separate
 *    given structures are operation-driven rather than run-to-completion.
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

export const algorithmRegistry = {
  bubbleSort,
  selectionSort,
  insertionSort,
  mergeSort,
  quickSort,
  linearSearch,
  binarySearch,
  bfs,
  dfs,
};
