/*
 * quick.js
 * Purpose: Quicksort, implemented as a step-generating generator.
 * Owner: Kaku-Ackah
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: compare, swap, markSorted, done).
 *
 * TODO(Kaku-Ackah):
 *  - Implement quicksort (e.g. Lomuto or Hoare partition), yielding
 *    "compare" steps against the pivot
 *  - Yield "swap" steps during partitioning
 *  - Yield a "markSorted" step once the pivot (or whole array) settles
 *  - Yield a final "done" step
 */

export function* quickSort(inputArray) {
  // TODO: implement quicksort step generation
}
