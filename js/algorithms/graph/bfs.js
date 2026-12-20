/*
 * bfs.js
 * Purpose: Breadth-first search, implemented as a step-generating generator.
 * Owner: Nortey
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: visit, enqueue, done). Graph steps leave `array`
 *           as [] and use `indices` as node ids.
 * Stretch goal: not required for the first milestone.
 *
 * TODO(Nortey):
 *  - Decide on a graph data structure (adjacency list) shared with
 *    js/renderers/graphRenderer.js
 *  - Implement BFS from a start node, yielding "enqueue" when a node is
 *    added to the queue and "visit" when it is dequeued and processed
 *  - Yield a final "done" step
 */

export function* bfs(graph, startNode) {
  // TODO: implement BFS step generation (stretch goal)
}
