// Blocks addresses such as javascript:alert(1), which run code when clicked
export const toSafeUrl = (address) => {
  try {
    const { protocol, href } = new URL(address)
    return ['http:', 'https:'].includes(protocol) ? href : null
  } catch {
    return null
  }
}

export const createReview = ({ name, website, text }) => {
  const item = document.createElement('li')
  const url = toSafeUrl(website)
  const author = document.createElement(url ? 'a' : 'span')
  if (url) author.href = url
  // textContent never turns text into elements
  author.textContent = name
  item.append(author, `: ${text}`)
  return item
}

export const loadReviews = async (list) => {
  const response = await fetch('/api/reviews')
  // fetch only fails when there is no connection, not on a 404 or 500
  if (!response.ok) throw new Error(`Could not load reviews (${response.status})`)
  const reviews = await response.json()
  // One update to the page, however many reviews there are
  list.replaceChildren(...reviews.map(createReview))
}
