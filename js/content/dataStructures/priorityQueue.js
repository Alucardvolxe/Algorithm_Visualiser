/*
 * priorityQueue.js (content)
 * Purpose: Display metadata for the priority queue structure — name,
 *          pseudocode lines, Java/Python code, complexity, description.
 * Owner: Nortey (see T60, T74)
 * Contract: `pseudocode` line numbers match the `line` field yielded by
 *           js/algorithms/dataStructures/priorityQueue.js (see js/contract.md).
 */

export const priorityQueueContent = {
  name: "Priority Queue",
  pseudocode: [
    "Priority queue backed by a binary min-heap",
    "insert(v): place v at the end of the array",
    "  compare v with its parent",
    "  if v < parent: swap them and repeat (sift up)",
    "extractMin(): move the last item to the root, remove the last slot",
    "  compare the root with its children",
    "  if a child is smaller: swap and repeat (sift down)",
    "done",
  ],
  code: {
    java: `PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.add(5);           // insert
int min = pq.poll();  // extractMin`,
    python: `import heapq
heap = []
heapq.heappush(heap, 5)        # insert
minimum = heapq.heappop(heap)   # extractMin`,
  },
  complexity: { time: "Insert/extract O(log n), peek O(1)", space: "O(n)" },
  description: "A heap-backed queue where the smallest (or largest) value always comes out first, not the oldest.",
};
