/*
 * hashSet.test.js
 * Purpose: Tests for js/algorithms/dataStructures/hashSet.js (T72).
 * Owner: Nortey
 * Contract: steps must match js/contract.md (insert, remove, found,
 *           notFound, collision, done). `array` is a snapshot of buckets.
 */

import test from "node:test";
import assert from "node:assert/strict";
import { hashSet } from "../../js/algorithms/dataStructures/hashSet.js";

test("insert duplicate value is a no-op", () => {
  const steps = [...hashSet([1], [{ op: "insert", value: 1 }])];
  assert.equal(steps[steps.length - 2].type, "notFound");
  const count = steps[steps.length - 1].array.reduce((n, b) => n + b.length, 0);
  assert.equal(count, 1);
});

test("remove missing value reports notFound", () => {
  const steps = [...hashSet([], [{ op: "remove", value: 42 }])];
  assert.equal(steps[0].type, "notFound");
});

test("insert causing a collision (forced via a single bucket)", () => {
  const steps = [...hashSet([], [{ op: "insert", value: 1 }, { op: "insert", value: 2 }], 1)];
  const collisionStep = steps.find((s) => s.type === "collision");
  assert.ok(collisionStep);
  assert.equal(steps[steps.length - 1].array[0].length, 2);
});

test("remove an existing value", () => {
  const steps = [...hashSet([5], [{ op: "remove", value: 5 }])];
  const removeStep = steps.find((s) => s.type === "remove");
  assert.ok(removeStep);
  const count = steps[steps.length - 1].array.reduce((n, b) => n + b.length, 0);
  assert.equal(count, 0);
});
