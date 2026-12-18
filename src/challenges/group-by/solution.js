// getKey may be a function or the name of a property
export const groupBy = (items, getKey) => {
  const toKey = typeof getKey === 'function' ? getKey : (item) => item[getKey]

  return items.reduce((groups, item) => {
    const key = toKey(item)
    // hasOwn, so a key such as "toString" does not find the inherited method
    if (!Object.hasOwn(groups, key)) groups[key] = []
    groups[key].push(item)
    return groups
  }, {})
}
