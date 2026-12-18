// Keeps collecting arguments until there are as many as fn expects
export const curry = (fn) =>
  function curried(...args) {
    if (args.length >= fn.length) return fn.apply(this, args)
    return function (...more) {
      return curried.apply(this, [...args, ...more])
    }
  }

// The endless version: sum(1)(2)(3)() adds until it is called with nothing
export const sum = (total) => (next) => (next === undefined ? total : sum(total + next))
