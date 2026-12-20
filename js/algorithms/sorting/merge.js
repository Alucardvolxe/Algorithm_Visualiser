/*
 * merge.js
 * Purpose: Merge sort, implemented as a step-generating generator.
 * Owner: Barnes
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: compare, overwrite, markSorted, done).
 *
 * TODO(Barnes):
 *  - Implement merge sort (top-down or bottom-up), yielding "compare" steps
 *    when comparing elements from the two halves during merge
 *  - Yield "overwrite" steps as merged values are written back into the array
 *  - Yield a "markSorted" step once the whole array is sorted
 *  - Yield a final "done" step
 */

export function* mergeSort(inputArray) {
  // TODO: implement merge sort step generation
}
