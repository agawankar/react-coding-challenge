import { useState } from 'react'
import SearchableDropdown from './SearchableDropdown'

// A long list, to show that it stays quick
const products = Array.from({ length: 5000 }, (_, index) => `Product ${index + 1}`)

const SearchableDropdownDemo = () => {
  const [product, setProduct] = useState(null)

  return (
    <>
      <SearchableDropdown label="Product" options={products} value={product} onChange={setProduct} />
      <p>{product ? `You chose ${product}` : 'Nothing chosen yet'}</p>
    </>
  )
}

export default SearchableDropdownDemo
