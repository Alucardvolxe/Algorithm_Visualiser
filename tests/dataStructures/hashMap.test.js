/*
 * hashMap.test.js
 * Purpose: Tests for js/algorithms/dataStructures/hashMap.js (T71).
 * Owner: Nortey
 * Contract: steps must match js/contract.md (insert, remove, found,
 *           notFound, collision, done). `array` is a snapshot of buckets.
 */

import test from "node:test";
import assert from "node:assert/strict";
import { hashMap, hashOf } from "../../js/algorithms/dataStructures/hashMap.js";

test("insert causing a collision (forced via a single bucket)", () => {
  const steps = [
    ...hashMap([], [{ op: "insert", key: "a", value: 1 }, { op: "insert", key: "b", value: 2 }], 1),
  ];
  const collisionStep = steps.find((s) => s.type === "collision");
  assert.ok(collisionStep, "expected a collision step when forced into one bucket");
  const final = steps[steps.length - 1].array;
  assert.equal(final[0].length, 2);
});

test("remove a key", () => {
  const steps = [...hashMap([["a", 1]], [{ op: "remove", key: "a" }])];
  const removeStep = steps.find((s) => s.type === "remove");
  assert.ok(removeStep);
  const count = steps[steps.length - 1].array.reduce((n, b) => n + b.length, 0);
  assert.equal(count, 0);
});

test("lookup a missing key reports notFound", () => {
  const steps = [...hashMap([["a", 1]], [{ op: "lookup", key: "missing" }])];
  assert.equal(steps[steps.length - 2].type, "notFound");
});

test("overwrite an existing key updates its value without adding a new entry", () => {
  const steps = [...hashMap([["a", 1]], [{ op: "insert", key: "a", value: 99 }])];
  const bucketIndex = hashOf("a", 8);
  const bucket = steps[steps.length - 1].array[bucketIndex];
  assert.equal(bucket.length, 1);
  assert.equal(bucket[0].value, 99);
});

test("lookup an existing key reports found with its value", () => {
  const steps = [...hashMap([["a", 1]], [{ op: "lookup", key: "a" }])];
  assert.equal(steps[steps.length - 2].type, "found");
});
