/*
 * hashMap.js (content)
 * Purpose: Display metadata for the hash map structure — name, pseudocode
 *          lines, Java/Python code, complexity, description.
 * Owner: Nortey (see T60, T74)
 * Contract: `pseudocode` line numbers match the `line` field yielded by
 *           js/algorithms/dataStructures/hashMap.js (see js/contract.md).
 */

export const hashMapContent = {
  name: "Hash Map",
  pseudocode: [
    "Hash map: key -> bucket via hash(key) % numBuckets",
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
    java: `Map<String, Integer> map = new HashMap<>();
map.put("a", 1);
int value = map.get("a");
map.remove("a");`,
    python: `m = {}
m["a"] = 1
value = m.get("a")
del m["a"]`,
  },
  complexity: { time: "Insert/remove/lookup O(1) average, O(n) worst case", space: "O(n)" },
  description:
    "Keys are hashed to a bucket index. Multiple keys landing in the same bucket (a collision) are chained together in a small list.",
};
