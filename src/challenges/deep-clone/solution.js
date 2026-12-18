// copies remembers what was already cloned. Without it, an object that
// contains itself would never finish.
export const deepClone = (value, copies = new WeakMap()) => {
  if (typeof value !== 'object' || value === null) return value
  if (copies.has(value)) return copies.get(value)

  if (value instanceof Date) return new Date(value)
  if (value instanceof RegExp) return new RegExp(value)

  // Each copy is recorded before its contents are visited
  if (value instanceof Map) {
    const copy = new Map()
    copies.set(value, copy)
    value.forEach((item, key) => copy.set(deepClone(key, copies), deepClone(item, copies)))
    return copy
  }
  if (value instanceof Set) {
    const copy = new Set()
    copies.set(value, copy)
    value.forEach((item) => copy.add(deepClone(item, copies)))
    return copy
  }

  const copy = Array.isArray(value) ? [] : Object.create(Object.getPrototypeOf(value))
  copies.set(value, copy)
  // Reflect.ownKeys also finds keys that are symbols
  Reflect.ownKeys(value).forEach((key) => {
    copy[key] = deepClone(value[key], copies)
  })
  return copy
}
