export const CARD_LENGTH = 16

// A space after every fourth digit, except at the end
export const formatCard = (digits) => digits.replace(/(\d{4})(?=\d)/g, '$1 ')

// Luhn check: double every second digit from the right and add up all digits.
// A correct number gives a multiple of 10.
export const isValidCard = (digits) => {
  const sum = [...digits].reverse().reduce((total, digit, index) => {
    const value = Number(digit) * (index % 2 === 1 ? 2 : 1)
    return total + (value > 9 ? value - 9 : value)
  }, 0)
  return sum % 10 === 0
}
