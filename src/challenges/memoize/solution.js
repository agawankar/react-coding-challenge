const createNode = () => ({ children: new Map(), hasResult: false, result: undefined })

// Results sit in a tree with one step per argument. Unlike JSON keys, this
// tells 1 from "1" and works with objects and functions, compared by identity.
export const memoize = (fn) => {
  const root = createNode()

  return function memoized(...args) {
    let node = root
    for (const arg of args) {
      if (!node.children.has(arg)) node.children.set(arg, createNode())
      node = node.children.get(arg)
    }

    if (!node.hasResult) {
      node.result = fn.apply(this, args)
      node.hasResult = true
    }
    return node.result
  }
}
