/*
 * hashSet.js (content)
 * Purpose: Display metadata for the hash set structure — name, pseudocode
 *          lines, Java/Python code, complexity, description.
 * Owner: Nortey (see T60, T74)
 * Contract: `pseudocode` line numbers match the `line` field yielded by
 *           js/algorithms/dataStructures/hashSet.js (see js/contract.md).
 */

export const hashSetContent = {
  name: "Hash Set",
  pseudocode: [
    "Hash set: value -> bucket via hash(value) % numBuckets",
    "hash(value): sum of character codes, mod numBuckets",
    "insert(value): if already present in its bucket, skip (sets store uniques)",
    "  else if the bucket is occupied: this is a collision (chaining)",
    "  append value to the bucket",
    "remove(value): if not found in its bucket, do nothing",
    "  else delete value from the bucket",
    "lookup(value): search the bucket for a match",
    "done",
  ],
  code: {
    java: `Set<Integer> set = new HashSet<>();
set.add(5);
boolean has = set.contains(5);
set.remove(5);`,
    python: `s = set()
s.add(5)
has = 5 in s
s.remove(5)`,
  },
  complexity: { time: "Insert/remove/lookup O(1) average, O(n) worst case", space: "O(n)" },
  description: "Like a hash map but with no values — just tracks which keys/values are present, with duplicates rejected.",
};
