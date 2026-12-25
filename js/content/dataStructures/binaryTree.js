/*
 * binaryTree.js (content)
 * Purpose: Display metadata for the binary tree structure — name,
 *          pseudocode lines, Java/Python code, complexity, description.
 * Owner: Nortey (see T60, T74)
 * Contract: `pseudocode` line numbers match the `line` field yielded by
 *           js/algorithms/dataStructures/binaryTree.js (see js/contract.md).
 */

export const binaryTreeContent = {
  name: "Binary Tree",
  pseudocode: [
    "Binary search tree: left < node < right",
    "insert(v) into an empty slot: create a new node",
    "  compare v with the current node",
    "  if v == current: already in the tree, stop",
    "  if v < current: go left (insert here if empty)",
    "  if v > current: go right (insert here if empty)",
    "inorder(node): inorder(left), visit(node), inorder(right)",
    "preorder(node): visit(node), preorder(left), preorder(right)",
    "postorder(node): postorder(left), postorder(right), visit(node)",
    "done",
  ],
  code: {
    java: `class Node { int value; Node left, right; }

Node insert(Node node, int v) {
  if (node == null) return new Node(v);
  if (v < node.value) node.left = insert(node.left, v);
  else if (v > node.value) node.right = insert(node.right, v);
  return node;
}`,
    python: `class Node:
    def __init__(self, value, left=None, right=None):
        self.value, self.left, self.right = value, left, right

def insert(node, value):
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = insert(node.left, value)
    elif value > node.value:
        node.right = insert(node.right, value)
    return node`,
  },
  complexity: { time: "Insert/search O(log n) average, O(n) worst case (unbalanced)", space: "O(n)" },
  description:
    "Each node has at most two children; everything smaller goes left, everything larger goes right, so searching halves the remaining tree each step (when balanced).",
};
