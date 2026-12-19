const isObject = (value) => typeof value === 'object' && value !== null

export const isEqual = (a, b) => {
  // Object.is, because NaN === NaN is false
  if (Object.is(a, b) || a === b) return true
  if (!isObject(a) || !isObject(b)) return false
  if (Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false
  // A date has no keys, so two different dates would look equal below
  if (a instanceof Date) return Object.is(a.getTime(), b.getTime())

  const keys = Object.keys(a)
  if (keys.length !== Object.keys(b).length) return false
  return keys.every((key) => Object.hasOwn(b, key) && isEqual(a[key], b[key]))
}
