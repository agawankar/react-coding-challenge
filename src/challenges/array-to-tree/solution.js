// Two passes: copy every item into a Map, then link each one to its parent.
// This is O(n). Searching the list for every parent would be O(n²).
export const toTree = (items) => {
  const nodes = new Map(items.map((item) => [item.id, { ...item, children: [] }]))
  const roots = []

  nodes.forEach((node) => {
    const parent = nodes.get(node.parentId)
    if (parent) parent.children.push(node)
    else roots.push(node)
  })

  return roots
}
