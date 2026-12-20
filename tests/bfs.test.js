/*
 * bfs.test.js
 * Purpose: Placeholder test for BFS step generation (stretch goal).
 * Owner: Acheampong (test scaffolding); algorithm owner: Nortey
 * Contract: steps must match js/contract.md (visit, enqueue, done).
 *
 * TODO(Acheampong/Nortey): cover these edge cases once implemented:
 *  - start node with no neighbours
 *  - disconnected graph (unreachable nodes are never visited)
 *  - graph with a cycle (nodes are not re-visited)
 *  - start node not present in the graph
 */

import test from "node:test";
import assert from "node:assert/strict";
import { bfs } from "../js/algorithms/graph/bfs.js";

test("bfs is a generator function (placeholder)", () => {
  const graph = { A: ["B"], B: ["A"] };
  const steps = [...bfs(graph, "A")];
  assert.ok(Array.isArray(steps));
  // TODO: replace with real assertions once bfs is implemented.
});
