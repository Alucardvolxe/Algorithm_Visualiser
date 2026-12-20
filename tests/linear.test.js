/*
 * linear.test.js
 * Purpose: Placeholder test for linear search step generation.
 * Owner: Acheampong (test scaffolding); algorithm owner: Barnes
 * Contract: steps must match js/contract.md (compare, found, notFound, done).
 *
 * TODO(Acheampong/Barnes): cover these edge cases once implemented:
 *  - target missing from the array
 *  - target is the first element
 *  - target is the last element
 *  - empty array (target missing by definition)
 *  - array with duplicate values (first match wins)
 */

import test from "node:test";
import assert from "node:assert/strict";
import { linearSearch } from "../js/algorithms/searching/linear.js";

test("linearSearch is a generator function (placeholder)", () => {
  const steps = [...linearSearch([3, 1, 2], 1)];
  assert.ok(Array.isArray(steps));
  // TODO: replace with real assertions once linearSearch is implemented.
});
