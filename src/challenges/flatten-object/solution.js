const hasChildren = (value) =>
  typeof value === 'object' && value !== null && Object.keys(value).length > 0

export const flattenObject = (data, prefix = '') =>
  Object.entries(data).reduce((flat, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key
    return hasChildren(value)
      ? { ...flat, ...flattenObject(value, path) }
      : { ...flat, [path]: value }
  }, {})
