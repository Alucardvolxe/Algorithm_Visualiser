/*
 * array.test.js
 * Purpose: Tests for js/algorithms/dataStructures/array.js (T69).
 * Owner: Nortey
 * Contract: steps must match js/contract.md (compare, overwrite, insert,
 *           remove, notFound, done).
 */

import test from "node:test";
import assert from "node:assert/strict";
import { arrayOperations } from "../../js/algorithms/dataStructures/array.js";

test("insert at start, middle, and end", () => {
  const steps = [
    ...arrayOperations(
      [2, 3],
      [{ op: "insert", index: 0, value: 1 }, { op: "insert", index: 2, value: 2.5 }, { op: "insert", index: 100, value: 4 }]
    ),
  ];
  assert.deepEqual(steps[steps.length - 1].array, [1, 2, 2.5, 3, 4]);
});

test("delete at start, middle, and end", () => {
  const steps = [
    ...arrayOperations([1, 2, 3, 4], [{ op: "remove", index: 0 }, { op: "remove", index: 1 }, { op: "remove", index: 1 }]),
  ];
  assert.deepEqual(steps[steps.length - 1].array, [2]);
});

test("out-of-bounds index reports notFound and does not mutate", () => {
  const steps = [...arrayOperations([1, 2], [{ op: "remove", index: 5 }])];
  assert.equal(steps[0].type, "notFound");
  assert.deepEqual(steps[steps.length - 1].array, [1, 2]);
});

test("empty array: remove reports notFound, insert still works", () => {
  const removeSteps = [...arrayOperations([], [{ op: "remove", index: 0 }])];
  assert.equal(removeSteps[0].type, "notFound");

  const insertSteps = [...arrayOperations([], [{ op: "insert", index: 0, value: 9 }])];
  assert.deepEqual(insertSteps[insertSteps.length - 1].array, [9]);
});

test("access and update", () => {
  const steps = [...arrayOperations([1, 2, 3], [{ op: "access", index: 1 }, { op: "update", index: 1, value: 99 }])];
  assert.equal(steps[0].type, "compare");
  assert.equal(steps[1].type, "overwrite");
  assert.deepEqual(steps[steps.length - 1].array, [1, 99, 3]);
});
