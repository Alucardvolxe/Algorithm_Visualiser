/*
 * array.js (content)
 * Purpose: Display metadata for the array structure — name, pseudocode
 *          lines, Java/Python code, complexity, description.
 * Owner: Nortey (see T60, T74)
 * Contract: `pseudocode` line numbers match the `line` field yielded by
 *           js/algorithms/dataStructures/array.js (see js/contract.md).
 */

export const arrayContent = {
  name: "Array",
  pseudocode: [
    "Array supports access, insert, delete and update by index",
    "access(i): return arr[i]",
    "update(i, v): arr[i] = v",
    "insert(i, v): shift elements right from i, then arr[i] = v",
    "delete(i): shift elements left from i+1 to fill the gap",
    "done",
  ],
  code: {
    java: `int[] arr = {1, 2, 3};

int access(int[] arr, int i) { return arr[i]; }

void update(int[] arr, int i, int v) { arr[i] = v; }

// insert/delete need a resizable structure, e.g. ArrayList<Integer>
list.add(i, v);     // insert
list.remove(i);      // delete`,
    python: `arr = [1, 2, 3]

def access(arr, i):
    return arr[i]

def update(arr, i, v):
    arr[i] = v

def insert(arr, i, v):
    arr.insert(i, v)

def delete(arr, i):
    del arr[i]`,
  },
  complexity: { time: "Access O(1), insert/delete O(n), update O(1)", space: "O(n)" },
  description:
    "A fixed-layout, indexable sequence. Access is instant; inserting or deleting in the middle shifts every following element.",
};
