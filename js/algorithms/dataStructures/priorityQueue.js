/*
 * priorityQueue.js
 * Purpose: Priority queue (binary min-heap) generator — insert/extractMin.
 * Owner: Nortey (see T70)
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: enqueue, dequeue, compare, swap, notFound, done).
 *           Takes a list of operations to replay per the T54 generator API
 *           shape.
 */

export function* priorityQueue(initialItems, operations = []) {
  const heap = [...initialItems];
  const snapshot = () => [...heap];

  function* siftUp(startIndex) {
    let i = startIndex;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      yield { type: "compare", indices: [i, parent], array: snapshot(), line: 2, text: `Comparing ${heap[i]} with parent ${heap[parent]}` };
      if (heap[i] < heap[parent]) {
        [heap[i], heap[parent]] = [heap[parent], heap[i]];
        yield { type: "swap", indices: [i, parent], array: snapshot(), line: 3, text: "Swapping child above parent" };
        i = parent;
      } else {
        break;
      }
    }
  }

  function* siftDown(startIndex) {
    let i = startIndex;
    const n = heap.length;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < n) {
        yield { type: "compare", indices: [left, smallest], array: snapshot(), line: 5, text: `Comparing ${heap[left]} with ${heap[smallest]}` };
        if (heap[left] < heap[smallest]) smallest = left;
      }
      if (right < n) {
        yield { type: "compare", indices: [right, smallest], array: snapshot(), line: 5, text: `Comparing ${heap[right]} with ${heap[smallest]}` };
        if (heap[right] < heap[smallest]) smallest = right;
      }
      if (smallest !== i) {
        [heap[i], heap[smallest]] = [heap[smallest], heap[i]];
        yield { type: "swap", indices: [i, smallest], array: snapshot(), line: 6, text: "Swapping down to restore heap order" };
        i = smallest;
      } else {
        break;
      }
    }
  }

  for (const op of operations) {
    if (op.op === "insert") {
      heap.push(op.value);
      yield { type: "enqueue", indices: [heap.length - 1], array: snapshot(), line: 1, text: `Inserting ${op.value}` };
      yield* siftUp(heap.length - 1);
    } else if (op.op === "extract") {
      if (heap.length === 0) {
        yield { type: "notFound", indices: [], array: snapshot(), line: 4, text: "Cannot extract: priority queue is empty" };
      } else {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) heap[0] = last;
        yield { type: "dequeue", indices: [0], array: snapshot(), line: 4, text: `Extracting minimum ${top}` };
        if (heap.length > 0) yield* siftDown(0);
      }
    }
  }

  yield { type: "done", indices: [], array: snapshot(), line: 7, text: `Final heap array: [${heap.join(", ")}]` };
}
