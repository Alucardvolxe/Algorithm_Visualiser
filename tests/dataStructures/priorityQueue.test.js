/*
 * priorityQueue.test.js
 * Purpose: Tests for js/algorithms/dataStructures/priorityQueue.js (T70).
 * Owner: Nortey
 * Contract: steps must match js/contract.md (enqueue, dequeue, compare,
 *           swap, notFound, done).
 */

import test from "node:test";
import assert from "node:assert/strict";
import { priorityQueue } from "../../js/algorithms/dataStructures/priorityQueue.js";

test("insert into empty queue", () => {
  const steps = [...priorityQueue([], [{ op: "insert", value: 5 }])];
  assert.deepEqual(steps[steps.length - 1].array, [5]);
});

test("extract from empty queue reports notFound", () => {
  const steps = [...priorityQueue([], [{ op: "extract" }])];
  assert.equal(steps[0].type, "notFound");
});

test("extracts in ascending order regardless of insert order (duplicate priorities included)", () => {
  const steps = [
    ...priorityQueue(
      [],
      [
        { op: "insert", value: 5 },
        { op: "insert", value: 1 },
        { op: "insert", value: 3 },
        { op: "insert", value: 1 },
        { op: "extract" },
        { op: "extract" },
        { op: "extract" },
        { op: "extract" },
      ]
    ),
  ];
  const extracted = steps.filter((s) => s.type === "dequeue").map((s) => Number(s.text.match(/\d+/)[0]));
  assert.deepEqual(extracted, [1, 1, 3, 5]);
});

test("extract until empty then extract again reports notFound", () => {
  const steps = [...priorityQueue([2], [{ op: "extract" }, { op: "extract" }])];
  const notFoundSteps = steps.filter((s) => s.type === "notFound");
  assert.equal(notFoundSteps.length, 1);
});
