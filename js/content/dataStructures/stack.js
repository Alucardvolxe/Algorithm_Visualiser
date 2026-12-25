/*
 * stack.js (content)
 * Purpose: Display metadata for the stack structure — name, pseudocode
 *          lines, Java/Python code, complexity, description.
 * Owner: Nortey (see T60, T74)
 * Contract: `pseudocode` line numbers match the `line` field yielded by
 *           js/algorithms/dataStructures/stack.js (see js/contract.md).
 */

export const stackContent = {
  name: "Stack",
  pseudocode: [
    "Stack supports push and pop (LIFO: last in, first out)",
    "push(v): items[top] = v; top++",
    "pop(): top--; return items[top]",
    "done",
  ],
  code: {
    java: `Deque<Integer> stack = new ArrayDeque<>();
stack.push(5);
int top = stack.pop();`,
    python: `stack = []
stack.append(5)   # push
top = stack.pop()  # pop`,
  },
  complexity: { time: "Push/pop/peek O(1)", space: "O(n)" },
  description:
    "Values go on and come off the same end, so the most recently pushed item is always the first one popped.",
};
