/*
 * sixItemSteps.test.js
 * Purpose: Structural sanity checks for the hand-written T02 fixture, so it
 *          stays contract-shaped as people build against it.
 * Owner: Nortey
 * Contract: checks each step against js/contract.md's step object shape.
 */

import test from "node:test";
import assert from "node:assert/strict";
import { sixItemInput, sixItemSortedOutput, sixItemSteps } from "../js/fixtures/sixItemSteps.js";

test("sixItemInput and sixItemSortedOutput both have 6 items", () => {
  assert.equal(sixItemInput.length, 6);
  assert.equal(sixItemSortedOutput.length, 6);
});

test("every step has the fields required by the contract", () => {
  for (const step of sixItemSteps) {
    assert.equal(typeof step.type, "string");
    assert.ok(Array.isArray(step.indices));
    assert.ok(Array.isArray(step.array));
    assert.equal(step.array.length, 6);
    assert.equal(typeof step.line, "number");
    assert.equal(typeof step.text, "string");
  }
});

test("first step is a compare and last step is done with the sorted array", () => {
  const first = sixItemSteps[0];
  const last = sixItemSteps[sixItemSteps.length - 1];
  assert.equal(first.type, "compare");
  assert.equal(last.type, "done");
  assert.deepEqual(last.array, sixItemSortedOutput);
});

test("array snapshots never mutate retroactively (each step's array is its own copy)", () => {
  const arrays = sixItemSteps.map((s) => s.array);
  const uniqueRefs = new Set(arrays);
  assert.equal(uniqueRefs.size, arrays.length);
});
