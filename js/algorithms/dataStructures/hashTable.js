/*
 * hashTable.js
 * Purpose: Hash table generator — insert/remove/lookup key-value pairs.
 * Owner: Nortey (see T73)
 * Contract: same step contract as hashMap.js.
 *
 * T54 decided this is functionally identical to Hash Map — same bucket and
 * collision (chaining) mechanics — so rather than maintain two copies of
 * the same logic, this module re-exports hashMap directly. The separate
 * file/export name exists because "hash table" and "hash map" both show up
 * in the brief as distinct pages, but there's no real behavioural
 * difference being modelled here.
 */

export { hashMap as hashTable } from "./hashMap.js";
