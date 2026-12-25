/*
 * hashTable.test.js
 * Purpose: Tests for js/algorithms/dataStructures/hashTable.js (T73).
 * Owner: Nortey
 * Contract: same step contract as hashMap.js — see T54's decision that
 *           hashTable re-exports hashMap directly.
 */

import test from "node:test";
import assert from "node:assert/strict";
import { hashTable } from "../../js/algorithms/dataStructures/hashTable.js";
import { hashMap } from "../../js/algorithms/dataStructures/hashMap.js";

test("hashTable is the same generator as hashMap", () => {
  assert.equal(hashTable, hashMap);
});

test("insert causing a collision (forced via a single bucket)", () => {
  const steps = [...hashTable([], [{ op: "insert", key: "a", value: 1 }, { op: "insert", key: "b", value: 2 }], 1)];
  const collisionStep = steps.find((s) => s.type === "collision");
  assert.ok(collisionStep);
});

test("remove a key", () => {
  const steps = [...hashTable([["x", 9]], [{ op: "remove", key: "x" }])];
  const removeStep = steps.find((s) => s.type === "remove");
  assert.ok(removeStep);
  const count = steps[steps.length - 1].array.reduce((n, b) => n + b.length, 0);
  assert.equal(count, 0);
});

test("lookup a missing key", () => {
  const steps = [...hashTable([], [{ op: "lookup", key: "missing" }])];
  assert.equal(steps[0].type, "notFound");
});
