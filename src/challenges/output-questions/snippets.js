// Each answer is what the code really prints. A test runs them all.
export const snippets = [
  {
    title: 'Timers in a loop',
    code: `for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i))
}`,
    answer: ['3', '3', '3'],
    why: 'var makes one i for the whole loop. By the time the timers run, it is 3. With let, every turn gets its own i and it prints 0, 1, 2.',
  },
  {
    title: 'Timer or promise first',
    code: `console.log('A')
setTimeout(() => console.log('B'), 0)
Promise.resolve().then(() => console.log('C'))
console.log('D')`,
    answer: ['A', 'D', 'C', 'B'],
    why: 'Normal code runs first, then microtasks such as promise callbacks, then tasks such as timers.',
  },
  {
    title: 'What await does',
    code: `const load = async () => {
  console.log('start')
  await null
  console.log('end')
}
load()
console.log('after')`,
    answer: ['start', 'after', 'end'],
    why: 'An async function runs normally until its first await. The rest waits as a microtask.',
  },
  {
    title: 'Hoisting',
    code: `console.log(typeof a)
console.log(typeof b)
var a = 5
function b() {}`,
    answer: ['undefined', 'function'],
    why: 'var a exists from the start but gets its value later. A function declaration is ready from the start.',
  },
  {
    title: 'Losing this',
    code: `'use strict'
const user = {
  name: 'Asha',
  getName() { return this?.name },
}
const getName = user.getName
console.log(user.getName())
console.log(getName())`,
    answer: ['Asha', 'undefined'],
    why: 'this depends on how a function is called, not where it was written. Use bind or an arrow function to keep it.',
  },
  {
    title: 'A shallow copy',
    code: `const first = { name: 'Asha', address: { city: 'Pune' } }
const copy = { ...first }
copy.name = 'Ravi'
copy.address.city = 'Delhi'
console.log(first.name)
console.log(first.address.city)`,
    answer: ['Asha', 'Delhi'],
    why: 'Spread copies one level. Both objects still share the same address.',
  },
  {
    title: 'Sorting numbers',
    code: `console.log([10, 9, 1].sort().join())
console.log([10, 9, 1].sort((a, b) => a - b).join())`,
    answer: ['1,10,9', '1,9,10'],
    why: 'Without a compare function, sort compares the items as text, and "10" comes before "9".',
  },
  {
    title: 'map with parseInt',
    code: `console.log(['1', '2', '3'].map(parseInt).join())`,
    answer: ['1,NaN,NaN'],
    why: 'map also passes the index, which parseInt takes as the number base. Use map(Number).',
  },
  {
    title: 'Two counters',
    code: `const createCounter = () => {
  let count = 0
  return () => ++count
}
const a = createCounter()
const b = createCounter()
console.log(a())
console.log(a())
console.log(b())`,
    answer: ['1', '2', '1'],
    why: 'Each call to createCounter makes a new count, and the returned function keeps its own.',
  },
  {
    title: 'Strange comparisons',
    code: `console.log(typeof null)
console.log(NaN === NaN)
console.log(0.1 + 0.2 === 0.3)
console.log([] === [])`,
    answer: ['object', 'false', 'false', 'false'],
    why: 'typeof null is an old mistake that was kept. NaN equals nothing, decimals are not exact, and two arrays are two different objects.',
  },
  {
    title: 'return and finally',
    code: `const run = () => {
  try {
    return 'result'
  } finally {
    console.log('cleanup')
  }
}
console.log(run())`,
    answer: ['cleanup', 'result'],
    why: 'finally always runs before the function gives back its result.',
  },
  {
    title: 'Errors in a promise chain',
    code: `Promise.reject(new Error('failed'))
  .then(() => console.log('A'))
  .catch(() => console.log('B'))
  .then(() => console.log('C'))`,
    answer: ['B', 'C'],
    why: 'An error skips to the next catch. After that the chain carries on as normal.',
  },
]

// Runs a snippet with its own console and reports every line
export const runSnippet = (code, onLog) => {
  new Function('console', code)({ log: (value) => onLog(String(value)) })
}
