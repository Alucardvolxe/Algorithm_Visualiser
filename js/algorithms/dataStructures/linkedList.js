/*
 * linkedList.js
 * Purpose: Singly linked list generator — insert/remove/traverse.
 * Owner: Nortey (see T57)
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: insert, remove, traverse, notFound, done). Takes a
 *           list of operations to replay per the T54 generator API shape.
 */

export function* linkedList(initialItems, operations = []) {
  const items = [...initialItems];
  const snapshot = () => [...items];

  for (const op of operations) {
    if (op.op === "insertHead") {
      items.unshift(op.value);
      yield { type: "insert", indices: [0], array: snapshot(), line: 1, text: `Inserting ${op.value} at the head` };
    } else if (op.op === "insertTail") {
      items.push(op.value);
      yield { type: "insert", indices: [items.length - 1], array: snapshot(), line: 2, text: `Inserting ${op.value} at the tail` };
    } else if (op.op === "remove") {
      const index = items.indexOf(op.value);
      if (index === -1) {
        yield { type: "notFound", indices: [], array: snapshot(), line: 4, text: `Value ${op.value} not found in the list` };
      } else {
        items.splice(index, 1);
        yield { type: "remove", indices: [index], array: snapshot(), line: 4, text: `Removing ${op.value} from the list` };
      }
    } else if (op.op === "traverse") {
      for (let i = 0; i < items.length; i++) {
        yield { type: "traverse", indices: [i], array: snapshot(), line: 5, text: `Visiting node ${items[i]} (position ${i})` };
      }
    }
  }

  yield { type: "done", indices: [], array: snapshot(), line: 6, text: `Final list (head -> tail): [${items.join(" -> ")}]` };
}
