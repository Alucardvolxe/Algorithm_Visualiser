/*
 * queue.js
 * Purpose: Queue data structure generator — enqueue/dequeue.
 * Owner: Nortey (see T56)
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: enqueue, dequeue, notFound, done). Takes a list of
 *           operations to replay per the T54 generator API shape.
 */

export function* queue(initialItems, operations = []) {
  const items = [...initialItems];
  const snapshot = () => [...items];

  for (const op of operations) {
    if (op.op === "enqueue") {
      items.push(op.value);
      yield { type: "enqueue", indices: [items.length - 1], array: snapshot(), line: 1, text: `Enqueuing ${op.value}` };
    } else if (op.op === "dequeue") {
      if (items.length === 0) {
        yield { type: "notFound", indices: [], array: snapshot(), line: 2, text: "Cannot dequeue: queue is empty" };
      } else {
        const value = items[0];
        items.shift();
        yield { type: "dequeue", indices: [0], array: snapshot(), line: 2, text: `Dequeuing ${value} from the front` };
      }
    }
  }

  yield { type: "done", indices: [], array: snapshot(), line: 3, text: `Final queue (front -> back): [${items.join(", ")}]` };
}
