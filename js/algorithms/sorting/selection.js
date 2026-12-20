/*
 * selection.js
 * Purpose: Selection sort, implemented as a step-generating generator.
 * Owner: Kaku-Ackah
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: compare, swap, markSorted, done).
 *
 * TODO(Kaku-Ackah):
 *  - Implement selection sort, yielding a "compare" step for each candidate
 *    minimum check
 *  - Yield a "swap" step when the found minimum is moved into place
 *  - Yield a "markSorted" step for each index once it settles into place
 *  - Yield a final "done" step
 */

export function* selectionSort(inputArray) {
  // TODO: implement selection sort step generation
}
