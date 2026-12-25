/*
 * queue.test.js
 * Purpose: Tests for js/algorithms/dataStructures/queue.js (T56).
 * Owner: Nortey
 * Contract: steps must match js/contract.md (enqueue, dequeue, notFound, done).
 */

import test from "node:test";
import assert from "node:assert/strict";
import { queue } from "../../js/algorithms/dataStructures/queue.js";

test("enqueue onto empty queue", () => {
  const steps = [...queue([], [{ op: "enqueue", value: 5 }])];
  assert.equal(steps[0].type, "enqueue");
  assert.deepEqual(steps[steps.length - 1].array, [5]);
});

test("dequeue from empty queue reports notFound and does not change state", () => {
  const steps = [...queue([], [{ op: "dequeue" }])];
  assert.equal(steps[0].type, "notFound");
  assert.deepEqual(steps[steps.length - 1].array, []);
});

test("dequeue until empty, FIFO order", () => {
  const steps = [
    ...queue([], [{ op: "enqueue", value: 1 }, { op: "enqueue", value: 2 }, { op: "dequeue" }, { op: "dequeue" }]),
  ];
  const dequeueSteps = steps.filter((s) => s.type === "dequeue");
  assert.equal(dequeueSteps[0].text.includes("1"), true);
  assert.equal(dequeueSteps[1].text.includes("2"), true);
  assert.deepEqual(steps[steps.length - 1].array, []);
});

test("peek-style front access does not mutate (front stays at index 0)", () => {
  const steps = [...queue([1, 2, 3], [{ op: "enqueue", value: 4 }])];
  assert.deepEqual(steps[steps.length - 1].array, [1, 2, 3, 4]);
});
