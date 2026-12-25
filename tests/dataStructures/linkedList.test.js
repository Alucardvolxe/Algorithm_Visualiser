/*
 * linkedList.test.js
 * Purpose: Tests for js/algorithms/dataStructures/linkedList.js (T57).
 * Owner: Nortey
 * Contract: steps must match js/contract.md (insert, remove, traverse,
 *           notFound, done).
 */

import test from "node:test";
import assert from "node:assert/strict";
import { linkedList } from "../../js/algorithms/dataStructures/linkedList.js";

test("insert into empty list (head and tail)", () => {
  const steps = [...linkedList([], [{ op: "insertTail", value: 1 }, { op: "insertHead", value: 0 }])];
  assert.deepEqual(steps[steps.length - 1].array, [0, 1]);
});

test("remove the only node", () => {
  const steps = [...linkedList([5], [{ op: "remove", value: 5 }])];
  assert.equal(steps[0].type, "remove");
  assert.deepEqual(steps[steps.length - 1].array, []);
});

test("remove head and tail", () => {
  const steps = [...linkedList([1, 2, 3], [{ op: "remove", value: 1 }, { op: "remove", value: 3 }])];
  assert.deepEqual(steps[steps.length - 1].array, [2]);
});

test("traverse empty list yields no traverse steps", () => {
  const steps = [...linkedList([], [{ op: "traverse" }])];
  const traverseSteps = steps.filter((s) => s.type === "traverse");
  assert.equal(traverseSteps.length, 0);
});

test("search for a missing value reports notFound", () => {
  const steps = [...linkedList([1, 2, 3], [{ op: "remove", value: 99 }])];
  assert.equal(steps[0].type, "notFound");
  assert.deepEqual(steps[steps.length - 1].array, [1, 2, 3]);
});
