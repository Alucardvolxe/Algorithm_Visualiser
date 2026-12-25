/*
 * hashSet.js
 * Purpose: Hash set generator — insert/remove/lookup unique values, with
 *          bucket/collision visibility (chaining).
 * Owner: Nortey (see T72)
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: insert, remove, found, notFound, collision, done).
 *           `array` is a snapshot of all buckets (array of arrays of
 *           values), not a flat numeric array.
 *
 * Depends on T71's hashMap.js for `hashOf` — reuses that bucket-index
 * logic rather than re-deriving it, so the two can't drift.
 */

import { hashOf } from "./hashMap.js";

export function* hashSet(initialItems, operations = [], numBuckets = 8) {
  const buckets = Array.from({ length: numBuckets }, () => []);
  const snapshot = () => buckets.map((bucket) => [...bucket]);

  function* insertValue(value) {
    const index = hashOf(value, numBuckets);
    const bucket = buckets[index];
    if (bucket.includes(value)) {
      yield { type: "notFound", indices: [index], array: snapshot(), line: 2, text: `${value} is already in the set, skipping` };
      return;
    }
    if (bucket.length > 0) {
      yield { type: "collision", indices: [index], array: snapshot(), line: 3, text: `Bucket ${index} occupied, chaining ${value}` };
    }
    bucket.push(value);
    yield { type: "insert", indices: [index], array: snapshot(), line: 4, text: `Inserting ${value} into bucket ${index}` };
  }

  function* removeValue(value) {
    const index = hashOf(value, numBuckets);
    const bucket = buckets[index];
    const pos = bucket.indexOf(value);
    if (pos === -1) {
      yield { type: "notFound", indices: [index], array: snapshot(), line: 5, text: `${value} not found in bucket ${index}` };
      return;
    }
    bucket.splice(pos, 1);
    yield { type: "remove", indices: [index], array: snapshot(), line: 6, text: `Removing ${value} from bucket ${index}` };
  }

  for (const value of initialItems) {
    yield* insertValue(value);
  }
  for (const op of operations) {
    if (op.op === "insert") yield* insertValue(op.value);
    else if (op.op === "remove") yield* removeValue(op.value);
    else if (op.op === "lookup") {
      const index = hashOf(op.value, numBuckets);
      const found = buckets[index].includes(op.value);
      yield {
        type: found ? "found" : "notFound",
        indices: [index],
        array: snapshot(),
        line: 7,
        text: `${op.value} ${found ? "found" : "not found"} in bucket ${index}`,
      };
    }
  }

  const count = buckets.reduce((n, bucket) => n + bucket.length, 0);
  yield { type: "done", indices: [], array: snapshot(), line: 8, text: `Final set has ${count} value(s)` };
}
