// A plus sign means a space in a query string
const decode = (text) => decodeURIComponent(text.replaceAll('+', ' '))

export const parseQuery = (query) => {
  const result = {}

  for (const pair of query.replace(/^\?/, '').split('&')) {
    if (!pair) continue
    // Split at the first "=" only, as the value may contain more
    const [rawKey, ...rest] = pair.split('=')
    const key = decode(rawKey)
    const value = decode(rest.join('='))
    result[key] = Object.hasOwn(result, key) ? [result[key], value].flat() : value
  }

  return result
}
