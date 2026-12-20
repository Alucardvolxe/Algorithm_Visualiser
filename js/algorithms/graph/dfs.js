/*
 * dfs.js
 * Purpose: Depth-first search, implemented as a step-generating generator.
 * Owner: Nortey
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: visit, push, pop, done). Graph steps leave `array`
 *           as [] and use `indices` as node ids.
 * Stretch goal: not required for the first milestone.
 *
 * TODO(Nortey):
 *  - Decide on a graph data structure (adjacency list) shared with
 *    js/renderers/graphRenderer.js
 *  - Implement DFS from a start node (recursive or explicit stack), yielding
 *    "push"/"pop" for stack changes and "visit" when a node is processed
 *  - Yield a final "done" step
 */

export function* dfs(graph, startNode) {
  // TODO: implement DFS step generation (stretch goal)
}
