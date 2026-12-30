/*
 * stepCounters.js
 * Purpose: Derive running comparison/swap counts from a collected steps
 *          array, up to a given playback position. Consumed by the stats
 *          panel (js/ui/statsPanel.js).
 * Owner: Nortey
 * Contract: counts step objects by `type` as defined in js/contract.md;
 *           only "compare" and "swap" are counted.
 */

export function countSteps(steps, uptoIndex = steps.length - 1) {
  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i <= uptoIndex && i < steps.length; i++) {
    if (steps[i].type === "compare") comparisons++;
    else if (steps[i].type === "swap") swaps++;
  }

  return { comparisons, swaps };
}
