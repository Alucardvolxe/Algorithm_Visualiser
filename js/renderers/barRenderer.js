/*
 * barRenderer.js
 * Purpose: Renders sorting algorithm state as bars (height = value) in the
 *          animation area, highlighting compared/swapped/sorted indices.
 * Owner: Akharei
 * Contract: consumes step objects of type compare/swap/overwrite/markSorted/
 *           done (see js/contract.md) and reads `array` + `indices`.
 *
 * TODO(Akharei):
 *  - Mount into #animation-area
 *  - Render one bar per array element, scaled to the max value
 *  - On each step, re-render bars from step.array and highlight step.indices
 *    differently depending on step.type
 */

export function createBarRenderer(/* container */) {
  // TODO: implement
  throw new Error("createBarRenderer not implemented yet");
}
