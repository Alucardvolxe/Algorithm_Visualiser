# Step contract

Owner: Nortey (lead). Any change to this contract after week 1 requires a team decision —
raise it in the team channel before editing algorithm or renderer code that depends on it.

## Why a contract

Every algorithm is written as a generator function, e.g.:

```js
function* bubbleSort(inputArray) {
  // ...
  yield { type: "compare", indices: [0, 1], array: [...], line: 4, text: "Comparing 5 and 3" };
}
```

The app runs the generator once and collects all steps into an array
(`const steps = [...bubbleSort(data)]`). Having the full array up front (rather than
streaming steps) is what makes step-back, scrubbing and compare mode simple: the UI just
indexes into `steps[i]` instead of re-running the algorithm.

## Step object shape

| Field     | Type                  | Meaning                                                              |
|-----------|-----------------------|-----------------------------------------------------------------------|
| `type`    | string                | One of the step types below.                                         |
| `indices` | number[] / string[]   | Array indices involved, or node ids for graph steps.                  |
| `array`   | array (full copy)     | Full copy of the array state AFTER this step is applied.              |
| `line`    | number                | Pseudocode line number to highlight (matches `js/content/*`).         |
| `text`    | string                | One plain-language sentence for the explanation panel.                |

`array` must be a fresh copy (e.g. `[...currentArray]`), never a reference to the array the
algorithm is mutating in place, otherwise earlier steps will appear to change retroactively.

## Step types, one example each

- **compare** — comparing two elements, nothing changed yet.
  `{ type: "compare", indices: [2, 3], array: [...], line: 5, text: "Comparing arr[2] and arr[3]" }`

- **swap** — two elements swapped places.
  `{ type: "swap", indices: [2, 3], array: [...], line: 7, text: "Swapping arr[2] and arr[3]" }`

- **overwrite** — a single index was written (e.g. merge sort copying back into the array).
  `{ type: "overwrite", indices: [4], array: [...], line: 12, text: "Writing 7 into arr[4]" }`

- **markSorted** — an index is now in its final sorted position.
  `{ type: "markSorted", indices: [0], array: [...], line: 9, text: "arr[0] is in its final position" }`

- **found** — search located the target.
  `{ type: "found", indices: [5], array: [...], line: 10, text: "Found target at index 5" }`

- **notFound** — search exhausted without finding the target.
  `{ type: "notFound", indices: [], array: [...], line: 14, text: "Target not found in the array" }`

- **pointer** — a named pointer moved (binary search low/mid/high).
  `{ type: "pointer", indices: [0, 3, 6], array: [...], line: 3, text: "low=0, mid=3, high=6" }`

- **visit** — a graph node was visited.
  `{ type: "visit", indices: ["A"], array: [], line: 6, text: "Visiting node A" }`

- **enqueue** — a node was added to the BFS queue.
  `{ type: "enqueue", indices: ["B"], array: [], line: 8, text: "Enqueuing node B" }`

- **push** — a node was pushed onto the DFS stack.
  `{ type: "push", indices: ["B"], array: [], line: 8, text: "Pushing node B" }`

- **pop** — a node was popped off the DFS stack.
  `{ type: "pop", indices: ["B"], array: [], line: 9, text: "Popping node B" }`

- **done** — the algorithm has finished.
  `{ type: "done", indices: [], array: [...], line: 16, text: "Sorting complete" }`

## Proposed additions for data structures (DRAFT — not yet contract, see T54)

Data structure visualisations (array, stack, queue, priority queue, linked list,
binary tree, hash map, hash set, hash table) need step types the contract above
doesn't have yet. These are proposed, not final — T54 needs to land (team
agreement + this file updated for real) before any data structure generator,
renderer or content module relies on them.

- **dequeue** (proposed) — front item removed from a queue/priority queue.
  `{ type: "dequeue", indices: ["B"], array: [], line: 8, text: "Dequeuing B" }`

- **insert** (proposed) — a value/node/key-value pair added (array, linked list,
  tree, hash map/set/table).
  `{ type: "insert", indices: [2], array: [...], line: 4, text: "Inserting 7 at index 2" }`

- **remove** (proposed) — a value/node/key-value pair removed.
  `{ type: "remove", indices: [2], array: [...], line: 6, text: "Removing index 2" }`

- **traverse** (proposed) — visiting a node during a tree walk (in/pre/post-order).
  Distinct from `visit`, which is for graph traversal over an arbitrary graph
  shape rather than a tree.
  `{ type: "traverse", indices: ["node-3"], array: [], line: 5, text: "Visiting node 3 (in-order)" }`

- **collision** (proposed) — a hash map/set/table insert hit an occupied bucket.
  `{ type: "collision", indices: [4], array: [], line: 7, text: "Bucket 4 occupied, probing next slot" }`

See T54 for the open question on whether `found`/`notFound` (already in the
contract) are sufficient for hash lookups as-is.

## Notes

- Graph steps may leave `array` as `[]` since there is no flat array state; the graph
  renderer should look at `indices` and `type` instead.
- `line` must correspond to a line number in that algorithm's pseudocode array in
  `js/content/<algorithm>.js`.
- TODO (team): decide whether graph steps need a dedicated `graphState` field once
  `js/algorithms/graph/` and `js/renderers/graphRenderer.js` are implemented.
