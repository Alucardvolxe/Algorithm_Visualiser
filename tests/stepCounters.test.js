/*
 * stepCounters.test.js
 * Purpose: Tests for countSteps() (js/engine/stepCounters.js).
 * Owner: Nortey
 * Contract: exercises step objects as defined in js/contract.md.
 */

import test from "node:test";
import assert from "node:assert/strict";
import { countSteps } from "../js/engine/stepCounters.js";

const steps = [
  { type: "compare", indices: [0, 1], array: [], line: 1, text: "" },
  { type: "swap", indices: [0, 1], array: [], line: 2, text: "" },
  { type: "compare", indices: [1, 2], array: [], line: 1, text: "" },
  { type: "markSorted", indices: [2], array: [], line: 3, text: "" },
  { type: "compare", indices: [0, 1], array: [], line: 1, text: "" },
  { type: "swap", indices: [0, 1], array: [], line: 2, text: "" },
  { type: "done", indices: [], array: [], line: 4, text: "" },
];

test("empty steps array yields zero counts", () => {
  assert.deepEqual(countSteps([]), { comparisons: 0, swaps: 0 });
});

test("uptoIndex of -1 (before any step) yields zero counts", () => {
  assert.deepEqual(countSteps(steps, -1), { comparisons: 0, swaps: 0 });
});

test("counts only compare and swap types, ignoring others", () => {
  assert.deepEqual(countSteps(steps, 3), { comparisons: 2, swaps: 1 });
});

test("defaults to counting the whole array when uptoIndex is omitted", () => {
  assert.deepEqual(countSteps(steps), { comparisons: 3, swaps: 2 });
});

test("uptoIndex past the end of the array is clamped to the full array", () => {
  assert.deepEqual(countSteps(steps, 99), { comparisons: 3, swaps: 2 });
});
