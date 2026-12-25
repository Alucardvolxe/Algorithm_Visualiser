/*
 * linkedList.js (content)
 * Purpose: Display metadata for the linked list structure — name,
 *          pseudocode lines, Java/Python code, complexity, description.
 * Owner: Nortey (see T60, T74)
 * Contract: `pseudocode` line numbers match the `line` field yielded by
 *           js/algorithms/dataStructures/linkedList.js (see js/contract.md).
 */

export const linkedListContent = {
  name: "Linked List",
  pseudocode: [
    "Singly linked list: each node points to the next",
    "insertHead(v): new node -> old head; head = new node",
    "insertTail(v): walk to the last node; last.next = new node",
    "search(v): walk from head comparing each node's value to v",
    "remove(v): unlink the matching node from its neighbours",
    "traverse(): visit every node from head to tail",
    "done",
  ],
  code: {
    java: `class Node { int value; Node next; }

void insertHead(Node head, int v) {
  Node n = new Node();
  n.value = v;
  n.next = head;
  head = n;
}`,
    python: `class Node:
    def __init__(self, value, next=None):
        self.value = value
        self.next = next

def insert_head(head, value):
    return Node(value, head)`,
  },
  complexity: { time: "Insert at head O(1), search/remove by value O(n)", space: "O(n)" },
  description:
    "A chain of nodes where each one only knows about the next. Fast to grow at the head, but finding anything means walking the chain.",
};
