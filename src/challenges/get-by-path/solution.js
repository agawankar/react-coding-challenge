export const get = (data, path, fallback) => {
  // "orders[0].item" becomes ["orders", "0", "item"]
  const keys = path.match(/[^.[\]]+/g) ?? []
  const value = keys.reduce((current, key) => current?.[key], data)
  // Only undefined counts as missing, so 0, '' and null are kept
  return value === undefined ? fallback : value
}
