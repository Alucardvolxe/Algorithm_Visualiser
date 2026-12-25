/*
 * array.js
 * Purpose: Array data structure generator — access, insert, delete, update.
 * Owner: Nortey (see T69)
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: compare, overwrite, insert, remove, done). Takes a
 *           list of operations to replay per the T54 generator API shape.
 *           Insert/remove indices beyond the current bounds are clamped to
 *           the nearest valid position (append/no-op) rather than throwing.
 */

export function* arrayOperations(initialArray, operations = []) {
  const arr = [...initialArray];
  const snapshot = () => [...arr];

  for (const op of operations) {
    if (op.op === "access") {
      yield { type: "compare", indices: [op.index], array: snapshot(), line: 1, text: `Accessing arr[${op.index}] = ${arr[op.index]}` };
    } else if (op.op === "update") {
      const old = arr[op.index];
      arr[op.index] = op.value;
      yield { type: "overwrite", indices: [op.index], array: snapshot(), line: 2, text: `Updating arr[${op.index}] from ${old} to ${op.value}` };
    } else if (op.op === "insert") {
      const index = Math.min(Math.max(op.index, 0), arr.length);
      arr.splice(index, 0, op.value);
      yield { type: "insert", indices: [index], array: snapshot(), line: 3, text: `Inserting ${op.value} at index ${index}` };
    } else if (op.op === "remove") {
      if (arr.length === 0 || op.index < 0 || op.index >= arr.length) {
        yield { type: "notFound", indices: [], array: snapshot(), line: 4, text: `Index ${op.index} is out of bounds, nothing removed` };
      } else {
        const removed = arr.splice(op.index, 1)[0];
        yield { type: "remove", indices: [op.index], array: snapshot(), line: 4, text: `Removing ${removed} from index ${op.index}` };
      }
    }
  }

  yield { type: "done", indices: [], array: snapshot(), line: 5, text: `Final array: [${arr.join(", ")}]` };
}
