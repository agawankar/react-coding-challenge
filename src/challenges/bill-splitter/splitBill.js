// Works in paise, because whole numbers add up exactly. When the total does not
// divide evenly, the first few people pay one paisa more.
export const splitBill = (rupees, tipPercent, people) => {
  const total = Math.round(Math.max(0, rupees) * (100 + tipPercent))
  const share = Math.floor(total / people)
  const extra = total % people

  return {
    total,
    shares: [
      { amount: share + 1, count: extra },
      { amount: share, count: people - extra },
    ].filter(({ count }) => count > 0),
  }
}
