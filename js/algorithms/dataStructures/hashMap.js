/*
 * hashMap.js
 * Purpose: Hash map generator — insert/remove/lookup key-value pairs, with
 *          bucket/collision visibility. Collisions are resolved by chaining
 *          (per T54's decision).
 * Owner: Nortey (see T71)
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: insert, remove, found, notFound, collision, done).
 *           `array` is a snapshot of all buckets (array of arrays of
 *           {key, value}), not a flat numeric array — the renderer is
 *           expected to render one row per bucket.
 *
 * T54 decided Hash Map and Hash Table are the same structure under two
 * names — see hashTable.js, which re-exports this module. `hashOf` is
 * exported so hashSet.js can share the exact same bucket-index logic.
 */

export function hashOf(key, numBuckets) {
  const str = String(key);
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h % numBuckets;
}

export function* hashMap(initialEntries, operations = [], numBuckets = 8) {
  const buckets = Array.from({ length: numBuckets }, () => []);
  const snapshot = () => buckets.map((bucket) => bucket.map((entry) => ({ ...entry })));

  function* insertEntry(key, value) {
    const index = hashOf(key, numBuckets);
    const bucket = buckets[index];
    const existing = bucket.findIndex((entry) => entry.key === key);
    if (existing !== -1) {
      bucket[existing].value = value;
      yield { type: "insert", indices: [index], array: snapshot(), line: 2, text: `Updating key "${key}" in bucket ${index}` };
      return;
    }
    if (bucket.length > 0) {
      yield { type: "collision", indices: [index], array: snapshot(), line: 3, text: `Bucket ${index} occupied, chaining "${key}"` };
    }
    bucket.push({ key, value });
    yield { type: "insert", indices: [index], array: snapshot(), line: 4, text: `Inserting "${key}" -> ${value} into bucket ${index}` };
  }

  function* removeEntry(key) {
    const index = hashOf(key, numBuckets);
    const bucket = buckets[index];
    const pos = bucket.findIndex((entry) => entry.key === key);
    if (pos === -1) {
      yield { type: "notFound", indices: [index], array: snapshot(), line: 5, text: `Key "${key}" not found in bucket ${index}` };
      return;
    }
    bucket.splice(pos, 1);
    yield { type: "remove", indices: [index], array: snapshot(), line: 6, text: `Removing "${key}" from bucket ${index}` };
  }

  function* lookupEntry(key) {
    const index = hashOf(key, numBuckets);
    const found = buckets[index].find((entry) => entry.key === key);
    if (found) {
      yield { type: "found", indices: [index], array: snapshot(), line: 7, text: `Found "${key}" -> ${found.value} in bucket ${index}` };
    } else {
      yield { type: "notFound", indices: [index], array: snapshot(), line: 7, text: `"${key}" not found in bucket ${index}` };
    }
  }

  for (const [key, value] of initialEntries) {
    yield* insertEntry(key, value);
  }
  for (const op of operations) {
    if (op.op === "insert") yield* insertEntry(op.key, op.value);
    else if (op.op === "remove") yield* removeEntry(op.key);
    else if (op.op === "lookup") yield* lookupEntry(op.key);
  }

  const count = buckets.reduce((n, bucket) => n + bucket.length, 0);
  yield { type: "done", indices: [], array: snapshot(), line: 8, text: `Final map has ${count} entr${count === 1 ? "y" : "ies"}` };
}
