/*
 * hashTable.js (content)
 * Purpose: Display metadata for the hash table structure — name,
 *          pseudocode lines, Java/Python code, complexity, description.
 * Owner: Nortey (see T60, T74)
 * Contract: `pseudocode` line numbers match the `line` field yielded by
 *           js/algorithms/dataStructures/hashTable.js (see js/contract.md).
 */

export const hashTableContent = {
  name: "Hash Table",
  pseudocode: [
    "Hash table: key -> bucket via hash(key) % numBuckets",
    "hash(key): sum of character codes, mod numBuckets",
    "insert(key, value): if key already in its bucket, update the value",
    "  else if the bucket is occupied: this is a collision (chaining)",
    "  append {key, value} to the bucket",
    "remove(key): if not found in its bucket, do nothing",
    "  else delete {key, value} from the bucket",
    "lookup(key): search the bucket for a matching key",
    "done",
  ],
  code: {
    java: `Hashtable<String, Integer> table = new Hashtable<>();
table.put("a", 1);
int value = table.get("a");`,
    python: `table = {}
table["a"] = 1
value = table.get("a")`,
  },
  complexity: { time: "Insert/remove/lookup O(1) average, O(n) worst case", space: "O(n)" },
  description:
    "Functionally identical to Hash Map in this app (same generator, see T54/T73) — included as a separate page because the name shows up a lot in textbooks.",
};
