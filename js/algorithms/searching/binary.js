/*
 * binary.js
 * Purpose: Binary search, implemented as a step-generating generator.
 * Owner: Barnes
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: pointer, compare, found, notFound). Assumes the
 *           input array is sorted.
 *
 * TODO(Barnes):
 *  - Implement binary search, yielding a "pointer" step whenever low/mid/high
 *    change, with indices: [low, mid, high]
 *  - Yield a "compare" step when checking arr[mid] against the target
 *  - Yield a "found" step when the target is located
 *  - Yield a "notFound" step if low/high cross without finding it
 */

export function* binarySearch(inputArray, target) {
  // TODO: implement binary search step generation
}
