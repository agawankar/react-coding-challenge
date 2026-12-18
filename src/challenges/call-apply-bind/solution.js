// A function called as object.method() gets that object as "this". So attach it
// for a moment, under a symbol that cannot clash with an existing key.
export const call = (fn, context, ...args) => {
  const target = Object(context ?? globalThis)
  const key = Symbol('fn')
  Object.defineProperty(target, key, { value: fn, configurable: true })
  try {
    return target[key](...args)
  } finally {
    delete target[key]
  }
}

export const apply = (fn, context, args = []) => call(fn, context, ...args)

export const bind = (fn, context, ...args) =>
  function bound(...more) {
    // With new, the bound context is ignored and fn builds the object
    if (new.target) return new fn(...args, ...more)
    return call(fn, context, ...args, ...more)
  }
