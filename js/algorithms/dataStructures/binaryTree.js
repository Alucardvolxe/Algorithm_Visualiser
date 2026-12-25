/*
 * binaryTree.js
 * Purpose: Binary search tree generator — insert, in/pre/post-order traversal.
 * Owner: Nortey (see T58)
 * Contract: yields step objects as defined in js/contract.md
 *           (types used: insert, compare, notFound, traverse, done). `array`
 *           carries a flattened node list ({value, parent, side}) rather
 *           than a flat numeric array, since there is no linear layout for
 *           a tree — the renderer is expected to rebuild the tree shape
 *           from parent/side pairs.
 */

function flatten(node, parent = null, side = null, acc = []) {
  if (!node) return acc;
  acc.push({ value: node.value, parent, side });
  flatten(node.left, node.value, "L", acc);
  flatten(node.right, node.value, "R", acc);
  return acc;
}

export function* binaryTree(initialItems, operations = []) {
  let root = null;
  const snapshot = () => flatten(root);

  function* insertNode(value) {
    if (!root) {
      root = { value, left: null, right: null };
      yield { type: "insert", indices: [value], array: snapshot(), line: 1, text: `Inserting ${value} as the root` };
      return;
    }
    let current = root;
    while (true) {
      yield { type: "compare", indices: [value, current.value], array: snapshot(), line: 2, text: `Comparing ${value} with ${current.value}` };
      if (value === current.value) {
        yield { type: "notFound", indices: [value], array: snapshot(), line: 3, text: `${value} already exists, skipping` };
        return;
      } else if (value < current.value) {
        if (!current.left) {
          current.left = { value, left: null, right: null };
          yield { type: "insert", indices: [value], array: snapshot(), line: 4, text: `Inserting ${value} as left child of ${current.value}` };
          return;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = { value, left: null, right: null };
          yield { type: "insert", indices: [value], array: snapshot(), line: 5, text: `Inserting ${value} as right child of ${current.value}` };
          return;
        }
        current = current.right;
      }
    }
  }

  function* inorder(node) {
    if (!node) return;
    yield* inorder(node.left);
    yield { type: "traverse", indices: [node.value], array: snapshot(), line: 6, text: `Visiting ${node.value} (in-order)` };
    yield* inorder(node.right);
  }
  function* preorder(node) {
    if (!node) return;
    yield { type: "traverse", indices: [node.value], array: snapshot(), line: 7, text: `Visiting ${node.value} (pre-order)` };
    yield* preorder(node.left);
    yield* preorder(node.right);
  }
  function* postorder(node) {
    if (!node) return;
    yield* postorder(node.left);
    yield* postorder(node.right);
    yield { type: "traverse", indices: [node.value], array: snapshot(), line: 8, text: `Visiting ${node.value} (post-order)` };
  }

  for (const value of initialItems) {
    yield* insertNode(value);
  }
  for (const op of operations) {
    if (op.op === "insert") {
      yield* insertNode(op.value);
    } else if (op.op === "traverse") {
      const order = op.order || "inorder";
      if (order === "preorder") yield* preorder(root);
      else if (order === "postorder") yield* postorder(root);
      else yield* inorder(root);
    }
  }

  yield { type: "done", indices: [], array: snapshot(), line: 9, text: `Tree has ${snapshot().length} node(s)` };
}
