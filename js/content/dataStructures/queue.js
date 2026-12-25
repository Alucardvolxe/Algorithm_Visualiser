/*
 * queue.js (content)
 * Purpose: Display metadata for the queue structure — name, pseudocode
 *          lines, Java/Python code, complexity, description.
 * Owner: Nortey (see T60, T74)
 * Contract: `pseudocode` line numbers match the `line` field yielded by
 *           js/algorithms/dataStructures/queue.js (see js/contract.md).
 */

export const queueContent = {
  name: "Queue",
  pseudocode: [
    "Queue supports enqueue and dequeue (FIFO: first in, first out)",
    "enqueue(v): items[back] = v; back++",
    "dequeue(): v = items[front]; front++; return v",
    "done",
  ],
  code: {
    java: `Deque<Integer> queue = new ArrayDeque<>();
queue.addLast(5);               // enqueue
int front = queue.removeFirst(); // dequeue`,
    python: `from collections import deque
queue = deque()
queue.append(5)         # enqueue
front = queue.popleft()  # dequeue`,
  },
  complexity: { time: "Enqueue/dequeue/peek O(1)", space: "O(n)" },
  description: "Values come off in the order they went in — the first item enqueued is the first one dequeued.",
};
