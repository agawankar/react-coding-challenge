// Like Array.prototype.flat, with the depth counting down at each level
export const flatten = (array, depth = 1) =>
  array.reduce((result, item) => {
    if (Array.isArray(item) && depth > 0) result.push(...flatten(item, depth - 1))
    else result.push(item)
    return result
  }, [])

// Without recursion, so very deep nesting cannot overflow the call stack
export const flattenAll = (array) => {
  const stack = [...array]
  const result = []

  while (stack.length > 0) {
    const item = stack.pop()
    if (Array.isArray(item)) stack.push(...item)
    else result.push(item)
  }
  // Items were taken from the end
  return result.reverse()
}
