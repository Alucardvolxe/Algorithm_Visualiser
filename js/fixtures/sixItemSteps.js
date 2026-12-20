/*
 * sixItemSteps.js
 * Purpose: Hand-written, contract-conformant step list for a fixed 6-item
 *          array, so the engine, renderers and UI panels can be built and
 *          tested against a realistic step sequence before any real
 *          algorithm generator exists.
 * Owner: Nortey
 * Contract: every step object follows js/contract.md (type, indices, array,
 *           line, text). Step types used here: compare, swap, markSorted,
 *           done.
 *
 * This is a hand-traced bubble sort pass over sixItemInput, not generator
 * output. Pseudocode line numbers below are illustrative (3=compare,
 * 4=swap, 5=markSorted end-of-pass, 6=markSorted final element, 7=done) and
 * should be re-checked once T05's real Bubble sort pseudocode lands.
 */

export const sixItemInput = [5, 2, 8, 1, 9, 3];
export const sixItemSortedOutput = [1, 2, 3, 5, 8, 9];

export const sixItemSteps = [
  { type: "compare", indices: [0, 1], array: [5, 2, 8, 1, 9, 3], line: 3, text: "Comparing arr[0] (5) and arr[1] (2)" },
  { type: "swap", indices: [0, 1], array: [2, 5, 8, 1, 9, 3], line: 4, text: "Swapping arr[0] (5) and arr[1] (2) because 5 > 2" },
  { type: "compare", indices: [1, 2], array: [2, 5, 8, 1, 9, 3], line: 3, text: "Comparing arr[1] (5) and arr[2] (8)" },
  { type: "compare", indices: [2, 3], array: [2, 5, 8, 1, 9, 3], line: 3, text: "Comparing arr[2] (8) and arr[3] (1)" },
  { type: "swap", indices: [2, 3], array: [2, 5, 1, 8, 9, 3], line: 4, text: "Swapping arr[2] (8) and arr[3] (1) because 8 > 1" },
  { type: "compare", indices: [3, 4], array: [2, 5, 1, 8, 9, 3], line: 3, text: "Comparing arr[3] (8) and arr[4] (9)" },
  { type: "compare", indices: [4, 5], array: [2, 5, 1, 8, 9, 3], line: 3, text: "Comparing arr[4] (9) and arr[5] (3)" },
  { type: "swap", indices: [4, 5], array: [2, 5, 1, 8, 3, 9], line: 4, text: "Swapping arr[4] (9) and arr[5] (3) because 9 > 3" },
  { type: "markSorted", indices: [5], array: [2, 5, 1, 8, 3, 9], line: 5, text: "arr[5] (9) is in its final sorted position" },

  { type: "compare", indices: [0, 1], array: [2, 5, 1, 8, 3, 9], line: 3, text: "Comparing arr[0] (2) and arr[1] (5)" },
  { type: "compare", indices: [1, 2], array: [2, 5, 1, 8, 3, 9], line: 3, text: "Comparing arr[1] (5) and arr[2] (1)" },
  { type: "swap", indices: [1, 2], array: [2, 1, 5, 8, 3, 9], line: 4, text: "Swapping arr[1] (5) and arr[2] (1) because 5 > 1" },
  { type: "compare", indices: [2, 3], array: [2, 1, 5, 8, 3, 9], line: 3, text: "Comparing arr[2] (5) and arr[3] (8)" },
  { type: "compare", indices: [3, 4], array: [2, 1, 5, 8, 3, 9], line: 3, text: "Comparing arr[3] (8) and arr[4] (3)" },
  { type: "swap", indices: [3, 4], array: [2, 1, 5, 3, 8, 9], line: 4, text: "Swapping arr[3] (8) and arr[4] (3) because 8 > 3" },
  { type: "markSorted", indices: [4], array: [2, 1, 5, 3, 8, 9], line: 5, text: "arr[4] (8) is in its final sorted position" },

  { type: "compare", indices: [0, 1], array: [2, 1, 5, 3, 8, 9], line: 3, text: "Comparing arr[0] (2) and arr[1] (1)" },
  { type: "swap", indices: [0, 1], array: [1, 2, 5, 3, 8, 9], line: 4, text: "Swapping arr[0] (2) and arr[1] (1) because 2 > 1" },
  { type: "compare", indices: [1, 2], array: [1, 2, 5, 3, 8, 9], line: 3, text: "Comparing arr[1] (2) and arr[2] (5)" },
  { type: "compare", indices: [2, 3], array: [1, 2, 5, 3, 8, 9], line: 3, text: "Comparing arr[2] (5) and arr[3] (3)" },
  { type: "swap", indices: [2, 3], array: [1, 2, 3, 5, 8, 9], line: 4, text: "Swapping arr[2] (5) and arr[3] (3) because 5 > 3" },
  { type: "markSorted", indices: [3], array: [1, 2, 3, 5, 8, 9], line: 5, text: "arr[3] (5) is in its final sorted position" },

  { type: "compare", indices: [0, 1], array: [1, 2, 3, 5, 8, 9], line: 3, text: "Comparing arr[0] (1) and arr[1] (2)" },
  { type: "compare", indices: [1, 2], array: [1, 2, 3, 5, 8, 9], line: 3, text: "Comparing arr[1] (2) and arr[2] (3)" },
  { type: "markSorted", indices: [2], array: [1, 2, 3, 5, 8, 9], line: 5, text: "arr[2] (3) is in its final sorted position" },

  { type: "compare", indices: [0, 1], array: [1, 2, 3, 5, 8, 9], line: 3, text: "Comparing arr[0] (1) and arr[1] (2)" },
  { type: "markSorted", indices: [1], array: [1, 2, 3, 5, 8, 9], line: 5, text: "arr[1] (2) is in its final sorted position" },

  { type: "markSorted", indices: [0], array: [1, 2, 3, 5, 8, 9], line: 6, text: "arr[0] (1) is in its final sorted position" },
  { type: "done", indices: [], array: [1, 2, 3, 5, 8, 9], line: 7, text: "Sorting complete: [1, 2, 3, 5, 8, 9]" },
];
