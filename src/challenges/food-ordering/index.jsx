import { useState } from 'react'
import { restaurants } from './data'

const sorters = {
  'Top rated': (a, b) => b.rating - a.rating,
  'Fastest': (a, b) => a.minutes - b.minutes,
  'Lowest price': (a, b) => a.dish.price - b.dish.price,
}

const DELIVERY_FEE = 40
const FREE_DELIVERY_FROM = 500

const FoodOrdering = () => {
  const [query, setQuery] = useState('')
  const [vegOnly, setVegOnly] = useState(false)
  const [sortBy, setSortBy] = useState('Top rated')
  // Restaurant id -> quantity
  const [cart, setCart] = useState({})

  const term = query.trim().toLowerCase()
  const visible = restaurants
    .filter(({ isVeg }) => isVeg || !vegOnly)
    .filter(({ name, cuisine, dish }) =>
      [name, cuisine, dish.name].some((text) => text.toLowerCase().includes(term))
    )
    .sort(sorters[sortBy])

  const changeQuantity = (id, change) => {
    setCart({ ...cart, [id]: Math.max(0, (cart[id] ?? 0) + change) })
  }

  // Uses every restaurant, so filtering the list does not empty the cart
  const items = restaurants.filter(({ id }) => cart[id] > 0)
  const subtotal = items.reduce((sum, { id, dish }) => sum + dish.price * cart[id], 0)
  const delivery = subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE

  return (
    <div style={styles.columns}>
      <section aria-label="Restaurants" style={styles.list}>
        <div style={styles.filters}>
          <input
            type="search"
            placeholder="Restaurant, cuisine or dish"
            aria-label="Search restaurants"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select aria-label="Sort by" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            {Object.keys(sorters).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <label>
            <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} /> Veg only
          </label>
        </div>
        {visible.map(({ id, name, cuisine, rating, minutes, dish }) => (
          <div key={id} style={styles.row}>
            <div style={styles.details}>
              <strong>{name}</strong>
              <div>{`${cuisine}, ${rating} ★, ${minutes} min`}</div>
              <div>{`${dish.name}, ₹${dish.price}`}</div>
            </div>
            <button type="button" aria-label={`Add ${dish.name}`} onClick={() => changeQuantity(id, 1)}>
              Add
            </button>
          </div>
        ))}
        {visible.length === 0 && <p>No restaurants match</p>}
      </section>

      <section aria-label="Cart" style={styles.cart}>
        <strong>Cart</strong>
        {items.length === 0 && <p>Your cart is empty</p>}
        {items.map(({ id, dish }) => (
          <div key={id} style={styles.row}>
            <span style={styles.details}>{dish.name}</span>
            <button type="button" aria-label={`Remove one ${dish.name}`} onClick={() => changeQuantity(id, -1)}>−</button>
            {cart[id]}
            <button type="button" aria-label={`Add one ${dish.name}`} onClick={() => changeQuantity(id, 1)}>+</button>
          </div>
        ))}
        {items.length > 0 && (
          <>
            <p>{delivery ? `Delivery: ₹${delivery}` : 'Free delivery'}</p>
            <p>Total: ₹{subtotal + delivery}</p>
          </>
        )}
      </section>
    </div>
  )
}

const styles = {
  columns: { display: 'flex', flexWrap: 'wrap', gap: 24 },
  list: { flex: '2 1 320px', minWidth: 0 },
  cart: { flex: '1 1 220px', alignSelf: 'start', padding: 14, border: '1px solid #ccc', borderRadius: 6 },
  filters: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 },
  row: { display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid #ddd' },
  details: { flex: 1, minWidth: 0 },
}

export default FoodOrdering
