/*
 * stack.test.js
 * Purpose: Tests for js/algorithms/dataStructures/stack.js (T55).
 * Owner: Nortey
 * Contract: steps must match js/contract.md (push, pop, notFound, done).
 */

import test from "node:test";
import assert from "node:assert/strict";
import { stack } from "../../js/algorithms/dataStructures/stack.js";

test("push onto empty stack", () => {
  const steps = [...stack([], [{ op: "push", value: 5 }])];
  const last = steps[steps.length - 1];
  assert.deepEqual(last.array, [5]);
  assert.equal(steps[0].type, "push");
});

test("pop from empty stack reports notFound and does not change state", () => {
  const steps = [...stack([], [{ op: "pop" }])];
  const [popStep, doneStep] = steps;
  assert.equal(popStep.type, "notFound");
  assert.deepEqual(doneStep.array, []);
});

test("pop until empty", () => {
  const steps = [
    ...stack([], [{ op: "push", value: 1 }, { op: "push", value: 2 }, { op: "pop" }, { op: "pop" }]),
  ];
  const popSteps = steps.filter((s) => s.type === "pop");
  assert.equal(popSteps.length, 2);
  assert.equal(popSteps[0].text.includes("2"), true);
  assert.equal(popSteps[1].text.includes("1"), true);
  assert.deepEqual(steps[steps.length - 1].array, []);
});

test("final array reflects LIFO order (bottom to top)", () => {
  const steps = [...stack([1, 2], [{ op: "push", value: 3 }])];
  assert.deepEqual(steps[steps.length - 1].array, [1, 2, 3]);
});
