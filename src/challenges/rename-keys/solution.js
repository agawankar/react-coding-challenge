// Returns a new structure and keeps the keys in their original order
export const renameKey = (value, oldKey, newKey) => {
  if (Array.isArray(value)) return value.map((item) => renameKey(item, oldKey, newKey))
  if (typeof value !== 'object' || value === null) return value

  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [
      key === oldKey ? newKey : key,
      renameKey(item, oldKey, newKey),
    ])
  )
}
