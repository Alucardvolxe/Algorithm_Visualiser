/*
 * dataStructureRenderer.js
 * Purpose: Renders data structure state — linear structures (array, stack,
 *          queue, priority queue, linked list) as boxes in a row, binary
 *          tree as a nested node layout, and hashing structures (hash map,
 *          hash set, hash table) as bucket rows.
 * Owner: Nortey (see T59; Akharei owns js/renderers/ — first refusal on
 *        any changes going forward)
 * Contract: consumes step objects of type insert/remove/traverse/push/pop/
 *           enqueue/dequeue/collision/compare/found/notFound/done (see
 *           js/contract.md).
 */

const LINEAR_HIGHLIGHT_CLASS = {
  compare: "ds-highlight-compare",
  push: "ds-highlight-insert",
  enqueue: "ds-highlight-insert",
  insert: "ds-highlight-insert",
  overwrite: "ds-highlight-insert",
  pop: "ds-highlight-remove",
  dequeue: "ds-highlight-remove",
  remove: "ds-highlight-remove",
  found: "ds-highlight-found",
  traverse: "ds-highlight-compare",
};

function createLinearRenderer(container, { ends } = {}) {
  let boxes = [];

  function build(array) {
    container.innerHTML = "";
    boxes = array.map(() => {
      const box = document.createElement("div");
      box.className = "ds-node";
      container.appendChild(box);
      return box;
    });
    if (ends && boxes.length > 0) {
      if (ends.start) addLabel(boxes[0], ends.start);
      if (ends.end) addLabel(boxes[boxes.length - 1], ends.end);
    }
  }

  function addLabel(box, text) {
    const label = document.createElement("span");
    label.className = "ds-node-label";
    label.textContent = text;
    box.appendChild(label);
  }

  function render(step) {
    if (!step) return;
    if (boxes.length !== step.array.length) {
      build(step.array);
    }
    step.array.forEach((value, i) => {
      boxes[i].className = "ds-node";
      boxes[i].textContent = value;
      if (ends) {
        if (ends.start && i === 0) addLabel(boxes[i], ends.start);
        if (ends.end && i === step.array.length - 1) addLabel(boxes[i], ends.end);
      }
    });

    const highlightClass = LINEAR_HIGHLIGHT_CLASS[step.type];
    if (highlightClass) {
      for (const index of step.indices) {
        if (boxes[index]) boxes[index].classList.add(highlightClass);
      }
    }
    if (step.type === "notFound" && step.indices.length === 0) {
      container.classList.add("ds-shake");
      setTimeout(() => container.classList.remove("ds-shake"), 300);
    }
  }

  return { render };
}

function createTreeRenderer(container) {
  function render(step) {
    if (!step) return;
    container.innerHTML = "";
    const flatNodes = step.array;
    if (!Array.isArray(flatNodes) || flatNodes.length === 0) return;

    const byValue = new Map(flatNodes.map((n) => [n.value, { ...n, left: null, right: null }]));
    let root = null;
    for (const node of byValue.values()) {
      if (node.parent === null) {
        root = node;
      } else {
        const parent = byValue.get(node.parent);
        if (node.side === "L") parent.left = node;
        else parent.right = node;
      }
    }

    const highlightClass = LINEAR_HIGHLIGHT_CLASS[step.type];

    function buildEl(node) {
      const wrapper = document.createElement("div");
      wrapper.className = "ds-tree-node";

      const valueEl = document.createElement("div");
      valueEl.className = "ds-node ds-tree-value";
      valueEl.textContent = node.value;
      if (highlightClass && step.indices.includes(node.value)) {
        valueEl.classList.add(highlightClass);
      }
      wrapper.appendChild(valueEl);

      if (node.left || node.right) {
        const children = document.createElement("div");
        children.className = "ds-tree-children";
        children.appendChild(node.left ? buildEl(node.left) : emptySlot());
        children.appendChild(node.right ? buildEl(node.right) : emptySlot());
        wrapper.appendChild(children);
      }
      return wrapper;
    }

    function emptySlot() {
      const el = document.createElement("div");
      el.className = "ds-tree-node ds-tree-empty";
      return el;
    }

    if (root) container.appendChild(buildEl(root));
  }

  return { render };
}

function createHashRenderer(container) {
  function render(step) {
    if (!step) return;
    container.innerHTML = "";
    const buckets = step.array;
    if (!Array.isArray(buckets)) return;

    const highlightClass = LINEAR_HIGHLIGHT_CLASS[step.type] || (step.type === "collision" ? "ds-highlight-collision" : null);
    const highlightedBucket = step.indices[0];

    buckets.forEach((bucket, i) => {
      const row = document.createElement("div");
      row.className = "ds-bucket-row";
      if (i === highlightedBucket && highlightClass) row.classList.add(highlightClass);

      const label = document.createElement("span");
      label.className = "ds-bucket-label";
      label.textContent = `Bucket ${i}`;
      row.appendChild(label);

      for (const entry of bucket) {
        const chip = document.createElement("span");
        chip.className = "ds-node ds-bucket-entry";
        chip.textContent = typeof entry === "object" ? `${entry.key}: ${entry.value}` : entry;
        row.appendChild(chip);
      }

      container.appendChild(row);
    });
  }

  return { render };
}

export function createDataStructureRenderer(container, kind, options) {
  if (kind === "tree") return createTreeRenderer(container);
  if (kind === "hash") return createHashRenderer(container);
  return createLinearRenderer(container, options);
}
