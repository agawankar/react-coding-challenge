// Written as plain functions, because changing Array.prototype affects all code
// on the page. "index in array" skips empty slots, as the built-in methods do.
export const map = (array, callback, thisArg) => {
  const result = Array(array.length)
  for (let i = 0; i < array.length; i++) {
    if (i in array) result[i] = callback.call(thisArg, array[i], i, array)
  }
  return result
}

export const filter = (array, callback, thisArg) => {
  const result = []
  for (let i = 0; i < array.length; i++) {
    if (i in array && callback.call(thisArg, array[i], i, array)) result.push(array[i])
  }
  return result
}

// Rest arguments show whether a starting value was passed, even undefined
export const reduce = (array, callback, ...rest) => {
  let index = 0
  let total

  if (rest.length > 0) {
    total = rest[0]
  } else {
    while (index < array.length && !(index in array)) index++
    if (index >= array.length) throw new TypeError('Reduce of empty array with no initial value')
    total = array[index++]
  }

  for (; index < array.length; index++) {
    if (index in array) total = callback(total, array[index], index, array)
  }
  return total
}
