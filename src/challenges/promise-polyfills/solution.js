export const promiseAll = (iterable) =>
  new Promise((resolve, reject) => {
    const items = [...iterable]
    const results = Array(items.length)
    let pending = items.length
    if (pending === 0) resolve(results)

    items.forEach((item, index) => {
      // Promise.resolve lets plain values sit next to promises
      Promise.resolve(item).then((value) => {
        // Stored by position, because promises finish in any order
        results[index] = value
        pending -= 1
        if (pending === 0) resolve(results)
      }, reject)
    })
  })

// Never rejects: each failure is turned into a result first
export const promiseAllSettled = (iterable) =>
  promiseAll(
    [...iterable].map((item) =>
      Promise.resolve(item).then(
        (value) => ({ status: 'fulfilled', value }),
        (reason) => ({ status: 'rejected', reason })
      )
    )
  )

// The mirror of promiseAll: first success wins, and it rejects once all fail
export const promiseAny = (iterable) =>
  new Promise((resolve, reject) => {
    const items = [...iterable]
    const errors = Array(items.length)
    let pending = items.length
    const fail = () => reject(new AggregateError(errors, 'All promises were rejected'))
    if (pending === 0) fail()

    items.forEach((item, index) => {
      Promise.resolve(item).then(resolve, (error) => {
        errors[index] = error
        pending -= 1
        if (pending === 0) fail()
      })
    })
  })

// Only the first call to resolve or reject has any effect
export const promiseRace = (iterable) =>
  new Promise((resolve, reject) => {
    for (const item of iterable) Promise.resolve(item).then(resolve, reject)
  })
