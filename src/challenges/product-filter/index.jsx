import { useState } from 'react'
import { products } from './data'

const MAX_PRICE = 5000
const categories = [...new Set(products.map(({ category }) => category))]

const sorters = {
  'Price: low to high': (a, b) => a.price - b.price,
  'Price: high to low': (a, b) => b.price - a.price,
  'Top rated': (a, b) => b.rating - a.rating,
}

const ProductFilter = () => {
  const [selected, setSelected] = useState([])
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE)
  const [sortBy, setSortBy] = useState('Top rated')

  const handleToggle = (category) => {
    setSelected((prev) =>
      prev.includes(category) ? prev.filter((item) => item !== category) : [...prev, category]
    )
  }

  const visible = products
    .filter(({ category }) => selected.length === 0 || selected.includes(category))
    .filter(({ price }) => price <= maxPrice)
    .sort(sorters[sortBy])

  return (
    <>
      <div style={styles.filters}>
        {categories.map((category) => (
          <label key={category}>
            <input
              type="checkbox"
              checked={selected.includes(category)}
              onChange={() => handleToggle(category)}
            />{' '}
            {category}
          </label>
        ))}
        <label>
          Up to ₹{maxPrice}{' '}
          <input
            type="range"
            min="500"
            max={MAX_PRICE}
            step="500"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </label>
        <select aria-label="Sort by" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          {Object.keys(sorters).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>
      <p>{`${visible.length} of ${products.length} products`}</p>
      {visible.map(({ id, name, category, price, rating }) => (
        <div key={id} style={styles.product}>
          <span>
            <strong>{name}</strong> ({category})
          </span>
          <span>{`₹${price}, ${rating} ★`}</span>
        </div>
      ))}
    </>
  )
}

const styles = {
  filters: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 },
  product: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #ddd',
  },
}

export default ProductFilter
