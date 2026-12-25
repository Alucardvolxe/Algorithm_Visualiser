/*
 * index.js (data structures registry)
 * Purpose: Registry of all data structure generators, keyed by name,
 *          mirroring js/algorithms/index.js for algorithms.
 * Owner: TBD (see T54 for scoping, T68 for wiring this into main.js).
 *
 * TODO: once T54 lands and the generators in this folder have real
 *       implementations, merge this registry into (or alongside) the main
 *       algorithmRegistry in js/algorithms/index.js so js/main.js can look
 *       up data structures the same way it looks up algorithms.
 */

import { arrayOperations } from "./array.js";
import { stack } from "./stack.js";
import { queue } from "./queue.js";
import { priorityQueue } from "./priorityQueue.js";
import { linkedList } from "./linkedList.js";
import { binaryTree } from "./binaryTree.js";
import { hashMap } from "./hashMap.js";
import { hashSet } from "./hashSet.js";
import { hashTable } from "./hashTable.js";

export const dataStructureRegistry = {
  array: arrayOperations,
  stack,
  queue,
  priorityQueue,
  linkedList,
  binaryTree,
  hashMap,
  hashSet,
  hashTable,
};
