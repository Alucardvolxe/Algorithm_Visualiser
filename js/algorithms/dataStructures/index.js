/*
 * index.js (data structures registry)
 * Purpose: Registry of all data structure generators, keyed by name,
 *          mirroring js/algorithms/index.js for algorithms.
 * Owner: Nortey (see T54 for scoping, T68 for wiring this into main.js).
 *
 * Every entry has `category: "dataStructure"` (matching the `category`
 * field on js/algorithms/index.js's algorithmRegistry) so the frontend can
 * check `entry.category` the same way regardless of which registry an
 * entry came from. `kind` ("linear" | "tree" | "hash") is specific to data
 * structures — it tells the renderer which of the three sub-renderers in
 * js/renderers/dataStructureRenderer.js to use. `ends` optionally labels
 * the start/end of a linear structure (e.g. stack's "bottom"/"top").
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

import { arrayContent } from "../../content/dataStructures/array.js";
import { stackContent } from "../../content/dataStructures/stack.js";
import { queueContent } from "../../content/dataStructures/queue.js";
import { priorityQueueContent } from "../../content/dataStructures/priorityQueue.js";
import { linkedListContent } from "../../content/dataStructures/linkedList.js";
import { binaryTreeContent } from "../../content/dataStructures/binaryTree.js";
import { hashMapContent } from "../../content/dataStructures/hashMap.js";
import { hashSetContent } from "../../content/dataStructures/hashSet.js";
import { hashTableContent } from "../../content/dataStructures/hashTable.js";

export const dataStructureRegistry = {
  array: { category: "dataStructure", kind: "linear", run: arrayOperations, content: arrayContent, ends: null },
  stack: { category: "dataStructure", kind: "linear", run: stack, content: stackContent, ends: { start: "bottom", end: "top" } },
  queue: { category: "dataStructure", kind: "linear", run: queue, content: queueContent, ends: { start: "front", end: "back" } },
  priorityQueue: { category: "dataStructure", kind: "linear", run: priorityQueue, content: priorityQueueContent, ends: { start: "root (min)", end: null } },
  linkedList: { category: "dataStructure", kind: "linear", run: linkedList, content: linkedListContent, ends: { start: "head", end: "tail" } },
  binaryTree: { category: "dataStructure", kind: "tree", run: binaryTree, content: binaryTreeContent, ends: null },
  hashMap: { category: "dataStructure", kind: "hash", run: hashMap, content: hashMapContent, ends: null },
  hashSet: { category: "dataStructure", kind: "hash", run: hashSet, content: hashSetContent, ends: null },
  hashTable: { category: "dataStructure", kind: "hash", run: hashTable, content: hashTableContent, ends: null },
};
