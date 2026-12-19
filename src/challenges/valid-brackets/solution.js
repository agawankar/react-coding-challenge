const PAIRS = new Map([[')', '('], [']', '['], ['}', '{']])
const OPENING = new Set(PAIRS.values())

// The last bracket opened has to be the first one closed, which is a stack
export const isBalanced = (text) => {
  const stack = []

  for (const char of text) {
    if (OPENING.has(char)) stack.push(char)
    else if (PAIRS.has(char) && stack.pop() !== PAIRS.get(char)) return false
  }

  return stack.length === 0
}
