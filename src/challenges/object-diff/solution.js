const isObject = (value) => typeof value === 'object' && value !== null

// Works on JSON data: objects, arrays, text, numbers, booleans and null
export const diff = (before, after, prefix = '') => {
  const keys = new Set([...Object.keys(before), ...Object.keys(after)])

  return [...keys].flatMap((key) => {
    const path = prefix ? `${prefix}.${key}` : key
    const from = before[key]
    const to = after[key]

    if (!Object.hasOwn(after, key)) return [{ path, type: 'removed', from }]
    if (!Object.hasOwn(before, key)) return [{ path, type: 'added', to }]
    if (isObject(from) && isObject(to) && Array.isArray(from) === Array.isArray(to)) {
      return diff(from, to, path)
    }
    return from === to ? [] : [{ path, type: 'changed', from, to }]
  })
}
