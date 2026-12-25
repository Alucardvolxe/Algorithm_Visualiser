/*
 * index.js (data structures content registry)
 * Purpose: Registry of all data structure content modules, keyed by name.
 * Owner: Oteng (see T60 for data structures, T68 for wiring into main.js).
 */

import { arrayContent } from "./array.js";
import { stackContent } from "./stack.js";
import { queueContent } from "./queue.js";
import { priorityQueueContent } from "./priorityQueue.js";
import { linkedListContent } from "./linkedList.js";
import { binaryTreeContent } from "./binaryTree.js";
import { hashMapContent } from "./hashMap.js";
import { hashSetContent } from "./hashSet.js";
import { hashTableContent } from "./hashTable.js";

export const dataStructureContentRegistry = {
  array: arrayContent,
  stack: stackContent,
  queue: queueContent,
  priorityQueue: priorityQueueContent,
  linkedList: linkedListContent,
  binaryTree: binaryTreeContent,
  hashMap: hashMapContent,
  hashSet: hashSetContent,
  hashTable: hashTableContent,
};
