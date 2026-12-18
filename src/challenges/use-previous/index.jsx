import { useState } from 'react'
import usePrevious from './usePrevious'

const UsePreviousDemo = () => {
  const [price, setPrice] = useState(100)
  const previousPrice = usePrevious(price)

  const getChange = () => {
    if (previousPrice === undefined) return 'No change yet'
    return price > previousPrice ? 'The price went up' : 'The price went down'
  }

  return (
    <>
      <p>Current price: ₹{price}</p>
      <p>Previous price: {previousPrice === undefined ? 'none' : `₹${previousPrice}`}</p>
      <p>{getChange()}</p>
      <button type="button" onClick={() => setPrice(price + 10)}>Raise by ₹10</button>{' '}
      <button type="button" disabled={price <= 10} onClick={() => setPrice(price - 10)}>
        Lower by ₹10
      </button>
    </>
  )
}

export default UsePreviousDemo
