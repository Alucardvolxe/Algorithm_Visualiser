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

## Data structure additions (T54 — decided)

Data structure visualisations (array, stack, queue, priority queue, linked list,
binary tree, hash map, hash set, hash table) use the step types below in addition
to the ones above.

- **dequeue** — front item removed from a queue/priority queue.
  `{ type: "dequeue", indices: [0], array: [...], line: 2, text: "Dequeuing 5 from the front" }`

- **insert** — a value/node/key-value pair added (array, linked list, tree,
  hash map/set/table).
  `{ type: "insert", indices: [2], array: [...], line: 4, text: "Inserting 7 at index 2" }`

- **remove** — a value/node/key-value pair removed.
  `{ type: "remove", indices: [2], array: [...], line: 6, text: "Removing index 2" }`

- **traverse** — visiting a node during a tree walk (in/pre/post-order) or a
  linked-list walk. Distinct from `visit`, which is reserved for graph traversal
  over an arbitrary graph shape rather than a tree/list.
  `{ type: "traverse", indices: [3], array: [...], line: 5, text: "Visiting node 3 (in-order)" }`

- **collision** — a hash map/set/table insert landed on an already-occupied
  bucket (this app resolves collisions by chaining, not open addressing).
  `{ type: "collision", indices: [4], array: [...], line: 3, text: "Bucket 4 occupied, chaining the new entry" }`

`found`/`notFound` (already in the contract) are reused as-is for hash
lookups/removes that miss — no new step type needed for that case.

### Generator API shape for data structures

Unlike sorting/searching generators (`function* bubbleSort(inputArray)`), data
structures are naturally interactive — a user pushes, pops, inserts, one
operation at a time — not "run once to completion". Rather than invent a
separate streaming/live-generator model, each data structure generator still
yields a full step array up front (so the existing playback engine, step-back
and compare mode all keep working unchanged), but takes a **list of
operations** to replay rather than a single input:

```js
function* stack(initialItems, operations) {
  // operations: [{ op: "push", value: 5 }, { op: "pop" }, ...]
}
```

The UI collects a batch of operations (typed in or clicked one at a time) and
re-runs the generator against the full history whenever a new operation is
added. This keeps every generator a pure function of (initial state,
operations) → steps, same as the sorting/searching generators are a pure
function of (input) → steps.

### Hash Map vs Hash Set vs Hash Table

All three use the same bucket/chaining mechanics. Decision: **Hash Map and
Hash Table are the same generator** (`hashTable` re-exports `hashMap`) — in
practice "hash table" and "hash map" name the same structure, and
maintaining two implementations would just be copy-paste drift. Hash Set is
a distinct (smaller) generator that stores bare values instead of
key/value pairs, but shares the same `hash(key, numBuckets)` helper so the
bucket-index logic can't drift between the two.

## Registry shape (decided — see #89, #90)

Every entry in `js/algorithms/index.js`'s `algorithmRegistry` and
`js/algorithms/dataStructures/index.js`'s `dataStructureRegistry` must follow
this shape:

```js
{
  category: "sorting" | "searching" | "graph" | "dataStructure",
  run: /* the generator function */,
  content: /* the matching js/content/*.js export */,
  // data structures only:
  kind: "linear" | "tree" | "hash",   // which renderer to use
  ends: { start, end } | null,         // optional end labels (e.g. stack's "top")
}
```

`category` is the one field every piece of UI should branch on instead of
hardcoding algorithm/structure names or checking which file something was
imported from — the sidebar nav (js/main.js) already builds itself by
grouping both registries' entries on `entry.category`, so **any new
algorithm or data structure that's added with this shape shows up in the
sidebar automatically, with no sidebar code changes.** This is the whole
point of the field: if you add something to either registry without
`category` (or with an ad hoc replacement for it), it will not show up and
you will have broken that guarantee for everyone else.

This applies to every task that touches a registry entry or reads from one,
including (but not limited to) T08 (bubble sort generator — register it in
`algorithmRegistry` with this shape when it lands), T11 (bar renderer —
read `entry.kind`/`entry.category` rather than assuming "sorting"), T13
(controls — generic over any registry entry), T18/T29 (main.js/sidebar
wiring — already built this way, see #90).

## Notes

- Graph steps may leave `array` as `[]` since there is no flat array state; the graph
  renderer should look at `indices` and `type` instead.
- `line` must correspond to a line number in that algorithm's pseudocode array in
  `js/content/<algorithm>.js`.
- TODO (team): decide whether graph steps need a dedicated `graphState` field once
  `js/algorithms/graph/` and `js/renderers/graphRenderer.js` are implemented.
