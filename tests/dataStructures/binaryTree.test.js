/*
 * binaryTree.test.js
 * Purpose: Tests for js/algorithms/dataStructures/binaryTree.js (T58).
 * Owner: Nortey
 * Contract: steps must match js/contract.md (insert, compare, notFound,
 *           traverse, done). `array` is a flattened node list.
 */

import test from "node:test";
import assert from "node:assert/strict";
import { binaryTree } from "../../js/algorithms/dataStructures/binaryTree.js";

test("insert into empty tree sets the root", () => {
  const steps = [...binaryTree([], [{ op: "insert", value: 5 }])];
  assert.equal(steps[0].type, "insert");
  assert.deepEqual(steps[steps.length - 1].array, [{ value: 5, parent: null, side: null }]);
});

test("insert duplicate value reports notFound and does not add a node", () => {
  const steps = [...binaryTree([5], [{ op: "insert", value: 5 }])];
  const notFoundStep = steps.find((s) => s.type === "notFound");
  assert.ok(notFoundStep);
  assert.equal(steps[steps.length - 1].array.length, 1);
});

test("traversal orders on a small fixed tree", () => {
  const tree = [5, 3, 8, 1, 4];

  const inorder = [...binaryTree(tree, [{ op: "traverse", order: "inorder" }])]
    .filter((s) => s.type === "traverse")
    .map((s) => s.indices[0]);
  assert.deepEqual(inorder, [1, 3, 4, 5, 8]);

  const preorder = [...binaryTree(tree, [{ op: "traverse", order: "preorder" }])]
    .filter((s) => s.type === "traverse")
    .map((s) => s.indices[0]);
  assert.deepEqual(preorder, [5, 3, 1, 4, 8]);

  const postorder = [...binaryTree(tree, [{ op: "traverse", order: "postorder" }])]
    .filter((s) => s.type === "traverse")
    .map((s) => s.indices[0]);
  assert.deepEqual(postorder, [1, 4, 3, 8, 5]);
});

test("traverse an empty tree yields no traverse steps", () => {
  const steps = [...binaryTree([], [{ op: "traverse" }])];
  const traverseSteps = steps.filter((s) => s.type === "traverse");
  assert.equal(traverseSteps.length, 0);
});
