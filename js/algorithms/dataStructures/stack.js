/*
 * stack.js
 * Purpose: Stack data structure generator — push/pop.
 * Owner: Nortey (see T55)
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: push, pop, notFound, done). Takes a list of
 *           operations to replay per the T54 generator API shape.
 */

export function* stack(initialItems, operations = []) {
  const items = [...initialItems];
  const snapshot = () => [...items];

  for (const op of operations) {
    if (op.op === "push") {
      items.push(op.value);
      yield { type: "push", indices: [items.length - 1], array: snapshot(), line: 1, text: `Pushing ${op.value} onto the stack` };
    } else if (op.op === "pop") {
      if (items.length === 0) {
        yield { type: "notFound", indices: [], array: snapshot(), line: 2, text: "Cannot pop: stack is empty" };
      } else {
        const index = items.length - 1;
        const value = items[index];
        items.pop();
        yield { type: "pop", indices: [index], array: snapshot(), line: 2, text: `Popping ${value} off the stack` };
      }
    }
  }

  yield { type: "done", indices: [], array: snapshot(), line: 3, text: `Final stack (bottom -> top): [${items.join(", ")}]` };
}
